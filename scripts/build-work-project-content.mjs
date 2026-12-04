import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const projectRoot = process.cwd();
const sourceRoot = path.join(projectRoot, "content", "work-projects");
const outputPath = path.join(projectRoot, "content", "work-project-content.generated.json");

function readSection(body, heading) {
  const marker = `## ${heading}`;
  const start = body.indexOf(marker);
  if (start < 0) return "";
  const contentStart = start + marker.length;
  const next = body.indexOf("\n## ", contentStart);
  return body.slice(contentStart, next < 0 ? body.length : next).trim();
}

function readParagraphs(value) {
  return value
    .split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.replace(/\r?\n/g, " ").trim())
    .filter(Boolean);
}

function parseDocument(source, directory) {
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!frontmatter) throw new Error(`${directory}/en.md has no frontmatter`);

  const projectId = frontmatter[1].match(/^project_id:\s*["']?(\d+)["']?\s*$/m)?.[1];
  if (!projectId) throw new Error(`${directory}/en.md has no project_id`);

  const body = source.slice(frontmatter[0].length);
  const heroSummary = readParagraphs(readSection(body, "Hero Summary")).join(" ");
  const outcome = readParagraphs(readSection(body, "Outcome & Boundary")).join(" ");
  const facts = [...readSection(body, "Project Facts").matchAll(/^- \*\*(.+?):\*\*\s*(.+)$/gm)]
    .map((match) => ({ label: match[1].trim(), value: match[2].trim() }));

  const headingMatches = [...body.matchAll(/^## (\d{2}) — (.+)$/gm)];
  const sections = headingMatches.map((match, index) => {
    const contentStart = match.index + match[0].length;
    const contentEnd = headingMatches[index + 1]?.index ?? body.indexOf("\n## Outcome & Boundary", contentStart);
    return {
      eyebrow: `Section ${match[1]}`,
      title: match[2].trim(),
      paragraphs: readParagraphs(body.slice(contentStart, contentEnd < 0 ? body.length : contentEnd)),
    };
  });

  if (!heroSummary || !outcome || facts.length === 0 || sections.length !== 4) {
    throw new Error(`${directory}/en.md does not match the required project-content structure`);
  }

  return { projectId: Number(projectId), heroSummary, facts, sections, outcome };
}

const directories = (await readdir(sourceRoot, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const projects = [];
for (const directory of directories) {
  const sourcePath = path.join(sourceRoot, directory, "en.md");
  try {
    projects.push(parseDocument(await readFile(sourcePath, "utf8"), directory));
  } catch (error) {
    if (error?.code === "ENOENT") continue;
    throw error;
  }
}

projects.sort((a, b) => a.projectId - b.projectId);
if (new Set(projects.map((project) => project.projectId)).size !== projects.length) {
  throw new Error("Duplicate project_id values found in English work-project content");
}

const next = `${JSON.stringify({ version: 1, locale: "en", projects }, null, 2)}\n`;
let current = "";
try {
  current = await readFile(outputPath, "utf8");
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}
if (current !== next) await writeFile(outputPath, next, "utf8");

console.log(`Built ${projects.length} English work-project narratives.`);
