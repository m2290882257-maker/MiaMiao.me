export function normalizeKnowledgeText(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
}

function queryTokens(value) {
  const normalized = normalizeKnowledgeText(value);
  const englishStopWords = new Set(["about", "and", "can", "for", "from", "how", "mia", "project", "tell", "the", "what", "where", "with", "work"]);
  const chineseStopWords = new Set(["介绍", "一下", "什么", "项目", "作品", "哪里", "在哪", "怎么", "多少", "具体", "负责", "公开"]);
  const result = new Set((normalized.match(/[a-z0-9]+/g) || []).filter((token) => token.length >= 3 && !englishStopWords.has(token)));
  const chinese = Array.from(normalized.replace(/[^\p{Script=Han}]/gu, ""));
  for (let index = 0; index < chinese.length - 1; index += 1) {
    const token = chinese[index] + chinese[index + 1];
    if (!chineseStopWords.has(token)) result.add(token);
  }
  return Array.from(result);
}

function intentBoost(query, documentType) {
  if (/(合作|联系|邮箱|邮件|报价|价格|多少钱|档期|回复|会接|collaborat|contact|email|price|available)/i.test(query) && documentType === "collaboration") return 180;
  if (/(在哪里|页面|入口|查看|导航|全部作品|看.*作品|生活照片|使用的工具|where\s+(?:can|do|is)|page|find|see)/i.test(query) && documentType === "navigation") return 150;
  if (/((?:mia|妙).*(?:做什么|是谁)|设计师|哪座城市|上海|实践方向|关注哪些|离开屏幕|what kind of designer|where is mia based|practice|focus)/i.test(query) && documentType === "profile") return 180;
  if (/(图片.*保存|采集.*图片|自动保存|故障恢复|持久化|审核.*关键词|代码质量|codex.*协作|durable media|revision ack)/i.test(query) && documentType === "project-evidence") return 230;
  if (/(角色一致|关键帧|音乐.*(?:情绪|结构|组织)|工作流|质量控制|任务拆解|多模型协作|character consistency|music structure|workflow)/i.test(query) && documentType === "project-practice") return 120;
  return 0;
}

function projectNumberFromQuery(query) {
  const prefixed = query.match(/(?:项目|作品|project|work|编号|no\.?)\s*0?([1-9]|1[0-5])/i)?.[1];
  const suffixed = query.match(/0?([1-9]|1[0-5])\s*号/i)?.[1];
  const padded = query.match(/\b0([1-9])\b/)?.[1];
  const doubleDigit = query.match(/\b(1[0-5])\b/)?.[1];
  return prefixed || suffixed || padded || doubleDigit || null;
}

function strongLatinPhrases(query) {
  return (query.match(/[a-z0-9][a-z0-9·.'’-]*(?:\s+[a-z0-9][a-z0-9·.'’-]*)*/gi) || [])
    .map(normalizeKnowledgeText)
    .filter((phrase) => phrase.length >= 3 && !["mia", "project", "work"].includes(phrase));
}

export function rankKnowledgeChunk(query, page, chunk) {
  const normalizedQuery = normalizeKnowledgeText(query);
  const names = [chunk.title, ...(chunk.aliases || [])].map(normalizeKnowledgeText).filter(Boolean);
  const normalizedText = normalizeKnowledgeText(chunk.text);
  let score = intentBoost(query, chunk.documentType);

  for (const name of names) {
    if (name === normalizedQuery) score += 150;
    else if (name.includes(normalizedQuery) || normalizedQuery.includes(name)) score += 110;
  }
  if (normalizedQuery && normalizedText.includes(normalizedQuery)) score += 40;
  for (const phrase of strongLatinPhrases(query)) {
    if (normalizedText.includes(phrase)) score += 110;
  }
  for (const token of queryTokens(query)) {
    if (names.some((name) => name.includes(token))) score += 16;
    if (normalizedText.includes(token)) score += 2;
  }
  if (page && chunk.routes.some((route) => page === route || page.startsWith(route.split("?")[0]))) score += 8;

  const projectNumber = projectNumberFromQuery(query);
  if (projectNumber) {
    const padded = projectNumber.padStart(2, "0");
    if (chunk.documentId === `project-${padded}` || chunk.documentId.startsWith(`project-${padded}-`)) score += 120;
    if (new RegExp(`\\|\\s*${padded}\\s*\\|`).test(chunk.text)) score += 80;
  }
  if (/(项目|作品|project|tell me about)/i.test(query) && chunk.documentType === "project-index") score += 20;

  return { ...chunk, score };
}

export function rankKnowledgeChunks(chunks, query, page = null, limit = 5) {
  return chunks
    .map((chunk) => rankKnowledgeChunk(query, page, chunk))
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score || b.sourcePriority - a.sourcePriority || a.id.localeCompare(b.id))
    .slice(0, limit);
}
