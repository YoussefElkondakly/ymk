// Injects the server-rendered app into dist/index.html so the page ships as
// static HTML: fast first paint, readable without JavaScript, crawlable.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const templatePath = `${root}dist/index.html`;
const ssrEntry = pathToFileURL(`${root}dist-ssr/entry-server.js`).href;

const { render } = await import(ssrEntry);
const template = await readFile(templatePath, 'utf8');

const placeholder = '<!--app-html-->';
if (!template.includes(placeholder)) {
  throw new Error(`Placeholder ${placeholder} not found in dist/index.html`);
}

const html = template.replace(placeholder, render());
await writeFile(templatePath, html);
await rm(`${root}dist-ssr`, { recursive: true, force: true });

console.log(`Pre-rendered dist/index.html (${(html.length / 1024).toFixed(1)} KiB)`);
