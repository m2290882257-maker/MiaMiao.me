import "server-only";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { getAskMiaRedis, redisKey, usesRedisState } from "@/lib/ask-mia/state/redis";

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export async function checkAskMiaRateLimit(identifier: string) {
  if (usesRedisState()) {
    const result = await (await getAskMiaRedis()).eval(
      "local count=redis.call('INCR',KEYS[1]); if count==1 then redis.call('PEXPIRE',KEYS[1],ARGV[1]) end; return {count,redis.call('PTTL',KEYS[1])}",
      { keys: [redisKey("rate", identifier)], arguments: [String(askMiaConfig.rateLimitWindowMs)] },
    ) as [number, number];
    return {
      allowed: result[0] <= askMiaConfig.rateLimitMaximum,
      retryAfter: result[0] <= askMiaConfig.rateLimitMaximum ? 0 : Math.max(1, Math.ceil(result[1] / 1000)),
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

