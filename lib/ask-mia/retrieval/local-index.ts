import "server-only";
import index from "@/generated/ask-mia-index.json";
import type { KnowledgeChunk } from "@/lib/ask-mia/types";
import { rankKnowledgeChunks } from "@/lib/ask-mia/retrieval/rank.mjs";

const chunks = index.chunks as KnowledgeChunk[];

export function retrieveKnowledge(query: string, page: string | null, limit: number) {
  return rankKnowledgeChunks(chunks, query, page, limit);
}

export const knowledgeVersion = index.knowledgeVersion;

