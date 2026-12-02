import runtimePersona from "@/knowledge/style/mia-agent-runtime.json";

export const askMiaPersonaVersion = runtimePersona.persona_version;

export function buildAskMiaPersonaInstructions(locale: "zh-CN" | "en") {
  const rules = [
    ...runtimePersona.rules.identity,
    ...runtimePersona.rules.answer_shape,
    ...runtimePersona.rules.voice,
    ...runtimePersona.rules.grounding,
  ];

  const localized = locale === "en"
    ? "Answer in natural English."
    : "默认使用简体中文；用自然、亲和而克制的口吻，避免翻译腔。";

  return [
    `Persona contract: ${runtimePersona.persona_version} (${runtimePersona.scope}).`,
    ...rules,
    localized,
    `Avoid these writing patterns: ${runtimePersona.forbidden_patterns.join("; ")}.`,
  ].join("\n");
}
