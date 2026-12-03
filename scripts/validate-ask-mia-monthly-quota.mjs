import assert from "node:assert/strict";
import { monthlyQuotaLua, monthlyQuotaWindow } from "../lib/ask-mia/monthly-quota.mjs";

const beforeBoundary = monthlyQuotaWindow(new Date("2026-12-31T15:59:59.000Z"), "Asia/Shanghai");
const afterBoundary = monthlyQuotaWindow(new Date("2026-12-31T16:00:00.000Z"), "Asia/Shanghai");

assert.equal(beforeBoundary.period, "2026-12");
assert.equal(beforeBoundary.resetAt, Date.parse("2026-12-31T16:00:00.000Z"));
assert.equal(beforeBoundary.retryAfter, 1);
assert.equal(afterBoundary.period, "2027-01");
assert.equal(afterBoundary.resetAt, Date.parse("2027-01-31T16:00:00.000Z"));
assert.match(monthlyQuotaLua, /KEYS\[1\]/);
assert.match(monthlyQuotaLua, /KEYS\[2\]/);
assert.match(monthlyQuotaLua, /EXPIREAT/);

console.log(JSON.stringify({
  timeZone: "Asia/Shanghai",
  beforeBoundary,
  afterBoundary,
  limits: { ip: 10, global: 100 },
}, null, 2));
