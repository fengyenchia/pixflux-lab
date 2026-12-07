import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { generateExportTemplate } from "./generate-export-template.mjs";
const require = createRequire(import.meta.url);
await generateExportTemplate();
const watcher = spawn(process.execPath, ["scripts/generate-export-template.mjs", "--watch"], { stdio: "inherit" });
const next = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", ...process.argv.slice(2)], { stdio: "inherit" });
let stopping = false;
function stop(code = 0) { if (stopping) return; stopping = true; watcher.kill(); next.kill(); process.exitCode = code; }
process.on("SIGINT", () => stop());
process.on("SIGTERM", () => stop());
next.on("exit", (code) => stop(code ?? 0));
watcher.on("exit", (code) => { if (!stopping && code) stop(code); });
