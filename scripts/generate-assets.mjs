// Generates public/og-image.png, public/apple-touch-icon.png and public/favicon-32.png
// from HTML using Playwright, so they share the site's fonts and tokens.
// Run with: pnpm assets   (outputs are committed; re-run only when the brand changes)
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const root = fileURLToPath(new URL('..', import.meta.url));
const font = (pkg, file) => pathToFileURL(join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).href;
const markSvg = await readFile(join(root, 'public/favicon.svg'), 'utf8');

const fontFaces = `
  @font-face { font-family: 'Geist'; src: url('${font('geist', 'geist-latin-wght-normal.woff2')}') format('woff2'); font-weight: 100 900; }
  @font-face { font-family: 'Geist Mono'; src: url('${font('geist-mono', 'geist-mono-latin-wght-normal.woff2')}') format('woff2'); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  html, body { background: #0a0b0d; }
`;

const ogHtml = `<!doctype html><html><head><style>${fontFaces}
  body { width: 1200px; height: 630px; font-family: 'Geist'; color: #eceef1; position: relative; overflow: hidden; }
  .grid { position: absolute; inset: 0;
    background-image: linear-gradient(to right, rgb(255 255 255 / .04) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / .04) 1px, transparent 1px);
    background-size: 56px 56px; mask-image: radial-gradient(ellipse 80% 70% at 30% 0%, #000 30%, transparent 100%); }
  .glow { position: absolute; top: -260px; left: 120px; width: 900px; height: 520px; border-radius: 50%; background: rgb(242 180 90 / .07); filter: blur(110px); }
  .wrap { position: absolute; inset: 72px 80px; display: flex; flex-direction: column; }
  .mark svg { width: 64px; height: 64px; }
  .eyebrow { margin-top: 56px; font-family: 'Geist Mono'; font-size: 20px; letter-spacing: .14em; text-transform: uppercase; color: #a3aab4; display: flex; align-items: center; gap: 14px; }
  .dot { width: 9px; height: 9px; border-radius: 50%; background: #f2b45a; }
  h1 { margin-top: 22px; font-size: 92px; line-height: .98; letter-spacing: -.045em; font-weight: 600; }
  p { margin-top: 26px; max-width: 900px; font-size: 30px; line-height: 1.4; color: #a3aab4; }
  p b { color: #eceef1; font-weight: 500; }
  .foot { margin-top: auto; display: flex; justify-content: space-between; align-items: center; font-family: 'Geist Mono'; font-size: 19px; color: #7d858f; border-top: 1px solid #22262c; padding-top: 26px; }
  .foot span:last-child { color: #f2b45a; }
</style></head><body>
  <div class="grid"></div><div class="glow"></div>
  <div class="wrap">
    <div class="mark">${markSvg}</div>
    <div class="eyebrow"><span class="dot"></span>Software Engineer · Egypt</div>
    <h1>Youssef Elkondakly</h1>
    <p><b>Reliable software</b>, complex engineering problems, and business requirements turned into meaningful digital products.</p>
    <div class="foot"><span>Backend · Frontend · Mobile · Test architecture</span><span>youssefelkondakly.github.io/ymk</span></div>
  </div>
</body></html>`;

const iconHtml = (size) => `<!doctype html><html><head><style>${fontFaces}
  body { width: ${size}px; height: ${size}px; display: grid; place-items: center; background: #0a0b0d; }
  svg { width: ${size}px; height: ${size}px; display: block; }
</style></head><body>${markSvg}</body></html>`;

const outputs = [
  { file: 'og-image.png', html: ogHtml, width: 1200, height: 630 },
  { file: 'apple-touch-icon.png', html: iconHtml(180), width: 180, height: 180 },
  { file: 'favicon-32.png', html: iconHtml(32), width: 32, height: 32 },
];

const workDir = await mkdtemp(join(tmpdir(), 'ymk-assets-'));
const browser = await chromium.launch();
try {
  for (const { file, html, width, height } of outputs) {
    const htmlPath = join(workDir, `${file}.html`);
    await writeFile(htmlPath, html);
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(htmlPath).href);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(root, 'public', file), omitBackground: false });
    await page.close();
    console.log(`public/${file} (${width}×${height})`);
  }
} finally {
  await browser.close();
  await rm(workDir, { recursive: true, force: true });
}
