import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { createConnection } from "node:net";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const previewDirectory = path.join(projectRoot, ".preview");
const statePath = path.join(previewDirectory, "server.json");
const legacyPidPath = path.join(previewDirectory, "server.pid");
const urlPath = path.join(previewDirectory, "preview.url");
const stdoutPath = path.join(previewDirectory, "next-dev.log");
const stderrPath = path.join(previewDirectory, "next-dev.error.log");
const expectedMarker = "Mia Miao";
const preferredPort = 3000;
const lastFallbackPort = 3010;
const distDirectory = ".preview/next-cache";

mkdirSync(previewDirectory, { recursive: true });

const args = process.argv.slice(2);
const action = args.find((value) => !value.startsWith("-")) ?? "start";
const shouldOpen = args.includes("--open") || action === "open";

function removeFile(filePath) {
  try {
    unlinkSync(filePath);
  } catch {
    // Missing state is normal after an interrupted or first-time run.
  }
}

function readState() {
  if (!existsSync(statePath)) return null;

  try {
    return JSON.parse(readFileSync(statePath, "utf8"));
  } catch {
    removeFile(statePath);
    return null;
  }
}

function processExists(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;

  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

async function inspectUrl(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1800) });
    const html = await response.text();
    return {
      reachable: true,
      expected: response.ok && html.includes(expectedMarker),
      status: response.status,
    };
  } catch {
    return { reachable: false, expected: false, status: null };
  }
}

function isPortInUse(port) {
  return new Promise((resolve) => {
    const socket = createConnection({ host: "127.0.0.1", port });
    let settled = false;

    const finish = (inUse) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(inUse);
    };

    socket.setTimeout(450);
    socket.once("connect", () => finish(true));
    socket.once("timeout", () => finish(false));
    socket.once("error", () => finish(false));
  });
}

function openPreview(url) {
  const opener = spawn("cmd.exe", ["/c", "start", "", url], {
    detached: true,
    stdio: "ignore",
    windowsHide: true,
  });
  opener.unref();
}

function writePreviewMetadata(state) {
  writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`, "utf8");
  writeFileSync(urlPath, `${state.url}\n`, "utf8");
  writeFileSync(legacyPidPath, `${state.pid}\n`, "utf8");
}

function clearPreviewMetadata() {
  removeFile(statePath);
  removeFile(legacyPidPath);
}

function stopProcessTree(pid) {
  if (!processExists(pid)) return true;

  if (process.platform === "win32") {
    const result = spawnSync("taskkill.exe", ["/PID", String(pid), "/T", "/F"], {
      stdio: "ignore",
      windowsHide: true,
    });
    return result.status === 0 || !processExists(pid);
  }

  try {
    process.kill(-pid, "SIGTERM");
    return true;
  } catch {
    return !processExists(pid);
  }
}

async function findPreviewTarget() {
  for (let port = preferredPort; port <= lastFallbackPort; port += 1) {
    const url = `http://127.0.0.1:${port}/`;
    const inspection = await inspectUrl(url);

    if (inspection.expected) {
      return { mode: "reuse", port, url };
    }

    if (!(await isPortInUse(port))) {
      return { mode: "start", port, url };
    }
  }

  throw new Error(`Ports ${preferredPort}-${lastFallbackPort} are all in use.`);
}

function buildKnowledgeIndex() {
  const scriptPath = path.join(projectRoot, "scripts", "build-ask-mia-index.mjs");
  const result = spawnSync(process.execPath, [scriptPath], {
    cwd: projectRoot,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: "inherit",
    windowsHide: true,
  });

  if (result.status !== 0) {
    throw new Error("Ask Mia knowledge index preparation failed.");
  }
}

async function startPreview() {
  const savedState = readState();
  if (savedState?.url) {
    const inspection = await inspectUrl(savedState.url);
    if (inspection.expected) {
      console.log(`Mia preview is already running (PID ${savedState.pid ?? "unknown"}).`);
      console.log(`Preview: ${savedState.url}`);
      if (shouldOpen) openPreview(savedState.url);
      return;
    }

    clearPreviewMetadata();
  }

  const target = await findPreviewTarget();
  if (target.mode === "reuse") {
    console.log("A healthy Mia preview is already using this port.");
    console.log(`Preview: ${target.url}`);
    if (shouldOpen) openPreview(target.url);
    return;
  }

  buildKnowledgeIndex();

  const nextCli = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");
  const stdoutFd = openSync(stdoutPath, "a");
  const stderrFd = openSync(stderrPath, "a");
  const child = spawn(
    process.execPath,
    [nextCli, "dev", "--hostname", "127.0.0.1", "--port", String(target.port)],
    {
      cwd: projectRoot,
      detached: true,
      env: {
        ...process.env,
        NEXT_DIST_DIR: distDirectory,
        NEXT_TELEMETRY_DISABLED: "1",
      },
      stdio: ["ignore", stdoutFd, stderrFd],
      windowsHide: true,
    },
  );

  closeSync(stdoutFd);
  closeSync(stderrFd);
  child.unref();

  const state = {
    version: 2,
    pid: child.pid,
    port: target.port,
    url: target.url,
    startedAt: new Date().toISOString(),
    distDirectory,
  };
  writePreviewMetadata(state);

  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline && processExists(child.pid)) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const inspection = await inspectUrl(target.url);
    if (inspection.expected) {
      console.log(`Mia preview started in the background (PID ${child.pid}).`);
      console.log(`Preview: ${target.url}`);
      console.log("It will stay available after this window closes.");
      console.log("Use STOP_PREVIEW.cmd when you want to stop it.");
      if (target.port !== preferredPort) {
        console.log(`Port ${preferredPort} was busy, so port ${target.port} was selected automatically.`);
      }
      if (shouldOpen) openPreview(target.url);
      return;
    }
  }

  stopProcessTree(child.pid);
  clearPreviewMetadata();
  throw new Error(`Preview did not become ready. Check ${stderrPath}`);
}

async function stopPreview() {
  const state = readState();
  if (!state?.pid) {
    console.log("No managed Mia preview is running.");
    return;
  }

  const stopped = stopProcessTree(state.pid);
  clearPreviewMetadata();

  if (!stopped) {
    throw new Error(`Could not stop preview process ${state.pid}.`);
  }

  console.log(`Mia preview stopped (PID ${state.pid}).`);
}

async function reportStatus() {
  const state = readState();
  if (!state?.url) {
    console.log("Mia preview status: stopped");
    return;
  }

  const inspection = await inspectUrl(state.url);
  if (inspection.expected) {
    console.log("Mia preview status: running");
    console.log(`PID: ${state.pid}`);
    console.log(`Preview: ${state.url}`);
    return;
  }

  console.log("Mia preview status: stale state detected");
  console.log("Run OPEN_PREVIEW.cmd to repair and restart it.");
}

try {
  if (action === "stop") {
    await stopPreview();
  } else if (action === "status") {
    await reportStatus();
  } else if (action === "start" || action === "open") {
    await startPreview();
  } else {
    throw new Error(`Unknown preview action: ${action}`);
  }
} catch (error) {
  console.error("");
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
