import type { AskMiaSource, RankedKnowledgeChunk } from "@/lib/ask-mia/types";

export function selectAskMiaSources(chunks: RankedKnowledgeChunk[], limit = 3): AskMiaSource[] {
  const sources: AskMiaSource[] = [];
  const seen = new Set<string>();
  for (const chunk of chunks) {
    if (seen.has(chunk.documentId)) continue;
    seen.add(chunk.documentId);
    sources.push({
      id: chunk.documentId,
      title: chunk.title,
      route: chunk.route?.startsWith("/") ? chunk.route : null,
      excerpt: chunk.text.replace(/\s+/g, " ").trim().slice(0, 220),
    });
    if (sources.length >= limit) break;
  }
  return sources;
}
