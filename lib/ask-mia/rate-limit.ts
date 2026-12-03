import "server-only";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { monthlyQuotaLua, monthlyQuotaWindow } from "@/lib/ask-mia/monthly-quota.mjs";
import { getAskMiaRedis, redisKey, usesRedisState } from "@/lib/ask-mia/state/redis";

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export async function checkAskMiaRateLimit(identifier: string) {
  if (usesRedisState()) {
    const window = monthlyQuotaWindow(new Date(), askMiaConfig.quotaTimeZone);
    const result = await (await getAskMiaRedis()).eval(
      monthlyQuotaLua,
      {
        keys: [redisKey("quota", window.period, "ip", identifier), redisKey("quota", window.period, "global")],
        arguments: [
          String(askMiaConfig.ipMonthlyLimit),
          String(askMiaConfig.globalMonthlyLimit),
          String(Math.ceil(window.resetAt / 1000)),
        ],
      },
    ) as [number, number, number, number];
    return {
      allowed: result[0] === 1,
      retryAfter: result[0] === 1 ? 0 : window.retryAfter,
      scope: result[3] === 1 ? "ip" : result[3] === 2 ? "global" : null,
    };
  }

  const now = Date.now();
  const current = buckets.get(identifier);
  if (!current || current.resetAt <= now) {
    buckets.set(identifier, { count: 1, resetAt: now + askMiaConfig.rateLimitWindowMs });
    return { allowed: true, retryAfter: 0 };
  }
  if (current.count >= askMiaConfig.rateLimitMaximum) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) };
  }
  current.count += 1;
  if (buckets.size > 1000) {
    for (const [key, bucket] of buckets) if (bucket.resetAt <= now) buckets.delete(key);
  }
  return { allowed: true, retryAfter: 0 };
}

