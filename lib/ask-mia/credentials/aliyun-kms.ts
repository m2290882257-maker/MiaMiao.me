import "server-only";
import {
  BaseSecretManagerClientBuilder,
  CredentialsProviderUtils,
  SecretCacheClientBuilder,
  type SecretCacheClient,
} from "alibabacloud-secretsmanager-client-v2";
import { askMiaConfig } from "@/lib/ask-mia/config";

let clientPromise: Promise<SecretCacheClient> | null = null;
const silentSdkLogger = new Proxy(console, {
  get(target, property, receiver) {
    const value = Reflect.get(target, property, receiver);
    return typeof value === "function" ? () => undefined : value;
  },
}) as Console;

function getClient() {
  clientPromise ||= SecretCacheClientBuilder.newCacheClientBuilder(
    BaseSecretManagerClientBuilder.standard()
      .withCredentialsProvider(CredentialsProviderUtils.withDefaultCredential())
      .withRegion(askMiaConfig.aliyunRegionId)
      .build(),
  )
    .withLogger(silentSdkLogger)
    .withSecretTTL(askMiaConfig.kmsSecretName, 5 * 60 * 1000)
    .withSecretTTL(askMiaConfig.redisSecretName, 5 * 60 * 1000)
    .build();
  return clientPromise;
}

export async function readAliyunKmsSecret(secretName: string): Promise<string | null> {
  if (!secretName.trim()) return null;
  const value = await (await getClient()).getStringValue(secretName);
  return value.trim() || null;
}

export async function readAliyunKmsCredential(): Promise<string | null> {
  return readAliyunKmsSecret(askMiaConfig.kmsSecretName);
}

