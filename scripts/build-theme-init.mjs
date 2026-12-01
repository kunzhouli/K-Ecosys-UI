import { readFile, writeFile } from "node:fs/promises";

const script = await readFile(new URL("./theme-init.js", import.meta.url), "utf8");
await Promise.all([
  writeFile(new URL("../dist/theme-init.js", import.meta.url), `export default ${JSON.stringify(script)};\n`),
  writeFile(new URL("../dist/theme-init.d.ts", import.meta.url), "declare const script: string;\nexport default script;\n"),
]);
