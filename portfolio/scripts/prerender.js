// Injects the server-rendered app into dist/index.html so crawlers and AI
// agents get the full content without running JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const indexPath = `${root}dist/index.html`;
const ssrDir = `${root}dist-ssr`;
const PLACEHOLDER = "<!--app-html-->";

const { render } = await import(`${ssrDir}/entry-server.js`);
const template = await readFile(indexPath, "utf8");

if (!template.includes(PLACEHOLDER)) {
  throw new Error(`Missing ${PLACEHOLDER} in dist/index.html`);
}

await writeFile(indexPath, template.replace(PLACEHOLDER, render()));
await rm(ssrDir, { recursive: true, force: true });
process.stdout.write("Prerendered dist/index.html\n");
