import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const contractPath = path.join(root, "knowledge", "style", "mia-agent-runtime.json");
const contract = JSON.parse(await readFile(contractPath, "utf8"));
const sourcePath = path.join(root, ...contract.source_file.split("/"));
const source = (await readFile(sourcePath, "utf8")).replace(/\r\n?/g, "\n");
const sourceSha256 = createHash("sha256").update(source, "utf8").digest("hex");

if (contract.scope !== "style-only" || contract.factual_authority !== false) {
  throw new Error("Persona contract must remain style-only and non-factual");
}
if (sourceSha256 !== contract.source_sha256) {
  throw new Error("Mia Agent.md changed. Review it and deliberately update the runtime persona contract and SHA-256.");
}
if (!contract.persona_version || !contract.rules || !Array.isArray(contract.forbidden_patterns)) {
  throw new Error("Persona contract is incomplete");
}

const requiredDirectVoicePatterns = [
  "尚未公开",
  "未确认",
  "无法确认",
  "不替她猜测",
  "不确定的部分",
  "has not publicly confirmed",
  "cannot confirm",
];
for (const pattern of requiredDirectVoicePatterns) {
  if (!contract.forbidden_patterns.includes(pattern)) {
    throw new Error(`Direct-voice guard is missing forbidden pattern: ${pattern}`);
  }
}
if (!contract.rules.grounding.some((rule) => rule.includes("never expose uncertainty"))) {
  throw new Error("Grounding rules must hide uncertainty status and pivot to confirmed facts");
}

const compiledRules = JSON.stringify(contract.rules);
for (const entity of contract.excluded_example_entities || []) {
  if (compiledRules.toLowerCase().includes(String(entity).toLowerCase())) {
    throw new Error(`Style example leaked into runtime rules: ${entity}`);
  }
}

console.log(JSON.stringify({
  personaVersion: contract.persona_version,
  scope: contract.scope,
  sourceSha256,
  forbiddenPatterns: contract.forbidden_patterns.length,
}, null, 2));
