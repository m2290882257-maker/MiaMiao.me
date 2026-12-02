import { NextRequest, NextResponse } from "next/server";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { retrieveKnowledge, knowledgeVersion } from "@/lib/ask-mia/retrieval/local-index";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") return new NextResponse(null, { status: 404 });
  const query = request.nextUrl.searchParams.get("q")?.trim() || "";
  if (!query) return NextResponse.json({ knowledgeVersion, results: [] });
  const results = retrieveKnowledge(query.slice(0, askMiaConfig.maxInputChars), null, askMiaConfig.retrievalLimit);
  return NextResponse.json({
    knowledgeVersion,
    results: results.map(({ id, documentId, documentType, sourcePriority, title, route, sourcePath, score, text }) => ({
      id, documentId, documentType, sourcePriority, title, route, sourcePath, score, excerpt: text.replace(/\s+/g, " ").slice(0, 300),
    })),
  });
}

