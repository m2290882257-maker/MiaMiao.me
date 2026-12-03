import { createHash, randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { NextRequest, NextResponse } from "next/server";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { checkAskMiaBudget, recordAskMiaSpend } from "@/lib/ask-mia/budget";
import { checkAskMiaCircuit, recordAskMiaFailure, recordAskMiaSuccess } from "@/lib/ask-mia/circuit-breaker";
import { getApiKey, CredentialUnavailableError } from "@/lib/ask-mia/credentials";
import { getBlockedAnswer } from "@/lib/ask-mia/guardrails.mjs";
import { appendConversation, hashAskMiaSession } from "@/lib/ask-mia/logging/conversation-store";
import { buildAskMiaPrompt } from "@/lib/ask-mia/prompt";
import { askMiaPersonaVersion } from "@/lib/ask-mia/persona";
import { SiliconFlowProviderError } from "@/lib/ask-mia/providers/siliconflow";
import { getAskMiaProvider } from "@/lib/ask-mia/providers";
import { checkAskMiaRateLimit } from "@/lib/ask-mia/rate-limit";
import { AskMiaStateUnavailableError } from "@/lib/ask-mia/state/redis";
import { retrieveKnowledge, knowledgeVersion } from "@/lib/ask-mia/retrieval/local-index";
import { selectAskMiaSources } from "@/lib/ask-mia/retrieval/sources";
import { parseAskMiaRequest } from "@/lib/ask-mia/schemas";
import { encodeAskMiaSse } from "@/lib/ask-mia/sse";
import type { AskMiaErrorCode, AskMiaProviderUsage, AskMiaSource, AskMiaStreamEvent } from "@/lib/ask-mia/types";

export const runtime = "nodejs";

function clientIdentifier(request: NextRequest) {
  const rawIp = askMiaConfig.trustProxy ? request.headers.get(askMiaConfig.clientIpHeader) : null;
  const candidateIp = rawIp?.split(",")[0]?.trim() || "";
  const session = request.headers.get("x-ask-mia-session") || "";
  const identity = isIP(candidateIp) ? `ip:${candidateIp}` : /^[a-zA-Z0-9-]{16,80}$/.test(session) ? `session:${session}` : "anonymous";
  return createHash("sha256").update(identity).digest("hex").slice(0, 20);
}

function wantsStream(request: NextRequest) {
  return request.headers.get("accept")?.includes("text/event-stream") || false;
}

function json(requestId: string, body: Record<string, unknown>, status = 200, headers: Record<string, string> = {}) {
  return NextResponse.json({ requestId, ...body }, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Ask-Mia-Request-Id": requestId,
      ...headers,
    },
  });
}

function staticSse(requestId: string, events: AskMiaStreamEvent[]) {
  return new Response(new ReadableStream<Uint8Array>({
    start(controller) {
      for (const event of events) controller.enqueue(encodeAskMiaSse(event));
      controller.close();
    },
  }), {
    headers: {
      "Cache-Control": "no-store, no-transform",
      "Content-Type": "text/event-stream; charset=utf-8",
      "X-Accel-Buffering": "no",
      "X-Ask-Mia-Request-Id": requestId,
    },
  });
}

function publicError(error: unknown): { code: AskMiaErrorCode; message: string; status: number } {
  if (error instanceof CredentialUnavailableError) {
    return { code: "CONFIGURATION_REQUIRED", message: "Ask Mia AI 的模型密钥尚未在此环境中配置。", status: 503 };
  }
  if (error instanceof SiliconFlowProviderError && (error.status === 401 || error.status === 403)) {
    return { code: "CONFIGURATION_REQUIRED", message: "Ask Mia AI 的模型配置需要更新。", status: 503 };
  }
  return { code: "MODEL_UNAVAILABLE", message: "Ask Mia AI 暂时无法连接模型，请稍后再试。", status: 502 };
}

async function record(input: {
  requestId: string;
  sessionHash: string;
  question: string | null;
  answer: string | null;
  sources: AskMiaSource[];
  model: string;
  startedAt: number;
  status: "completed" | "blocked" | "failed" | "cancelled";
  errorCode?: string | null;
  usage?: AskMiaProviderUsage | null;
}) {
  await appendConversation({
    requestId: input.requestId,
    sessionHash: input.sessionHash,
    question: input.question,
    answer: input.answer,
    sourceIds: input.sources.map((source) => source.id),
    model: input.model,
    knowledgeVersion,
    personaVersion: askMiaPersonaVersion,
    latencyMs: Date.now() - input.startedAt,
    status: input.status,
    errorCode: input.errorCode || null,
    usage: input.usage || null,
  }).catch(() => undefined);
}

export async function POST(request: NextRequest) {
  const requestId = randomUUID();
  const startedAt = Date.now();
  const sessionHash = hashAskMiaSession(request.headers.get("x-ask-mia-session"));
  const streaming = wantsStream(request);
  let circuit;
  let budget;
  try {
    circuit = await checkAskMiaCircuit();
    budget = await checkAskMiaBudget();
  } catch (error) {
    if (error instanceof AskMiaStateUnavailableError) {
      return json(requestId, { error: "SERVICE_RECOVERING", message: "Ask Mia AI 正在短暂恢复，请稍后重试。" }, 503, { "Retry-After": "30" });
    }
    throw error;
  }
  if (!circuit.allowed) {
    return json(requestId, { error: "SERVICE_RECOVERING", message: "Ask Mia AI 正在短暂恢复，请稍后重试。" }, 503, { "Retry-After": String(circuit.retryAfter) });
  }

  if (!budget.allowed) {
    return json(requestId, { error: "BUDGET_EXCEEDED", message: "Ask Mia AI 今日的试运行额度已用完，请稍后再来。" }, 429);
  }

  let input;
  try {
    input = parseAskMiaRequest(await request.json());
  } catch {
    return json(requestId, { error: "INVALID_REQUEST", message: "请输入一个简短、完整的问题。" }, 400);
  }

  const blockedAnswer = getBlockedAnswer(input.message, input.locale);
  if (blockedAnswer) {
    void record({ requestId, sessionHash, question: null, answer: null, sources: [], model: "policy", startedAt, status: "blocked", errorCode: "POLICY_BLOCKED" });
    if (!streaming) return json(requestId, { answer: blockedAnswer, sources: [], model: "policy", knowledgeVersion, personaVersion: askMiaPersonaVersion });
    return staticSse(requestId, [
      { type: "meta", requestId, model: "policy", knowledgeVersion, personaVersion: askMiaPersonaVersion },
      { type: "sources", requestId, sources: [] },
      { type: "delta", requestId, text: blockedAnswer },
      { type: "done", requestId },
    ]);
  }

  const chunks = retrieveKnowledge(input.message, input.page, askMiaConfig.retrievalLimit);
  const sources = selectAskMiaSources(chunks);

  let provider;
  let providerStream;
  try {
    const apiKey = await getApiKey();
    const rate = await checkAskMiaRateLimit(clientIdentifier(request));
    if (!rate.allowed) {
      return json(requestId, { error: "RATE_LIMITED", message: "Ask Mia AI 本月的试运行额度已用完。" }, 429, { "Retry-After": String(rate.retryAfter) });
    }
    provider = getAskMiaProvider(apiKey);
    const prompt = buildAskMiaPrompt(input.message, input.locale, chunks);
    providerStream = await provider.streamResponse({ requestId, system: prompt.system, user: prompt.user, signal: request.signal });
  } catch (error) {
    if (error instanceof AskMiaStateUnavailableError) {
      return json(requestId, { error: "SERVICE_RECOVERING", message: "Ask Mia AI 正在短暂恢复，请稍后重试。" }, 503, { "Retry-After": "30" });
    }
    void recordAskMiaFailure().catch(() => undefined);
    const failure = publicError(error);
    void record({ requestId, sessionHash, question: input.message, answer: null, sources, model: askMiaConfig.model, startedAt, status: "failed", errorCode: failure.code });
    return json(requestId, { error: failure.code, message: failure.message, sources, knowledgeVersion, personaVersion: askMiaPersonaVersion }, failure.status);
  }

  if (!streaming) {
    const reader = providerStream.getReader();
    let answer = "";
    let usage: AskMiaProviderUsage | null = null;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value.type === "delta") answer += value.text;
        if (value.type === "completed") usage = value.usage;
        if (value.type === "failed") throw new SiliconFlowProviderError(502, value.message);
      }
      if (!answer.trim()) throw new SiliconFlowProviderError(502, "SiliconFlow returned no answer");
      await recordAskMiaSuccess();
      await recordAskMiaSpend(usage);
      await record({ requestId, sessionHash, question: input.message, answer, sources, model: provider.model, startedAt, status: "completed", usage });
      return json(requestId, { answer: answer.trim(), sources, model: provider.model, knowledgeVersion, personaVersion: askMiaPersonaVersion });
    } catch (error) {
      void recordAskMiaFailure().catch(() => undefined);
      const failure = publicError(error);
      void record({ requestId, sessionHash, question: input.message, answer: null, sources, model: provider.model, startedAt, status: request.signal.aborted ? "cancelled" : "failed", errorCode: failure.code, usage });
      return json(requestId, { error: failure.code, message: failure.message, sources, knowledgeVersion, personaVersion: askMiaPersonaVersion }, failure.status);
    }
  }

  const reader = providerStream.getReader();
  let cancelled = false;
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let answer = "";
      let usage: AskMiaProviderUsage | null = null;
      let completed = false;
      controller.enqueue(encodeAskMiaSse({ type: "meta", requestId, model: provider.model, knowledgeVersion, personaVersion: askMiaPersonaVersion }));
      controller.enqueue(encodeAskMiaSse({ type: "sources", requestId, sources }));
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value.type === "delta") {
            answer += value.text;
            controller.enqueue(encodeAskMiaSse({ type: "delta", requestId, text: value.text }));
          } else if (value.type === "completed") {
            completed = true;
            usage = value.usage;
          } else {
            throw new SiliconFlowProviderError(502, value.message);
          }
        }
        if (!completed || !answer.trim()) throw new SiliconFlowProviderError(502, "SiliconFlow stream did not complete");
        await recordAskMiaSuccess();
        await recordAskMiaSpend(usage);
        await record({ requestId, sessionHash, question: input.message, answer, sources, model: provider.model, startedAt, status: "completed", usage });
        controller.enqueue(encodeAskMiaSse({ type: "done", requestId }));
      } catch (error) {
        void recordAskMiaFailure().catch(() => undefined);
        const failure = publicError(error);
        await record({ requestId, sessionHash, question: input.message, answer: answer || null, sources, model: provider.model, startedAt, status: cancelled || request.signal.aborted ? "cancelled" : "failed", errorCode: failure.code, usage });
        if (!cancelled) controller.enqueue(encodeAskMiaSse({ type: "error", requestId, error: failure.code, message: failure.message }));
      } finally {
        if (!cancelled) controller.close();
      }
    },
    cancel(reason) {
      cancelled = true;
      void reader.cancel(reason).catch(() => undefined);
    },
  });

  return new Response(body, {
    headers: {
      "Cache-Control": "no-store, no-transform",
      "Content-Type": "text/event-stream; charset=utf-8",
      "X-Accel-Buffering": "no",
      "X-Ask-Mia-Request-Id": requestId,
    },
  });
}
