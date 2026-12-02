import { spawn } from "node:child_process";

const port = 3107;
const baseUrl = `http://127.0.0.1:${port}`;
const child = spawn(process.execPath, [
  "node_modules/next/dist/bin/next",
  "dev",
  "--hostname",
  "127.0.0.1",
  "--port",
  String(port),
], {
  cwd: process.cwd(),
  env: { ...process.env, NEXT_DIST_DIR: ".next-smoke" },
  stdio: ["ignore", "pipe", "pipe"],
  windowsHide: true,
});

let logs = "";
child.stdout.setEncoding("utf8");
child.stderr.setEncoding("utf8");
child.stdout.on("data", (chunk) => { logs += chunk; });
child.stderr.on("data", (chunk) => { logs += chunk; });

async function waitForServer() {
  const startedAt = Date.now();
  while (Date.now() - startedAt < 30000) {
    if (child.exitCode !== null) throw new Error(`Dev server exited early.\n${logs}`);
    try {
      const response = await fetch(baseUrl, { cache: "no-store" });
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Timed out waiting for dev server.\n${logs}`);
}

try {
  await waitForServer();
  const home = await fetch(baseUrl);
  const settings = await fetch(`${baseUrl}/settings/ask-mia`);
  const retrieval = await fetch(`${baseUrl}/api/ask-mia/retrieval?q=Canalways`).then((response) => response.json());
  const ask = await fetch(`${baseUrl}/api/ask-mia`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "介绍一下 Canalways", page: "/work", locale: "zh-CN" }),
  });
  const askBody = await ask.json();

  const result = {
    home: home.status,
    settings: settings.status,
    retrievalCount: retrieval.results?.length || 0,
    retrievalTop: retrieval.results?.[0]?.title || null,
    retrievalScore: retrieval.results?.[0]?.score || null,
    askStatus: ask.status,
    askOutcome: askBody.error || (typeof askBody.answer === "string" && askBody.answer.trim() ? "CONFIGURED" : null),
  };
  console.log(JSON.stringify(result, null, 2));

  if (home.status !== 200 || settings.status !== 200) throw new Error("Page smoke check failed");
  if (!result.retrievalCount || result.retrievalTop !== "Work Project Index") throw new Error("Retrieval smoke check failed");
  const validAskOutcome = (ask.status === 503 && askBody.error === "CONFIGURATION_REQUIRED")
    || (ask.status === 200 && typeof askBody.answer === "string" && askBody.answer.trim());
  if (!validAskOutcome) throw new Error("Ask Mia provider/fallback check failed");
} finally {
  child.kill();
}

