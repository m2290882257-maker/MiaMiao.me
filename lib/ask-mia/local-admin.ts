import "server-only";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const askMiaCsrfCookieName = "ask_mia_csrf";
const askMiaProcessCsrfToken = randomBytes(32).toString("base64url");

function normalizeHostname(hostname: string) {
  return hostname.trim().toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
}

function isLoopbackHostname(hostname: string) {
  const value = normalizeHostname(hostname);
  return value === "127.0.0.1" || value === "localhost" || value === "::1";
}

function requestAuthority(request: NextRequest) {
  return (request.headers.get("host") || request.nextUrl.host).trim().toLowerCase();
}

function authorityHostname(authority: string) {
  try {
    return new URL(`http://${authority}`).hostname;
  } catch {
    return "";
  }
}

export function isAskMiaLocalDevelopment(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") return false;
  return isLoopbackHostname(authorityHostname(requestAuthority(request)));
}

export function hasAskMiaSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const originUrl = new URL(origin);
    return originUrl.protocol === "http:"
      && isLoopbackHostname(originUrl.hostname)
      && originUrl.host.toLowerCase() === requestAuthority(request);
  } catch {
    return false;
  }
}

export function hasValidAskMiaCsrf(request: NextRequest) {
  const cookie = request.cookies.get(askMiaCsrfCookieName)?.value || "";
  const header = request.headers.get("x-ask-mia-csrf") || "";
  if (!cookie || !header || cookie.length !== header.length) return false;
  return timingSafeEqual(Buffer.from(cookie), Buffer.from(header));
}

export function createAskMiaCsrfToken() {
  // A single, unpredictable token per dev-server process avoids React Strict
  // Mode's duplicate status requests racing and invalidating each other.
  return askMiaProcessCsrfToken;
}

export function denyAskMiaLocalAdmin() {
  return new NextResponse(null, { status: 404 });
}

export function guardAskMiaLocalMutation(request: NextRequest) {
  if (!isAskMiaLocalDevelopment(request)) return denyAskMiaLocalAdmin();
  if (!hasAskMiaSameOrigin(request)) {
    return NextResponse.json(
      { error: "LOCAL_ORIGIN_MISMATCH" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }
  if (!hasValidAskMiaCsrf(request)) {
    return NextResponse.json(
      { error: "CSRF_TOKEN_INVALID" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }
  return null;
}

