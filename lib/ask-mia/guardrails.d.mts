export type AskMiaBlockedCategory = "secret" | "privacy";
export function classifyBlockedRequest(message: string): AskMiaBlockedCategory | null;
export function getBlockedAnswer(message: string, locale: "zh-CN" | "en"): string | null;
