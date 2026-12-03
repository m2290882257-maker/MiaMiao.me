import "server-only";
import { askMiaConfig } from "@/lib/ask-mia/config";
import { readSystemdCredential } from "@/lib/ask-mia/credentials/systemd";
import { readWindowsCredential } from "@/lib/ask-mia/credentials/windows";

export class CredentialUnavailableError extends Error {}

export async function getApiKey() {
  try {
    const value = askMiaConfig.credentialSource === "windows-credential-manager"
      ? await readWindowsCredential(askMiaConfig.credentialTarget)
      : askMiaConfig.credentialSource === "systemd-credential"
        ? await readSystemdCredential(askMiaConfig.credentialPath)
        : null;
    if (!value) throw new CredentialUnavailableError("Ask Mia credential is not configured");
    return value;
  } catch (error) {
    if (error instanceof CredentialUnavailableError) throw error;
    throw new CredentialUnavailableError("Ask Mia credential is unavailable");
  }
}

