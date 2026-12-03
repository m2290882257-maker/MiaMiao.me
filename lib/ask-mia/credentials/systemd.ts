import "server-only";
import { readFile } from "node:fs/promises";

export async function readSystemdCredential(credentialPath: string): Promise<string | null> {
  if (!credentialPath.trim()) return null;
  try {
    const value = await readFile(credentialPath, "utf8");
    return value.trim() || null;
  } catch {
    return null;
  }
}
