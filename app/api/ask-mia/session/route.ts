import { NextRequest, NextResponse } from "next/server";
import { deleteSessionRecords, hashAskMiaSession } from "@/lib/ask-mia/logging/conversation-store";

export const runtime = "nodejs";

export async function DELETE(request: NextRequest) {
  await deleteSessionRecords(hashAskMiaSession(request.headers.get("x-ask-mia-session")));
  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
