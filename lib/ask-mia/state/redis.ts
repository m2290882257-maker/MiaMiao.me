import "server-only";
import { createClient, type RedisClientType } from "redis";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { readAliyunKmsSecret } from "@/lib/ask-mia/credentials/aliyun-kms";

export class AskMiaStateUnavailableError extends Error {}

let clientPromise: Promise<RedisClientType> | null = null;

async function redisUrl() {
  if (askMiaConfig.redisUrl) return askMiaConfig.redisUrl;
  if (askMiaConfig.credentialSource === "aliyun-kms") {
    const value = await readAliyunKmsSecret(askMiaConfig.redisSecretName);
    if (value) return value;
  }
  throw new AskMiaStateUnavailableError("Ask Mia production state store is not configured");
}

export function usesRedisState() {
  return askMiaConfig.runtimeStore === "redis";
}

export function redisKey(...parts: string[]) {
  return [askMiaConfig.redisKeyPrefix, ...parts].join(":");
}

export async function getAskMiaRedis(): Promise<RedisClientType> {
  if (!usesRedisState()) throw new AskMiaStateUnavailableError("Redis state store is disabled");
  clientPromise ||= (async () => {
    const client = createClient({
      url: await redisUrl(),
      socket: {
        connectTimeout: 3_000,
        reconnectStrategy: (retries) => Math.min(100 * 2 ** retries, 2_000),
      },
    });
    client.on("error", () => {
      console.error(JSON.stringify({ event: "ask_mia_state_error", store: "redis" }));
    });
    await client.connect();
    return client as RedisClientType;
  })().catch((error) => {
    clientPromise = null;
    if (error instanceof AskMiaStateUnavailableError) throw error;
    throw new AskMiaStateUnavailableError("Ask Mia production state store is unavailable");
  });
  return clientPromise;
}
