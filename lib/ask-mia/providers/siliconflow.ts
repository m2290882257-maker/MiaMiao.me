import "server-only";
import { askMiaConfig } from "@/lib/ask-mia/config";
import {
  normalizeSiliconFlowEvent,
  parseSiliconFlowSseFrame,
  siliconFlowUsage,
} from "@/lib/ask-mia/providers/siliconflow-sse.mjs";
import type { AskMiaProvider, AskMiaProviderEvent, AskMiaProviderInput, AskMiaProviderUsage } from "@/lib/ask-mia/types";

export class SiliconFlowProviderError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
  }
}

export function createSiliconFlowProvider(apiKey: string): AskMiaProvider {
  return {
    name: "siliconflow",
    model: askMiaConfig.model,

    async streamResponse(input: AskMiaProviderInput) {
      const upstreamController = new AbortController();
      const abortFromRequest = () => upstreamController.abort(input.signal?.reason);
      input.signal?.addEventListener("abort", abortFromRequest, { once: true });
      const timeout = setTimeout(() => upstreamController.abort(new Error("MODEL_TIMEOUT")), askMiaConfig.requestTimeoutMs);

      let response: Response;
      try {
        response = await fetch(`${askMiaConfig.baseUrl}/chat/completions`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "X-Trace-Id": input.requestId,
          },
          body: JSON.stringify({
            model: askMiaConfig.model,
            messages: [
              { role: "system", content: input.system },
              { role: "user", content: input.user },
            ],
            stream: true,
            max_tokens: askMiaConfig.maxOutputTokens,
            enable_thinking: false,
            temperature: 0.4,
          }),
          cache: "no-store",
          signal: upstreamController.signal,
        });
      } catch (error) {
        clearTimeout(timeout);
        input.signal?.removeEventListener("abort", abortFromRequest);
        if (upstreamController.signal.aborted) throw new SiliconFlowProviderError(504, "SiliconFlow request timed out or was cancelled");
        throw error;
      }

      if (!response.ok || !response.body) {
        clearTimeout(timeout);
        input.signal?.removeEventListener("abort", abortFromRequest);
        throw new SiliconFlowProviderError(response.status || 502, "SiliconFlow request failed");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      return new ReadableStream<AskMiaProviderEvent>({
        async start(controller) {
          let buffer = "";
          let terminal = false;
          let responseId: string | null = null;
          let usage: AskMiaProviderUsage | null = null;

          const consume = (frame: string) => {
            const event = parseSiliconFlowSseFrame(frame);
            if (!event || terminal) return;
            if (typeof event.id === "string") responseId = event.id;
            usage = siliconFlowUsage(event.usage) || usage;
            const normalized = normalizeSiliconFlowEvent(event);
            if (!normalized) return;
            if (normalized.type === "completed") {
              controller.enqueue({ type: "completed", responseId, usage });
              terminal = true;
              return;
            }
            controller.enqueue(normalized);
            if (normalized.type === "failed") terminal = true;
          };

          try {
            while (true) {
              const { done, value } = await reader.read();
              buffer += decoder.decode(value, { stream: !done });
              const frames = buffer.split(/\r?\n\r?\n/);
              buffer = frames.pop() || "";
              frames.forEach(consume);
              if (done) break;
            }
            if (buffer.trim()) consume(buffer);
            if (!terminal && !input.signal?.aborted) {
              controller.enqueue({ type: "failed", message: "SiliconFlow stream ended unexpectedly." });
            }
            controller.close();
          } catch (error) {
            if (!input.signal?.aborted) controller.error(error);
            else controller.close();
          } finally {
            clearTimeout(timeout);
            input.signal?.removeEventListener("abort", abortFromRequest);
            reader.releaseLock();
          }
        },
        cancel(reason) {
          upstreamController.abort(reason);
          void reader.cancel(reason).catch(() => undefined);
        },
      });
    },

    async healthcheck() {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      try {
        const response = await fetch(`${askMiaConfig.baseUrl}/models?sub_type=chat`, {
          headers: { Authorization: `Bearer ${apiKey}` },
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          const detail = response.status === 401 || response.status === 403
            ? "authentication_failed"
            : response.status === 429
              ? "rate_limited"
              : "unavailable";
          return { ok: false, provider: "siliconflow", model: askMiaConfig.model, detail };
        }
        const payload = await response.json().catch(() => null) as { data?: Array<{ id?: unknown }> } | null;
        const modelAvailable = payload?.data?.some((model) => model.id === askMiaConfig.model) || false;
        return {
          ok: modelAvailable,
          provider: "siliconflow",
          model: askMiaConfig.model,
          detail: modelAvailable ? undefined : "model_unavailable",
        };
      } catch {
        return { ok: false, provider: "siliconflow", model: askMiaConfig.model, detail: "unreachable" };
      } finally {
        clearTimeout(timeout);
      }
    },
  };
}
