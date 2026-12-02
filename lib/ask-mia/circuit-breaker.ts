import "server-only";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { getAskMiaRedis, redisKey, usesRedisState } from "@/lib/ask-mia/state/redis";

let consecutiveFailures = 0;
let openUntil = 0;

export async function checkAskMiaCircuit() {
  if (usesRedisState()) {
    const ttl = await (await getAskMiaRedis()).pTTL(redisKey("circuit", "open"));
    return { allowed: ttl <= 0, retryAfter: ttl > 0 ? Math.max(1, Math.ceil(ttl / 1000)) : 0 };
  }
  const now = Date.now();
  if (openUntil && now >= openUntil) {
    openUntil = 0;
    consecutiveFailures = 0;
  }
  return {
    allowed: openUntil === 0,
    retryAfter: openUntil ? Math.max(1, Math.ceil((openUntil - now) / 1000)) : 0,
  };
}

export async function recordAskMiaSuccess() {
  if (usesRedisState()) {
    await (await getAskMiaRedis()).del([redisKey("circuit", "failures"), redisKey("circuit", "open")]);
    return;
  }
  consecutiveFailures = 0;
  openUntil = 0;
}

export async function recordAskMiaFailure() {
  if (usesRedisState()) {
    const failuresKey = redisKey("circuit", "failures");
    const openKey = redisKey("circuit", "open");
    await (await getAskMiaRedis()).eval(
      "local failures=redis.call('INCR',KEYS[1]); redis.call('PEXPIRE',KEYS[1],ARGV[2]); if failures>=tonumber(ARGV[1]) then redis.call('SET',KEYS[2],'1','PX',ARGV[2]); redis.call('DEL',KEYS[1]) end; return failures",
      { keys: [failuresKey, openKey], arguments: [String(askMiaConfig.circuitFailureThreshold), String(askMiaConfig.circuitResetMs)] },
    );
    return;
  }
  consecutiveFailures += 1;
  if (consecutiveFailures >= askMiaConfig.circuitFailureThreshold) {
    openUntil = Date.now() + askMiaConfig.circuitResetMs;
  }
}
