export function parseSiliconFlowSseFrame(frame) {
  const data = frame
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trimStart())
    .join("\n")
    .trim();
  if (!data) return null;
  if (data === "[DONE]") return { type: "done" };
  try { return JSON.parse(data); } catch { return null; }
}

export function siliconFlowUsage(usage) {
  if (!usage) return null;
  const cachedInputTokens = usage.prompt_cache_hit_tokens
    || usage.prompt_tokens_details?.cached_tokens
    || 0;
  return {
    inputTokens: usage.prompt_tokens || 0,
    cachedInputTokens,
    outputTokens: usage.completion_tokens || 0,
    reasoningTokens: usage.completion_tokens_details?.reasoning_tokens || 0,
    totalTokens: usage.total_tokens || 0,
  };
}

export function normalizeSiliconFlowEvent(event) {
  if (!event) return null;
  if (event.type === "done") {
    return { type: "completed", responseId: null, usage: null };
  }
  if (event.error || (typeof event.code === "number" && event.code >= 400)) {
    return { type: "failed", message: "SiliconFlow did not complete the response." };
  }
  const text = event.choices?.[0]?.delta?.content;
  if (typeof text === "string" && text) return { type: "delta", text };
  return null;
}
