import type { KnowledgeChunk, RankedKnowledgeChunk } from "@/lib/ask-mia/types";

export function normalizeKnowledgeText(value: string): string;
export function rankKnowledgeChunk(query: string, page: string | null, chunk: KnowledgeChunk): RankedKnowledgeChunk;
export function rankKnowledgeChunks(chunks: KnowledgeChunk[], query: string, page?: string | null, limit?: number): RankedKnowledgeChunk[];
