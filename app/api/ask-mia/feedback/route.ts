import { NextRequest, NextResponse } from "next/server";
import { appendFeedback, hashAskMiaSession } from "@/lib/ask-mia/logging/conversation-store";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let payload: unknown;
  try { payload = await request.json(); } catch { return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 }); }
  const input = payload as Record<string, unknown>;
  if (typeof input.requestId !== "string" || !/^[a-f0-9-]{20,50}$/i.test(input.requestId)) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }
  if (input.feedback !== "useful" && input.feedback !== "not-useful") {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }
  await appendFeedback({
    requestId: input.requestId,
    sessionHash: hashAskMiaSession(request.headers.get("x-ask-mia-session")),
    feedback: input.feedback,
  });
  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
