import { askMiaConfig } from "@/lib/ask-mia/config";

export type ValidAskMiaRequest = {
  message: string;
  page: string | null;
  locale: "zh-CN" | "en";
};

export function parseAskMiaRequest(value: unknown): ValidAskMiaRequest {
  if (!value || typeof value !== "object") throw new Error("INVALID_REQUEST");
  const input = value as Record<string, unknown>;
  const message = typeof input.message === "string" ? input.message.trim() : "";
  if (!message || message.length > askMiaConfig.maxInputChars) throw new Error("INVALID_MESSAGE");
  const page = typeof input.page === "string" && input.page.startsWith("/") ? input.page.slice(0, 160) : null;
  const locale = input.locale === "en" ? "en" : "zh-CN";
  return { message, page, locale };
}

