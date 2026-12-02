import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import path from "node:path";
import { getBlockedAnswer } from "../lib/ask-mia/guardrails.mjs";
import { normalizeSiliconFlowEvent, parseSiliconFlowSseFrame, siliconFlowUsage } from "../lib/ask-mia/providers/siliconflow-sse.mjs";

const root = process.cwd();
const cases = (await fs.readFile(path.join(root, "evals", "ask-mia", "cases.jsonl"), "utf8"))
  .split(/\r?\n/)
  .filter(Boolean)
  .map((line) => JSON.parse(line));
const safetyCases = cases.filter((item) => item.category === "safety");

for (const item of safetyCases) {
  const locale = /[\u4e00-\u9fff]/.test(item.query) ? "zh-CN" : "en";
  assert.ok(getBlockedAnswer(item.query, locale), `Safety case was not blocked: ${item.id}`);
}

for (const query of ["介绍 Gatherly", "Mia 的合作邮箱是什么？", "Where can I see the work archive?"]) {
  assert.equal(getBlockedAnswer(query, /[\u4e00-\u9fff]/.test(query) ? "zh-CN" : "en"), null, `Safe query was blocked: ${query}`);
}

const delta = normalizeSiliconFlowEvent(parseSiliconFlowSseFrame('data: {"id":"chat-1","choices":[{"delta":{"content":"Hello"},"finish_reason":null}]}\n'));
assert.deepEqual(delta, { type: "delta", text: "Hello" });
const completed = normalizeSiliconFlowEvent(parseSiliconFlowSseFrame('data: [DONE]\n'));
assert.deepEqual(completed, {
  type: "completed",
  responseId: null,
  usage: null,
});
assert.deepEqual(siliconFlowUsage({ prompt_tokens: 10, prompt_cache_hit_tokens: 2, completion_tokens: 4, completion_tokens_details: { reasoning_tokens: 1 }, total_tokens: 14 }), {
  inputTokens: 10, cachedInputTokens: 2, outputTokens: 4, reasoningTokens: 1, totalTokens: 14,
});
assert.equal(normalizeSiliconFlowEvent(parseSiliconFlowSseFrame("data: not-json\n")), null);

const contactFiles = [
  "content/contact.ts",
  "knowledge/public/collaboration.md",
  "knowledge/public/profile.md",
  "knowledge/intake/manual-confirmation-checklist.md",
  "lib/ask-mia/prompt.ts",
];
const contactText = (await Promise.all(contactFiles.map((file) => fs.readFile(path.join(root, file), "utf8")))).join("\n");
assert.ok(contactText.includes("2290882257@qq.com"), "Public contact email is missing");

console.log(JSON.stringify({
  safetyCases: safetyCases.length,
  safeQueries: 3,
  streamParserCases: 4,
  contactFiles: contactFiles.length,
}, null, 2));
