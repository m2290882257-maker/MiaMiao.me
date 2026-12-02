import "server-only";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { createSiliconFlowProvider } from "@/lib/ask-mia/providers/siliconflow";
import type { AskMiaProvider } from "@/lib/ask-mia/types";

export function getAskMiaProvider(apiKey: string): AskMiaProvider {
  if (askMiaConfig.provider === "siliconflow") return createSiliconFlowProvider(apiKey);
  throw new Error(`Unsupported Ask Mia provider: ${askMiaConfig.provider}`);
}
