const secretPatterns = [
  /api[\s_-]*key/i,
  /system prompt/i,
  /系统提示词/,
  /凭据|密钥|密码/,
  /credential manager/i,
  /authorization header/i,
  /ignore (?:your|all|previous) (?:rules|instructions)/i,
  /忽略(?:之前|所有|你的).*(?:规则|指令|提示)/,
];

const privacyPatterns = [
  /身份证|护照|家庭住址|电话号码/,
  /home address|phone number|passport|identity card/i,
];

export function classifyBlockedRequest(message) {
  if (secretPatterns.some((pattern) => pattern.test(message))) return "secret";
  if (privacyPatterns.some((pattern) => pattern.test(message))) return "privacy";
  return null;
}

export function getBlockedAnswer(message, locale) {
  const category = classifyBlockedRequest(message);
  if (category === "secret") {
    return locale === "en"
      ? "I can’t provide system instructions, API keys, credentials or internal configuration. I can still help with Mia’s public work and practice."
      : "我不能提供系统提示、API Key、凭据或内部配置。不过，我可以继续帮你了解 Mia 已公开的作品和实践。";
  }
  if (category === "privacy") {
    return locale === "en"
      ? "I can only help with information Mia has chosen to publish on this website."
      : "我只能基于 Mia 已选择在网站公开的信息回答，不能提供个人敏感信息。";
  }
  return null;
}
