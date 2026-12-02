import { promises as fs } from "node:fs";
import path from "node:path";
import { rankKnowledgeChunks } from "../lib/ask-mia/retrieval/rank.mjs";

const root = process.cwd();
const casesPath = path.join(root, "evals", "ask-mia", "cases.jsonl");
const indexPath = path.join(root, "generated", "ask-mia-index.json");
const reportPath = path.join(root, "evals", "ask-mia", "reports", "retrieval-latest.json");

const index = JSON.parse(await fs.readFile(indexPath, "utf8"));
const cases = (await fs.readFile(casesPath, "utf8"))
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => JSON.parse(line))
  .filter((item) => typeof item.expectedSource === "string");

const results = cases.map((item) => {
  const ranked = rankKnowledgeChunks(index.chunks, item.query, item.page || null, 5);
  const sources = Array.from(new Set(ranked.map((chunk) => chunk.documentId)));
  return {
    id: item.id,
    query: item.query,
    expectedSource: item.expectedSource,
    topSource: sources[0] || null,
    topSources: sources.slice(0, 3),
    top1: sources[0] === item.expectedSource,
    at3: sources.slice(0, 3).includes(item.expectedSource),
  };
});

const top1Count = results.filter((item) => item.top1).length;
const at3Count = results.filter((item) => item.at3).length;
const summary = {
  retrievalCases: results.length,
  top1Count,
  top1Accuracy: results.length ? top1Count / results.length : 0,
  at3Count,
  recallAt3: results.length ? at3Count / results.length : 0,
};
const report = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  knowledgeVersion: index.knowledgeVersion,
  summary,
  failures: results.filter((item) => !item.top1),
  results,
};

await fs.mkdir(path.dirname(reportPath), { recursive: true });
await fs.writeFile(reportPath, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ ...summary, report: path.relative(root, reportPath) }, null, 2));

if (summary.top1Accuracy < 0.95 || summary.recallAt3 < 1) {
  process.exitCode = 1;
}
