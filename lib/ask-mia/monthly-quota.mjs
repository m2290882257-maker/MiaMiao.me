const formatterCache = new Map();

function formatter(timeZone) {
  let value = formatterCache.get(timeZone);
  if (!value) {
    value = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    formatterCache.set(timeZone, value);
  }
  return value;
}

function zonedParts(date, timeZone) {
  const values = {};
  for (const part of formatter(timeZone).formatToParts(date)) {
    if (part.type !== "literal") values[part.type] = Number(part.value);
  }
  return values;
}

function offsetAt(timestamp, timeZone) {
  const parts = zonedParts(new Date(timestamp), timeZone);
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) - timestamp;
}

export function monthlyQuotaWindow(now = new Date(), timeZone = "Asia/Shanghai") {
  const parts = zonedParts(now, timeZone);
  const period = `${parts.year}-${String(parts.month).padStart(2, "0")}`;
  const nextMonth = parts.month === 12
    ? { year: parts.year + 1, month: 1 }
    : { year: parts.year, month: parts.month + 1 };
  const localMidnightAsUtc = Date.UTC(nextMonth.year, nextMonth.month - 1, 1);
  let resetAt = localMidnightAsUtc - offsetAt(localMidnightAsUtc, timeZone);
  resetAt = localMidnightAsUtc - offsetAt(resetAt, timeZone);
  return {
    period,
    resetAt,
    retryAfter: Math.max(1, Math.ceil((resetAt - now.getTime()) / 1000)),
  };
}

export const monthlyQuotaLua = `
local ipCount = tonumber(redis.call('GET', KEYS[1]) or '0')
local globalCount = tonumber(redis.call('GET', KEYS[2]) or '0')
local ipLimit = tonumber(ARGV[1])
local globalLimit = tonumber(ARGV[2])
local expiresAt = tonumber(ARGV[3])

if ipCount >= ipLimit then
  return {0, ipCount, globalCount, 1}
end
if globalCount >= globalLimit then
  return {0, ipCount, globalCount, 2}
end

ipCount = redis.call('INCR', KEYS[1])
globalCount = redis.call('INCR', KEYS[2])
redis.call('EXPIREAT', KEYS[1], expiresAt)
redis.call('EXPIREAT', KEYS[2], expiresAt)
return {1, ipCount, globalCount, 0}
`;
