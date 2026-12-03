import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const knowledgeDirectory = path.join(root, "knowledge");
const publicDirectory = path.join(knowledgeDirectory, "public");
const manifestPath = path.join(knowledgeDirectory, "manifest.json");
const outputPath = path.join(root, "generated", "ask-mia-index.json");
const maxChunkLength = 1400;
const supportedAssetTypes = new Map([
  [".html", "text/html"],
  [".svg", "image/svg+xml"],
]);
const unsafeMarkupPatterns = [
  /<script\b/i,
  /<iframe\b/i,
  /<object\b/i,
  /<embed\b/i,
  /<foreignObject\b/i,
  /\son[a-z]+\s*=/i,
  /javascript\s*:/i,
];

function normalizeRelativePath(value) {
  return value.replaceAll("\\", "/");
}

function resolvePublicPath(relativePath, kind) {
  if (typeof relativePath !== "string" || !relativePath.trim()) {
    throw new Error(`${kind} path must be a non-empty string`);
  }
  const normalized = normalizeRelativePath(relativePath.trim());
  const absolute = path.resolve(knowledgeDirectory, normalized);
  const relativeToPublic = path.relative(publicDirectory, absolute);
  if (relativeToPublic.startsWith("..") || path.isAbsolute(relativeToPublic)) {
    throw new Error(`${kind} must stay inside knowledge/public: ${relativePath}`);
  }
  return { absolute, normalized };
}

function parseScalar(value) {
  const trimmed = value.trim();
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed);
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return trimmed.slice(1, -1).split(",").map((item) => item.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
  }
  return trimmed.replace(/^["']|["']$/g, "");
}

function parseDocument(raw, sourcePath, defaults = {}) {
  const normalizedRaw = raw.replace(/\r\n?/g, "\n");
  const frontmatter = normalizedRaw.match(/^---\n([\s\S]*?)\n---\n?/);
  const metadata = { ...defaults };
  let body = normalizedRaw;
  if (frontmatter) {
    for (const line of frontmatter[1].split("\n")) {
      const separator = line.indexOf(":");
      if (separator < 1) continue;
      metadata[line.slice(0, separator).trim()] = parseScalar(line.slice(separator + 1));
    }
    body = normalizedRaw.slice(frontmatter[0].length);
  }

  return {
    id: String(metadata.id || sourcePath.replace(/[\\/]/g, "-").replace(/\.md$/i, "")),
    title: String(metadata.title || body.match(/^#\s+(.+)$/m)?.[1] || path.basename(sourcePath, ".md")),
    type: String(metadata.type || "document"),
    status: String(metadata.status || "draft"),
    visibility: String(metadata.visibility || "private"),
    locale: String(metadata.locale || "en"),
    routes: Array.isArray(metadata.routes) ? metadata.routes : [],
    aliases: Array.isArray(metadata.aliases) ? metadata.aliases : [],
    sourcePriority: Number.isFinite(metadata.source_priority) ? metadata.source_priority : 0,
    body: body.trim(),
  };
}

function expandManifestDocuments(manifest) {
  const entries = manifest.documents.map((documentPath) => ({ path: documentPath, defaults: {} }));
  for (const bundle of manifest.project_bundles || []) {
    if (!bundle || typeof bundle !== "object" || !Array.isArray(bundle.documents)) {
      throw new Error("manifest.project_bundles entries must define documents");
    }
    const baseId = String(bundle.id || "").trim();
    const directory = String(bundle.directory || "").trim();
    if (!baseId || !directory) throw new Error("Project bundle must define id and directory");
    for (const item of bundle.documents) {
      const descriptor = typeof item === "string" ? { path: item } : item;
      const relativePath = String(descriptor?.path || "").trim();
      if (!relativePath) throw new Error(`Project bundle ${baseId} contains an empty document path`);
      const stem = path.basename(relativePath, path.extname(relativePath))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const overview = relativePath === "overview.md";
      entries.push({
        path: normalizeRelativePath(path.join(directory, relativePath)),
        defaults: {
          id: descriptor.id || (overview ? baseId : `${baseId}-${stem}`),
          type: descriptor.type || (overview ? "project" : "project-detail"),
          status: bundle.status || "confirmed",
          visibility: bundle.visibility || "public",
          locale: bundle.locale || manifest.default_locale || "zh-CN",
          routes: bundle.route ? [bundle.route] : [],
          aliases: Array.isArray(bundle.aliases) ? bundle.aliases : [],
          source_priority: Number(bundle.source_priority || 0) + (overview ? 20 : 0),
        },
      });
    }
  }
  return entries;
}

function splitIntoChunks(document, sourcePath) {
  const sections = document.body.split(/(?=^#{1,3}\s+)/m).map((section) => section.trim()).filter(Boolean);
  const chunks = [];
  let buffer = "";

  const flush = () => {
    const text = buffer.trim();
    if (!text) return;
    chunks.push({
      id: `${document.id}#${chunks.length + 1}`,
      documentId: document.id,
      documentType: document.type,
      sourcePriority: document.sourcePriority,
      title: document.title,
      locale: document.locale,
      route: document.routes[0] || null,
      routes: document.routes,
      aliases: document.aliases,
      sourcePath,
      text,
    });
    buffer = "";
  };

  for (const section of sections) {
    if (section.length > maxChunkLength) {
      flush();
      for (const paragraph of section.split(/\r?\n\r?\n/)) {
        if ((buffer + "\n\n" + paragraph).length > maxChunkLength) flush();
        buffer += `${buffer ? "\n\n" : ""}${paragraph}`;
      }
      continue;
    }
    if ((buffer + "\n\n" + section).length > maxChunkLength) flush();
    buffer += `${buffer ? "\n\n" : ""}${section}`;
  }
  flush();
  return chunks;
}

function validateMarkup(raw, extension, sourcePath) {
  if (extension === ".svg" && !/<svg\b/i.test(raw)) throw new Error(`Invalid SVG root: ${sourcePath}`);
  if (extension === ".html" && !/(?:<!doctype\s+html|<html\b)/i.test(raw)) throw new Error(`Invalid HTML root: ${sourcePath}`);
  for (const pattern of unsafeMarkupPatterns) {
    if (pattern.test(raw)) throw new Error(`Unsafe markup (${pattern}) in ${sourcePath}`);
  }
}

async function inspectSupportingAssets(groups = []) {
  if (!Array.isArray(groups)) throw new Error("manifest.supporting_assets must be an array");
  const assets = [];
  const seen = new Set();
  for (const group of groups) {
    if (!group || typeof group !== "object") throw new Error("Invalid supporting asset group");
    if (group.status !== "confirmed" || group.visibility !== "public") continue;
    if (group.index_for_model !== false) {
      throw new Error(`Supporting asset group must set index_for_model to false: ${group.id || "unknown"}`);
    }
    if (!Array.isArray(group.files)) throw new Error(`Supporting asset group has no files: ${group.id || "unknown"}`);
    for (const sourcePath of group.files) {
      const { absolute, normalized } = resolvePublicPath(sourcePath, "Supporting asset");
      if (seen.has(normalized)) throw new Error(`Duplicate supporting asset: ${normalized}`);
      seen.add(normalized);
      const extension = path.extname(normalized).toLowerCase();
      const mimeType = supportedAssetTypes.get(extension);
      if (!mimeType) throw new Error(`Unsupported supporting asset type: ${normalized}`);
      const normalizedRaw = (await fs.readFile(absolute, "utf8")).replace(/\r\n?/g, "\n");
      const canonicalBytes = Buffer.from(normalizedRaw, "utf8");
      validateMarkup(normalizedRaw, extension, normalized);
      assets.push({
        id: `${group.id}:${path.basename(normalized)}`,
        collectionId: String(group.id),
        route: typeof group.route === "string" && group.route.startsWith("/") ? group.route : null,
        sourcePath: normalizeRelativePath(path.join("knowledge", normalized)),
        mimeType,
        bytes: canonicalBytes.byteLength,
        sha256: createHash("sha256").update(canonicalBytes).digest("hex"),
        indexedForModel: false,
      });
    }
  }
  return assets;
}

const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
if (!Array.isArray(manifest.documents) || manifest.documents.length === 0) {
  throw new Error("manifest.documents must list at least one public Markdown document");
}

const documents = [];
const chunks = [];
const documentIds = new Set();
const documentPaths = new Set();
for (const entry of expandManifestDocuments(manifest)) {
  const listedPath = entry.path;
  const { absolute, normalized } = resolvePublicPath(listedPath, "Knowledge document");
  if (path.extname(normalized).toLowerCase() !== ".md") throw new Error(`Knowledge document must be Markdown: ${normalized}`);
  if (documentPaths.has(normalized)) throw new Error(`Duplicate knowledge document: ${normalized}`);
  documentPaths.add(normalized);
  const sourcePath = normalizeRelativePath(path.join("knowledge", normalized));
  const document = parseDocument(await fs.readFile(absolute, "utf8"), sourcePath, entry.defaults);
  if (document.status !== "confirmed" || document.visibility !== "public") {
    throw new Error(`Manifest document must be confirmed and public: ${sourcePath}`);
  }
  if (documentIds.has(document.id)) throw new Error(`Duplicate knowledge document id: ${document.id}`);
  documentIds.add(document.id);
  documents.push({
    id: document.id,
    title: document.title,
    documentType: document.type,
    sourcePriority: document.sourcePriority,
    locale: document.locale,
    routes: document.routes,
    aliases: document.aliases,
    sourcePath,
  });
  chunks.push(...splitIntoChunks(document, sourcePath));
}

const assets = await inspectSupportingAssets(manifest.supporting_assets);
await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.writeFile(outputPath, JSON.stringify({
  schemaVersion: 2,
  knowledgeVersion: manifest.knowledge_version,
  documents,
  assets,
  chunks,
}, null, 2) + "\n");

console.log(`Ask Mia index: ${documents.length} documents, ${chunks.length} chunks, ${assets.length} audited assets -> ${path.relative(root, outputPath)}`);
