import { NextRequest, NextResponse } from "next/server";
import { CredentialUnavailableError, getApiKey } from "@/lib/ask-mia/credentials";
import { guardAskMiaLocalMutation } from "@/lib/ask-mia/local-admin";
import { getAskMiaProvider } from "@/lib/ask-mia/providers";

export const runtime = "nodejs";

function response(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  const denied = guardAskMiaLocalMutation(request);
  if (denied) return denied;

  try {
    const apiKey = await getApiKey();
    const health = await getAskMiaProvider(apiKey).healthcheck();
    return response({
      configured: true,
      ok: health.ok,
      provider: health.provider,
      model: health.model,
      status: health.ok ? "ready" : health.detail || "unavailable",
    });
  } catch (error) {
    if (error instanceof CredentialUnavailableError) {
      return response({ configured: false, ok: false, status: "configuration_required" }, 409);
    }
    return response({ configured: true, ok: false, status: "unavailable" }, 502);
  }
}

