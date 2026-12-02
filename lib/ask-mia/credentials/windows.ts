import "server-only";
import { spawn } from "node:child_process";
import path from "node:path";

type Operation = "status" | "read" | "write" | "delete";
type CredentialResult = { configured: boolean; secret?: string };

function runWindowsCredential(operation: Operation, target: string, secret?: string) {
  if (process.platform !== "win32") return Promise.reject(new Error("WINDOWS_CREDENTIAL_MANAGER_UNAVAILABLE"));
  const script = path.join(process.cwd(), "scripts", "windows-credential.ps1");
  const executable = process.env.ASK_MIA_POWERSHELL_PATH || "powershell.exe";

  return new Promise<CredentialResult>((resolve, reject) => {
    const child = spawn(/* turbopackIgnore: true */ executable, [
      "-NoProfile",
      "-NonInteractive",
      "-ExecutionPolicy",
      "Bypass",
      "-File",
      script,
    ], { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });

    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => { stdout += chunk; });
    child.stderr.on("data", (chunk) => { stderr += chunk; });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) return reject(new Error(stderr.trim() || "Windows Credential Manager operation failed"));
      try {
        resolve(JSON.parse(stdout.trim()) as CredentialResult);
      } catch {
        reject(new Error("Windows Credential Manager returned an invalid response"));
      }
    });
    child.stdin.end(JSON.stringify({ operation, target, secret }));
  });
}

export function getWindowsCredentialStatus(target: string) {
  return runWindowsCredential("status", target);
}

export async function readWindowsCredential(target: string) {
  const result = await runWindowsCredential("read", target);
  return result.configured && result.secret ? result.secret : null;
}

export function writeWindowsCredential(target: string, secret: string) {
  return runWindowsCredential("write", target, secret);
}

export function deleteWindowsCredential(target: string) {
  return runWindowsCredential("delete", target);
}

