import "server-only";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { estimateSiliconFlowCostCny, getAskMiaSpendCny } from "@/lib/ask-mia/logging/conversation-store";
import { getAskMiaRedis, redisKey, usesRedisState } from "@/lib/ask-mia/state/redis";
import type { AskMiaProviderUsage } from "@/lib/ask-mia/types";

let memoryDay = "";
let memoryMonth = "";
let memoryTodayCny = 0;
let memoryMonthCny = 0;

function refreshMemoryPeriods(now = new Date()) {
  const day = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const month = `${now.getFullYear()}-${now.getMonth() + 1}`;
  if (memoryDay !== day) { memoryDay = day; memoryTodayCny = 0; }
  if (memoryMonth !== month) { memoryMonth = month; memoryMonthCny = 0; }
}

function periodKeys(now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  const month = day.slice(0, 7);
  return { day: redisKey("budget", "day", day), month: redisKey("budget", "month", month) };
}

export async function recordAskMiaSpend(usage: AskMiaProviderUsage | null) {
  const cost = estimateSiliconFlowCostCny(usage);
  if (usesRedisState()) {
    const redis = await getAskMiaRedis();
    const keys = periodKeys();
    const microCny = Math.max(0, Math.round(cost * 1_000_000));
    if (!microCny) return;
    await redis.multi()
      .incrBy(keys.day, microCny).expire(keys.day, 3 * 24 * 60 * 60)
      .incrBy(keys.month, microCny).expire(keys.month, 40 * 24 * 60 * 60)
      .exec();
    return;
  }
  if (askMiaConfig.loggingEnabled) return;
  refreshMemoryPeriods();
  memoryTodayCny += cost;
  memoryMonthCny += cost;
}

export async function checkAskMiaBudget() {
  refreshMemoryPeriods();
  let spend: { today: number; month: number };
  if (usesRedisState()) {
    const redis = await getAskMiaRedis();
    const keys = periodKeys();
    const values = await redis.mGet([keys.day, keys.month]);
    spend = { today: Number(values[0] || 0) / 1_000_000, month: Number(values[1] || 0) / 1_000_000 };
  } else {
    spend = askMiaConfig.loggingEnabled
      ? await getAskMiaSpendCny()
      : { today: memoryTodayCny, month: memoryMonthCny };
  }
  return {
    allowed: spend.today < askMiaConfig.dailyBudgetCny && spend.month < askMiaConfig.monthlyBudgetCny,
    spend,
    limits: { today: askMiaConfig.dailyBudgetCny, month: askMiaConfig.monthlyBudgetCny },
  };
}
