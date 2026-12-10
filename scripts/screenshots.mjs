// Captures desktop and mobile screenshots of a running build.
// Usage: pnpm build && pnpm preview   (in another terminal)
//        pnpm screenshots [baseUrl] [outDir] [--full]
// Defaults: http://localhost:4173/ymk/  →  docs/screenshots
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, devices } from '@playwright/test';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const fullPage = args.includes('--full');
const [url = 'http://localhost:4173/ymk/', outDir = join(root, 'docs/screenshots')] = args.filter((arg) => !arg.startsWith('--'));

// eslint-disable-next-line no-unused-vars -- drop the WebKit hint; we render with Chromium
const { defaultBrowserType, ...iphone } = devices['iPhone 15'];
const targets = [
  { name: 'desktop', options: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 } },
  { name: 'mobile', options: iphone },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
try {
  for (const { name, options } of targets) {
    // Reduced motion: every section is rendered immediately, no scroll reveal.
    const context = await browser.newContext({ ...options, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const file = join(outDir, `${name}${fullPage ? '-full' : ''}.png`);
    await page.screenshot({ path: file, fullPage });
    console.log(file);
    await context.close();
  }
} finally {
  await browser.close();
}
