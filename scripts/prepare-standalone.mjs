import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");

await mkdir(path.join(standalone, ".next"), { recursive: true });
await mkdir(path.join(standalone, ".next", "cache"), { recursive: true });
await cp(path.join(root, "public"), path.join(standalone, "public"), { recursive: true, force: true });
await cp(path.join(root, ".next", "static"), path.join(standalone, ".next", "static"), { recursive: true, force: true });
await rm(path.join(standalone, ".data"), { recursive: true, force: true });
await rm(path.join(standalone, "scripts", "windows-credential.ps1"), { force: true });

console.log("Prepared .next/standalone with public and static assets.");
