export function monthlyQuotaWindow(now?: Date, timeZone?: string): {
  period: string;
  resetAt: number;
  retryAfter: number;
};

export const monthlyQuotaLua: string;
