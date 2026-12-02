import { NextRequest, NextResponse } from "next/server";
import { askMiaConfig } from "@/lib/ask-mia/config";
import {
  deleteWindowsCredential,
  getWindowsCredentialStatus,
  writeWindowsCredential,
} from "@/lib/ask-mia/credentials/windows";
import {
  askMiaCsrfCookieName,
  createAskMiaCsrfToken,
  denyAskMiaLocalAdmin,
  guardAskMiaLocalMutation,
  isAskMiaLocalDevelopment,
} from "@/lib/ask-mia/local-admin";
import { knowledgeVersion } from "@/lib/ask-mia/retrieval/local-index";
import { askMiaPersonaVersion } from "@/lib/ask-mia/persona";

export const runtime = "nodejs";

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(request: NextRequest) {
  if (!isAskMiaLocalDevelopment(request)) return denyAskMiaLocalAdmin();
  const csrfToken = createAskMiaCsrfToken();
  let status: Awaited<ReturnType<typeof getWindowsCredentialStatus>>;
  try {
    status = await getWindowsCredentialStatus(askMiaConfig.credentialTarget);
  } catch {
    return jsonResponse({ error: "CREDENTIAL_STORE_UNAVAILABLE" }, 503);
  }
  const response = NextResponse.json({
    configured: status.configured,
    csrfToken,
    provider: askMiaConfig.provider,
    model: askMiaConfig.model,
    knowledgeVersion,
    personaVersion: askMiaPersonaVersion,
  });
  response.cookies.set(askMiaCsrfCookieName, csrfToken, {
    httpOnly: true,
    sameSite: "strict",
    secure: false,
    path: "/",
    maxAge: 60 * 30,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function POST(request: NextRequest) {
  const denied = guardAskMiaLocalMutation(request);
  if (denied) return denied;
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return jsonResponse({ error: "UNSUPPORTED_MEDIA_TYPE" }, 415);
  }
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > 2048) {
    return jsonResponse({ error: "REQUEST_TOO_LARGE" }, 413);
  }
  const body = await request.json().catch(() => null) as { apiKey?: unknown } | null;
  const apiKey = typeof body?.apiKey === "string" ? body.apiKey.trim() : "";
  if (apiKey.length < 8 || apiKey.length > 512) {
    return jsonResponse({ error: "INVALID_API_KEY" }, 400);
  }
  try {
    await writeWindowsCredential(askMiaConfig.credentialTarget, apiKey);
  } catch {
    return jsonResponse({ error: "CREDENTIAL_STORE_UNAVAILABLE" }, 503);
  }
  return jsonResponse({ configured: true });
}

export async function DELETE(request: NextRequest) {
  const denied = guardAskMiaLocalMutation(request);
  if (denied) return denied;
  try {
    await deleteWindowsCredential(askMiaConfig.credentialTarget);
  } catch {
    return jsonResponse({ error: "CREDENTIAL_STORE_UNAVAILABLE" }, 503);
  }
  return jsonResponse({ configured: false });
}

