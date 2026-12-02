export type KnowledgeChunk = {
  id: string;
  documentId: string;
  documentType: string;
  sourcePriority: number;
  title: string;
  locale: string;
  route: string | null;
  routes: string[];
  aliases: string[];
  sourcePath: string;
  text: string;
};

export type RankedKnowledgeChunk = KnowledgeChunk & {
  score: number;
};

export type AskMiaSource = {
  id: string;
  title: string;
  route: string | null;
  excerpt: string;
};

export type AskMiaAnswer = {
  requestId: string;
  answer: string;
  sources: AskMiaSource[];
  model: string;
  knowledgeVersion: string;
  personaVersion: string;
};

export type AskMiaErrorCode =
  | "INVALID_REQUEST"
  | "RATE_LIMITED"
  | "BUDGET_EXCEEDED"
  | "SERVICE_RECOVERING"
  | "CONFIGURATION_REQUIRED"
  | "MODEL_UNAVAILABLE";

export type AskMiaErrorResponse = {
  requestId: string;
  error: AskMiaErrorCode;
  message: string;
  sources?: AskMiaSource[];
  knowledgeVersion?: string;
  personaVersion?: string;
};

export type AskMiaProviderInput = {
  requestId: string;
  system: string;
  user: string;
  signal?: AbortSignal;
};

export type AskMiaProviderHealth = {
  ok: boolean;
  provider: string;
  model: string;
  detail?: string;
};

export type AskMiaProviderUsage = {
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  totalTokens: number;
};

export type AskMiaProviderEvent =
  | { type: "delta"; text: string }
  | { type: "completed"; responseId: string | null; usage: AskMiaProviderUsage | null }
  | { type: "failed"; message: string };

export type AskMiaStreamEvent =
  | { type: "meta"; requestId: string; model: string; knowledgeVersion: string; personaVersion: string }
  | { type: "sources"; requestId: string; sources: AskMiaSource[] }
  | { type: "delta"; requestId: string; text: string }
  | { type: "done"; requestId: string }
  | { type: "error"; requestId: string; error: AskMiaErrorCode; message: string };

export interface AskMiaProvider {
  readonly name: string;
  readonly model: string;
  streamResponse(input: AskMiaProviderInput): Promise<ReadableStream<AskMiaProviderEvent>>;
  healthcheck(): Promise<AskMiaProviderHealth>;
}

