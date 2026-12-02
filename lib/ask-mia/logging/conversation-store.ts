import "server-only";
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { getAskMiaRedis, redisKey, usesRedisState } from "@/lib/ask-mia/state/redis";
import type { AskMiaProviderUsage } from "@/lib/ask-mia/types";

type ConversationRecord = {
  kind: "conversation";
  requestId: string;
  sessionHash: string;
  createdAt: string;
  expiresAt: string;
  question: string | null;
  answer: string | null;
  sourceIds: string[];
  model: string;
  knowledgeVersion: string;
  personaVersion: string;
  latencyMs: number;
  status: "completed" | "blocked" | "failed" | "cancelled";
  errorCode: string | null;
  usage: AskMiaProviderUsage | null;
  estimatedCostCny: number;
};

type FeedbackRecord = {
  kind: "feedback";
  requestId: string;
  sessionHash: string;
  createdAt: string;
  expiresAt: string;
  feedback: "useful" | "not-useful";
};

type LogRecord = ConversationRecord | FeedbackRecord;

const logDirectory = path.join(process.cwd(), ".data", "ask-mia");
const logPath = path.join(logDirectory, "conversations.jsonl");
let mutationQueue = Promise.resolve();
let cleanedThisProcess = false;

function enqueue<T>(operation: () => Promise<T>) {
  const result = mutationQueue.then(operation, operation);
  mutationQueue = result.then(() => undefined, () => undefined);
  return result;
}

function expiresAt(createdAt = Date.now()) {
  return new Date(createdAt + askMiaConfig.retentionDays * 24 * 60 * 60 * 1000).toISOString();
}

function cleanText(value: string | null, maximum: number) {
  return value ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maximum) : null;
}

async function readRecords() {
  try {
    return (await fs.readFile(logPath, "utf8"))
      .split(/\r?\n/)
      .filter(Boolean)
      .flatMap((line) => {
        try { return [JSON.parse(line) as LogRecord]; } catch { return []; }
      });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function rewriteRecords(records: LogRecord[]) {
  await fs.mkdir(logDirectory, { recursive: true });
  const temporaryPath = `${logPath}.${process.pid}.tmp`;
  await fs.writeFile(temporaryPath, records.map((record) => JSON.stringify(record)).join("\n") + (records.length ? "\n" : ""), "utf8");
  // Windows does not reliably let rename() replace an existing destination.
  // copyFile() overwrites atomically enough for this single-process dev store,
  // then the temporary file is removed after the replacement succeeds.
  await fs.copyFile(temporaryPath, logPath);
  await fs.unlink(temporaryPath);
}

async function cleanupExpiredUnlocked(now = Date.now()) {
  const records = await readRecords();
  const retained = records.filter((record) => Date.parse(record.expiresAt) > now);
  if (retained.length !== records.length) await rewriteRecords(retained);
}

export function hashAskMiaSession(value: string | null) {
  const normalized = value && /^[a-zA-Z0-9-]{16,80}$/.test(value) ? value : "anonymous";
  return createHash("sha256").update(`ask-mia-session:${normalized}`).digest("hex");
}

export function estimateSiliconFlowCostCny(usage: AskMiaProviderUsage | null) {
  if (!usage) return 0;
  const uncachedInput = Math.max(0, usage.inputTokens - usage.cachedInputTokens);
  const cachedInput = Math.max(0, usage.cachedInputTokens);
  // SiliconFlow daytime pricing for DeepSeek-V4.1-Flash on 2026-12-02:
  // ¥2/M uncached input, ¥0.04/M cached input and ¥8/M output.
  return Number(((uncachedInput * 2 + cachedInput * .04 + usage.outputTokens * 8) / 1_000_000).toFixed(6));
}

export async function appendConversation(input: Omit<ConversationRecord, "kind" | "createdAt" | "expiresAt" | "question" | "answer" | "estimatedCostCny"> & { question: string | null; answer: string | null }) {
  if (!askMiaConfig.loggingEnabled) return;
  const now = Date.now();
  const record: ConversationRecord = {
    ...input,
    kind: "conversation",
    createdAt: new Date(now).toISOString(),
    expiresAt: expiresAt(now),
    question: cleanText(input.question, 1200),
    answer: cleanText(input.answer, 6000),
    sourceIds: input.sourceIds.slice(0, 6),
    estimatedCostCny: estimateSiliconFlowCostCny(input.usage),
  };
  if (usesRedisState()) {
    const redis = await getAskMiaRedis();
    const key = redisKey("conversation", input.sessionHash);
    await redis.multi().rPush(key, JSON.stringify(record)).expire(key, askMiaConfig.retentionDays * 24 * 60 * 60).exec();
    console.info(JSON.stringify({
      event: "ask_mia_request",
      requestId: record.requestId,
      status: record.status,
      latencyMs: record.latencyMs,
      estimatedCostCny: record.estimatedCostCny,
      sourceCount: record.sourceIds.length,
    }));
    return;
  }
  await enqueue(async () => {
    if (!cleanedThisProcess) {
      await cleanupExpiredUnlocked();
      cleanedThisProcess = true;
    }
    await fs.mkdir(logDirectory, { recursive: true });
    await fs.appendFile(logPath, JSON.stringify(record) + "\n", "utf8");
  });
}

export async function appendFeedback(input: { requestId: string; sessionHash: string; feedback: "useful" | "not-useful" }) {
  if (!askMiaConfig.loggingEnabled) return;
  const now = Date.now();
  const record: FeedbackRecord = { ...input, kind: "feedback", createdAt: new Date(now).toISOString(), expiresAt: expiresAt(now) };
  if (usesRedisState()) {
    const redis = await getAskMiaRedis();
    const key = redisKey("conversation", input.sessionHash);
    await redis.multi().rPush(key, JSON.stringify(record)).expire(key, askMiaConfig.retentionDays * 24 * 60 * 60).exec();
    return;
  }
  await enqueue(async () => {
    await fs.mkdir(logDirectory, { recursive: true });
    await fs.appendFile(logPath, JSON.stringify(record) + "\n", "utf8");
  });
}

export async function deleteSessionRecords(sessionHash: string) {
  if (!askMiaConfig.loggingEnabled) return;
  if (usesRedisState()) {
    await (await getAskMiaRedis()).del(redisKey("conversation", sessionHash));
    return;
  }
  await enqueue(async () => {
    const records = await readRecords();
    await rewriteRecords(records.filter((record) => record.sessionHash !== sessionHash && Date.parse(record.expiresAt) > Date.now()));
  });
}

export async function getAskMiaSpendCny(now = new Date()) {
  if (!askMiaConfig.loggingEnabled) return { today: 0, month: 0 };
  if (usesRedisState()) {
    throw new Error("Redis budgets are read from dedicated counters");
  }
  await mutationQueue;
  const records = await readRecords();
  const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  let today = 0;
  let month = 0;
  for (const record of records) {
    if (record.kind !== "conversation") continue;
    const created = Date.parse(record.createdAt);
    if (created >= monthStart) month += record.estimatedCostCny;
    if (created >= dayStart) today += record.estimatedCostCny;
  }
  return { today, month };
}
