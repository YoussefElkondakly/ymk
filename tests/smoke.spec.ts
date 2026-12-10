import { expect, test, type Page } from '@playwright/test';

const HOME = '/ymk/';
const SECTIONS = ['about', 'experience', 'projects', 'case-studies', 'workflow', 'capabilities', 'contact'];

/** Collects console errors, uncaught exceptions and failed same-origin requests. */
function watchForProblems(page: Page, origin: string) {
  const problems: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
  page.on('requestfailed', (request) => problems.push(`requestfailed: ${request.url()}`));
  page.on('response', (response) => {
    if (response.url().startsWith(origin) && response.status() >= 400) {
      problems.push(`HTTP ${response.status()}: ${response.url()}`);
    }
  });
  return problems;
}

test.describe('portfolio smoke', () => {
  test('loads under the /ymk/ base path without errors or failed requests', async ({ page, baseURL }) => {
    const problems = watchForProblems(page, new URL(baseURL!).origin);
    await page.goto(HOME);
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveTitle('Youssef Elkondakly — Software Engineer');
    await expect(page.getByRole('heading', { level: 1, name: 'Youssef Elkondakly' })).toBeVisible();

    // Scroll through the page so lazily revealed content and fonts load too.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 30));
      }
    });
    await page.waitForLoadState('networkidle');
    expect(problems).toEqual([]);
  });

  test('every local asset reference respects the base path', async ({ page }) => {
    await page.goto(HOME);
    const urls = await page.$$eval('link[href], script[src], img[src]', (nodes) =>
      nodes.map((node) => node.getAttribute('href') ?? node.getAttribute('src') ?? ''),
    );
    const local = urls.filter((url) => url.startsWith('/'));
    expect(local.length).toBeGreaterThan(0);
    for (const url of local) expect(url, `${url} must live under /ymk/`).toMatch(/^\/ymk\//);
  });

  test('has SEO and social-sharing metadata', async ({ page }) => {
    await page.goto(HOME);
    const meta = (selector: string) => page.locator(selector).first().getAttribute('content');
    expect(await meta('meta[name="description"]')).toContain('software engineer');
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe('https://youssefelkondakly.github.io/ymk/');
    expect(await meta('meta[property="og:image"]')).toBe('https://youssefelkondakly.github.io/ymk/og-image.png');
    expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');

    const icon = await page.request.get(`${HOME}favicon.svg`);
    expect(icon.ok()).toBe(true);
    const og = await page.request.get(`${HOME}og-image.png`);
    expect(og.ok()).toBe(true);
    expect(og.headers()['content-type']).toContain('image/png');
  });

  test('renders every primary section with a heading', async ({ page }) => {
    await page.goto(HOME);
    for (const id of SECTIONS) {
      const section = page.locator(`section#${id}`);
      await expect(section, `section #${id}`).toHaveCount(1);
      await expect(section.locator('h2')).toHaveCount(1);
    }
  });

  test('every in-page link points at an element that exists', async ({ page }) => {
    await page.goto(HOME);
    const targets = await page.$$eval('a[href^="#"]', (links) =>
      [...new Set(links.map((link) => link.getAttribute('href')!.slice(1)))],
    );
    expect(targets.length).toBeGreaterThan(10);
    for (const id of targets) {
      await expect(page.locator(`[id="${id}"]`), `#${id}`).toHaveCount(1);
    }
  });

  test('external links are correct and open safely in a new tab', async ({ page }) => {
    await page.goto(HOME);
    const external = page.locator('a[href^="http"]');
    const count = await external.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const link = external.nth(i);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
    await expect(page.locator('a[href="https://www.linkedin.com/in/youssef-elkondakly-386640250/"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://github.com/YoussefElkondakly"]').first()).toBeAttached();
  });

  test('project details expand and collapse', async ({ page }) => {
    await page.goto(HOME);
    const details = page.locator('#project-lenkn-details');
    const summary = details.locator('summary');
    const body = details.getByText('270 of the framework’s first 311');
    await summary.scrollIntoViewIfNeeded();
    await expect(details).not.toHaveAttribute('open');
    await expect(summary).toContainText('Show details');
    await expect(body).toBeHidden();

    await summary.click();
    await expect(details).toHaveAttribute('open');
    await expect(summary).toContainText('Hide details');
    await expect(body).toBeVisible();

    await summary.click();
    await expect(details).not.toHaveAttribute('open');
  });

  test('prints every section in full', async ({ page }) => {
    await page.goto(HOME);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    await page.emulateMedia({ media: 'print' });
    const hidden = await page.$$eval('[data-reveal]', (nodes) =>
      nodes.filter((node) => getComputedStyle(node).opacity !== '1').length,
    );
    expect(hidden).toBe(0);
  });

  test('workflow lane filter toggles', async ({ page }) => {
    await page.goto(HOME);
    const automation = page.getByRole('button', { name: 'Automated' });
    await automation.scrollIntoViewIfNeeded();
    await expect(automation).toHaveAttribute('aria-pressed', 'false');
    await automation.click();
    await expect(automation).toHaveAttribute('aria-pressed', 'true');
    await automation.click();
    await expect(automation).toHaveAttribute('aria-pressed', 'false');
  });

  test('skip link moves keyboard focus to the main content', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Keyboard navigation is verified on desktop');
    await page.goto(HOME);
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator('main#main')).toBeFocused();
  });

  test('desktop navigation scrolls to each section', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Desktop navigation only');
    await page.goto(HOME);
    const nav = page.getByRole('navigation', { name: 'Primary' });
    for (const id of SECTIONS) {
      await nav.locator(`a[href="#${id}"]`).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`section#${id} h2`)).toBeInViewport();
    }
  });

  test('mobile menu opens, navigates, closes and supports Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile navigation only');
    await page.goto(HOME);
    const toggle = page.getByRole('button', { name: 'Open menu' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    const menu = page.getByRole('navigation', { name: 'Mobile' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: 'Projects' }).click();
    await expect(menu).toBeHidden();
    await expect(page.locator('section#projects h2')).toBeInViewport();

    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });

  test('has no horizontal overflow', async ({ page }) => {
    await page.goto(HOME);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('content is fully visible with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(HOME);
    await page.locator('#contact').scrollIntoViewIfNeeded();
    const hidden = await page.$$eval('[data-reveal]', (nodes) =>
      nodes.filter((node) => getComputedStyle(node).opacity !== '1').length,
    );
    expect(hidden).toBe(0);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('pre-rendered HTML contains the real content', async ({ page }) => {
    await page.goto(HOME);
    await expect(page.getByRole('heading', { level: 1, name: 'Youssef Elkondakly' })).toBeVisible();
    for (const name of ['Lenkn', 'AdTradeClub', 'MyTom']) {
      await expect(page.getByRole('heading', { level: 3, name })).toBeVisible();
    }
    await expect(page.locator('#case-e2e-foundation')).toContainText('270 of its first 311');

    // Project details are native <details>, so they open without JavaScript.
    const details = page.locator('#project-adtradeclub-details');
    await details.locator('summary').click();
    await expect(details.getByText('Ran performance tests with k6.')).toBeVisible();
  });
});
