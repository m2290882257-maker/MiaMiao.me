import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [service, runtimeEnv, nextConfig] = await Promise.all([
  readFile("deploy/systemd/mia-portfolio.service", "utf8"),
  readFile("deploy/systemd/runtime.env.example", "utf8"),
  readFile("next.config.ts", "utf8"),
]);

for (const expected of [
  "CacheDirectory=mia-portfolio",
  "BindPaths=/var/cache/mia-portfolio:/opt/mia/current/.next/cache",
  "MemoryHigh=900M",
  "MemoryMax=1100M",
]) {
  assert(service.includes(expected), `Missing systemd deployment guard: ${expected}`);
}

for (const expected of [
  "ASK_MIA_IP_MONTHLY_LIMIT=10",
  "ASK_MIA_GLOBAL_MONTHLY_LIMIT=100",
  "ASK_MIA_QUOTA_TIME_ZONE=Asia/Shanghai",
]) {
  assert(runtimeEnv.includes(expected), `Missing production quota setting: ${expected}`);
}

assert(nextConfig.includes('"./.data/**/*"'), "Standalone tracing must exclude private runtime data");
assert(nextConfig.includes('"./scripts/windows-credential.ps1"'), "Standalone tracing must exclude the Windows credential helper");

console.log(JSON.stringify({
  quota: { perIpMonthly: 10, globalMonthly: 100, timeZone: "Asia/Shanghai" },
  cache: "/var/cache/mia-portfolio",
  memory: { highMiB: 900, maxMiB: 1100 },
  privateRuntimeDataExcluded: true,
}, null, 2));
