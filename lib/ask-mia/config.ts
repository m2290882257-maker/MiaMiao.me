import "server-only";

function integer(name: string, fallback: number, min: number, max: number) {
  const value = Number.parseInt(process.env[name] || "", 10);
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

function decimal(name: string, fallback: number, min: number, max: number) {
  const value = Number.parseFloat(process.env[name] || "");
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

function bool(name: string, fallback: boolean) {
  const value = process.env[name]?.trim().toLowerCase();
  if (value === "true" || value === "1") return true;
  if (value === "false" || value === "0") return false;
  return fallback;
}

export const askMiaConfig = {
  provider: process.env.ASK_MIA_PROVIDER || "siliconflow",
  baseUrl: (process.env.SILICONFLOW_BASE_URL || "https://api.siliconflow.cn/v1").replace(/\/$/, ""),
  model: process.env.SILICONFLOW_MODEL || "deepseek-ai/DeepSeek-V4.1-Flash",
  credentialSource: process.env.ASK_MIA_CREDENTIAL_SOURCE || (process.env.NODE_ENV === "production" ? "systemd-credential" : "windows-credential-manager"),
  credentialTarget: process.env.ASK_MIA_WINDOWS_CREDENTIAL_TARGET || "MiaPortfolio/DeepSeekApiKey",
  credentialPath: process.env.ASK_MIA_SYSTEMD_CREDENTIAL_PATH || "/run/credentials/mia-portfolio.service/siliconflow-api-key",
  runtimeStore: process.env.ASK_MIA_RUNTIME_STORE || (process.env.NODE_ENV === "production" ? "redis" : "local"),
  redisUrl: process.env.ASK_MIA_REDIS_URL || "",
  redisKeyPrefix: process.env.ASK_MIA_REDIS_KEY_PREFIX || "mia-portfolio",
  trustProxy: bool("ASK_MIA_TRUST_PROXY", false),
  clientIpHeader: process.env.ASK_MIA_CLIENT_IP_HEADER || "x-forwarded-for",
  maxInputChars: integer("ASK_MIA_MAX_INPUT_CHARS", 1200, 100, 4000),
  maxOutputTokens: integer("ASK_MIA_MAX_OUTPUT_TOKENS", 600, 100, 1600),
  retrievalLimit: integer("ASK_MIA_RETRIEVAL_LIMIT", 5, 1, 8),
  requestTimeoutMs: integer("ASK_MIA_REQUEST_TIMEOUT_MS", 30000, 3000, 60000),
  loggingEnabled: bool("ASK_MIA_LOGGING_ENABLED", process.env.NODE_ENV !== "production"),
  retentionDays: integer("ASK_MIA_RETENTION_DAYS", 30, 1, 90),
  dailyBudgetCny: decimal("ASK_MIA_DAILY_BUDGET_CNY", 3, .1, 1000),
  monthlyBudgetCny: decimal("ASK_MIA_MONTHLY_BUDGET_CNY", 30, 1, 10000),
  circuitFailureThreshold: integer("ASK_MIA_CIRCUIT_FAILURE_THRESHOLD", 3, 1, 20),
  circuitResetMs: integer("ASK_MIA_CIRCUIT_RESET_MS", 60000, 5000, 600000),
  ipMonthlyLimit: integer("ASK_MIA_IP_MONTHLY_LIMIT", 10, 1, 1000),
  globalMonthlyLimit: integer("ASK_MIA_GLOBAL_MONTHLY_LIMIT", 100, 1, 100_000),
  quotaTimeZone: process.env.ASK_MIA_QUOTA_TIME_ZONE || "Asia/Shanghai",
  rateLimitWindowMs: integer("ASK_MIA_RATE_LIMIT_WINDOW_MS", 5 * 60 * 1000, 10_000, 60 * 60 * 1000),
  rateLimitMaximum: integer("ASK_MIA_RATE_LIMIT_MAXIMUM", 20, 1, 1000),
} as const;

