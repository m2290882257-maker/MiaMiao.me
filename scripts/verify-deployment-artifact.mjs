import assert from "node:assert/strict";
import { lstat, readlink, readdir, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");
const requireLinux = process.argv.includes("--require-linux");
const forbiddenSegments = new Set([".data", ".git"]);
const forbiddenExtensions = new Set([".ps1"]);
let files = 0;
let bytes = 0;
let hasLinuxSharp = false;

if (requireLinux) assert.equal(process.platform, "linux", "Deployment artifacts must be built on Linux");

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    const relative = path.relative(standalone, absolute).replaceAll("\\", "/");
    const segments = relative.split("/");
    assert(!segments.some((segment) => forbiddenSegments.has(segment)), `Forbidden private path in artifact: ${relative}`);
    assert(!forbiddenExtensions.has(path.extname(entry.name).toLowerCase()), `Forbidden Windows script in artifact: ${relative}`);
    assert(!relative.includes("sharp-win32-"), `Windows native dependency in artifact: ${relative}`);

    const metadata = await lstat(absolute);
    if (metadata.isSymbolicLink()) {
      const target = await readlink(absolute);
      assert(!path.isAbsolute(target) && !/^[a-zA-Z]:[\\/]/.test(target), `Absolute link in artifact: ${relative} -> ${target}`);
      continue;
    }
    if (entry.isDirectory()) {
      await walk(absolute);
      continue;
    }
    if (entry.isFile()) {
      files += 1;
      bytes += metadata.size;
      if (relative.includes("sharp-linux-x64")) hasLinuxSharp = true;
    }
  }
}

for (const required of ["server.js", "public", ".next/static", ".next/cache"]) {
  await stat(path.join(standalone, required));
}
await walk(standalone);
if (requireLinux) assert(hasLinuxSharp, "Linux sharp runtime is missing from the deployment artifact");

console.log(JSON.stringify({
  platform: process.platform,
  files,
  sizeMiB: Number((bytes / 1024 / 1024).toFixed(2)),
  linuxSharp: hasLinuxSharp,
  deployable: !requireLinux || process.platform === "linux",
}, null, 2));
