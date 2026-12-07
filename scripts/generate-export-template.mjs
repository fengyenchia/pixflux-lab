import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { watch } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = join(root, "runtime");
const output = join(root, "features/exporter/generated/runtime-sources.ts");

async function collect(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collect(path)));
    else if (/\.(?:ts|tsx)$/.test(entry.name) && !/\.test\./.test(entry.name)) files.push(path);
  }
  return files;
}

export async function generateExportTemplate() {
  const files = await collect(sourceRoot);
  if (!files.some((file) => relative(sourceRoot, file) === "ParticleImage.tsx")) {
    throw new Error("Runtime entry ParticleImage.tsx is missing; refusing to generate an incomplete export.");
  }
  const sources = {};
  for (const file of files) {
    sources[relative(sourceRoot, file).replaceAll("\\", "/")] = await readFile(file, "utf8");
  }
  const content = `// Generated from runtime by scripts/generate-export-template.mjs. Do not edit.\nexport const runtimeSources: Record<string, string> = ${JSON.stringify(sources, null, 2)};\n`;
  await mkdir(dirname(output), { recursive: true });
  let existing = "";
  try { existing = await readFile(output, "utf8"); } catch { /* first generation */ }
  if (existing !== content) {
    await writeFile(output, content, "utf8");
    process.stdout.write(`Export template synchronized (${files.length} runtime files).\n`);
  }
  return sources;
}

await generateExportTemplate();

if (process.argv.includes("--watch")) {
  let timeout;
  let running = Promise.resolve();
  const watcher = watch(sourceRoot, { recursive: true }, (_event, filename) => {
    if (!filename || !/\.(?:ts|tsx)$/.test(filename)) return;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      running = running.then(generateExportTemplate).catch((error) => {
        process.stderr.write(`Export template generation failed: ${error.message}\n`);
      });
    }, 100);
  });
  const close = () => { clearTimeout(timeout); watcher.close(); };
  process.on("SIGINT", close);
  process.on("SIGTERM", close);
}
