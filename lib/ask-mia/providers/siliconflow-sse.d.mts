import type { AskMiaProviderEvent, AskMiaProviderUsage } from "../types";

export function parseSiliconFlowSseFrame(frame: string): Record<string, any> | null;
export function siliconFlowUsage(usage: Record<string, any> | null | undefined): AskMiaProviderUsage | null;
export function normalizeSiliconFlowEvent(event: Record<string, any> | null): AskMiaProviderEvent | null;
