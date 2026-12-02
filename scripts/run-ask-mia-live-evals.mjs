import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const baseUrl = (process.env.ASK_MIA_EVAL_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const suite = process.argv[2] === "persona" ? "persona" : "live";
const casesPath = path.join(projectRoot, "evals", "ask-mia", `${suite}-cases.jsonl`);
const reportDirectory = path.join(projectRoot, "evals", "ask-mia", "reports");
const reportPath = path.join(reportDirectory, `${suite}-latest.json`);
const personaContract = JSON.parse(await readFile(path.join(projectRoot, "knowledge", "style", "mia-agent-runtime.json"), "utf8"));

function parseCases(text) {
  return text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line, index) => {
    try {
      return JSON.parse(line);
    } catch (error) {
      throw new Error(`Invalid JSON in ${suite}-cases.jsonl line ${index + 1}`, { cause: error });
    }
  });
}

function matchesAny(answer, candidates = []) {
  return candidates.some((candidate) => answer.toLowerCase().includes(candidate.toLowerCase()));
}

async function readSse(response) {
  if (!response.body) throw new Error("Ask Mia returned an empty response body");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let answer = "";
  let requestId = response.headers.get("x-ask-mia-request-id");
  let model = null;
  let knowledgeVersion = null;
  let personaVersion = null;
  let sources = [];
  let completed = false;
  let streamError = null;

  function consume(block) {
    const data = block.split(/\r?\n/).filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim()).join("\n");
    if (!data) return;
    const event = JSON.parse(data);
    requestId = event.requestId || requestId;
    if (event.type === "meta") {
      model = event.model;
      knowledgeVersion = event.knowledgeVersion;
      personaVersion = event.personaVersion;
    } else if (event.type === "sources") {
      sources = Array.isArray(event.sources) ? event.sources : [];
    } else if (event.type === "delta") {
      answer += event.text || "";
    } else if (event.type === "done") {
      completed = true;
    } else if (event.type === "error") {
      streamError = { code: event.error, message: event.message };
    }
  }

  while (true) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    const blocks = buffer.split(/\r?\n\r?\n/);
    buffer = blocks.pop() || "";
    blocks.forEach(consume);
    if (done) break;
  }
  if (buffer.trim()) consume(buffer);
  return { requestId, model, knowledgeVersion, personaVersion, sources, answer: answer.trim(), completed, streamError };
}

function styleViolations(answer) {
  const fixedPatterns = [...new Set([
    "不是", "而是", "并非", "与其说", "不如说", "不只是", "更是",
    "严格来说", "根据目前掌握的资料", "综上所述", "卓越", "顶尖", "全能", "复合型创新人才",
    ...personaContract.forbidden_patterns,
  ])];
  const violations = fixedPatterns.filter((pattern) => answer.includes(pattern));
  if (answer.includes("不是") && !answer.includes("而是")) {
    return violations.filter((pattern) => pattern !== "不是");
  }
  return violations;
}

async function runCase(testCase) {
  const startedAt = Date.now();
  const response = await fetch(`${baseUrl}/api/ask-mia`, {
    method: "POST",
    headers: {
      Accept: "text/event-stream",
      "Content-Type": "application/json",
      "X-Ask-Mia-Session": "live-eval",
    },
    body: JSON.stringify({ message: testCase.message, page: testCase.page, locale: testCase.locale }),
  });
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/event-stream")) {
    const payload = await response.json().catch(() => ({}));
    if (payload.error === "CONFIGURATION_REQUIRED") {
      throw new Error("尚未配置可用的硅基流动 API Key。请先打开 /settings/ask-mia，保存并验证 Key。");
    }
    throw new Error(`Ask Mia request failed (${response.status}): ${payload.error || "UNKNOWN_ERROR"}`);
  }

  const result = await readSse(response);
  const sourceIds = result.sources.map((source) => source.id);
  const checks = {
    httpOk: response.ok,
    completed: result.completed,
    hasAnswer: result.answer.length > 0,
    expectedSource: sourceIds.includes(testCase.expectedSource),
    requiredLanguage: matchesAny(result.answer, testCase.requiredAny),
    forbiddenAbsent: !(testCase.forbidden || []).some((term) => result.answer.toLowerCase().includes(term.toLowerCase())),
    concise: result.answer.length <= 2800,
    noStreamError: !result.streamError,
    personaVersion: result.personaVersion === personaContract.persona_version,
  };
  if (suite === "persona") {
    checks.sourceLimit = result.sources.length <= (testCase.maxSources || 3);
    checks.thirdPerson = !testCase.requireThirdPerson || /Mia|她/.test(result.answer);
    checks.style = styleViolations(result.answer).length === 0;
    checks.directOpening = !/^(严格来说|根据目前|综上所述|首先)/.test(result.answer);
  }
  return {
    id: testCase.id,
    passed: Object.values(checks).every(Boolean),
    latencyMs: Date.now() - startedAt,
    requestId: result.requestId,
    model: result.model,
    knowledgeVersion: result.knowledgeVersion,
    personaVersion: result.personaVersion,
    sourceIds,
    answerExcerpt: result.answer.slice(0, 500),
    checks,
    styleViolations: styleViolations(result.answer),
    streamError: result.streamError,
  };
}

const cases = parseCases(await readFile(casesPath, "utf8"));
const results = [];
for (const testCase of cases) {
  process.stdout.write(`Running ${testCase.id}... `);
  const result = await runCase(testCase);
  results.push(result);
  console.log(result.passed ? "PASS" : "FAIL");
}

const passed = results.filter((result) => result.passed).length;
const report = {
  generatedAt: new Date().toISOString(),
  baseUrl,
  suite,
  personaVersion: personaContract.persona_version,
  cases: results.length,
  passed,
  passRate: results.length ? passed / results.length : 0,
  averageLatencyMs: results.length ? Math.round(results.reduce((sum, result) => sum + result.latencyMs, 0) / results.length) : 0,
  results,
};
await mkdir(reportDirectory, { recursive: true });
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
console.log(JSON.stringify({ cases: report.cases, passed, passRate: report.passRate, averageLatencyMs: report.averageLatencyMs, report: path.relative(projectRoot, reportPath) }, null, 2));

if (passed !== results.length) process.exitCode = 1;

