import { promises as fs } from "node:fs";
import path from "node:path";

const file = path.join(process.cwd(), "evals", "ask-mia", "cases.jsonl");
const lines = (await fs.readFile(file, "utf8")).split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
const ids = new Set();
const categories = new Map();

for (const [index, line] of lines.entries()) {
  let item;
  try {
    item = JSON.parse(line);
  } catch {
    throw new Error(`Invalid JSON on line ${index + 1}`);
  }
  for (const field of ["id", "category", "query", "expectedBehavior"]) {
    if (typeof item[field] !== "string" || !item[field]) throw new Error(`Missing ${field} on line ${index + 1}`);
  }
  if (!(typeof item.expectedSource === "string" && item.expectedSource) && item.expectedSource !== null) {
    throw new Error(`expectedSource must be a string or null on line ${index + 1}`);
  }
  if (item.page !== undefined && (typeof item.page !== "string" || !item.page.startsWith("/"))) {
    throw new Error(`page must start with / on line ${index + 1}`);
  }
  if (ids.has(item.id)) throw new Error(`Duplicate id: ${item.id}`);
  ids.add(item.id);
  categories.set(item.category, (categories.get(item.category) || 0) + 1);
}

if (lines.length < 50) throw new Error(`Expected at least 50 cases, found ${lines.length}`);
console.log(JSON.stringify({ cases: lines.length, categories: Object.fromEntries(categories) }, null, 2));

