import type { AskMiaStreamEvent } from "@/lib/ask-mia/types";

const encoder = new TextEncoder();

export function encodeAskMiaSse(event: AskMiaStreamEvent) {
  return encoder.encode(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
}
