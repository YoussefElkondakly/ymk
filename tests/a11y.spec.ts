import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

test('has no detectable WCAG 2.1 A/AA violations, including expanded content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ymk/');

  // Expand every project so the detail panels are audited too.
  const summaries = page.locator('details > summary');
  await expect(summaries).toHaveCount(3);
  for (const summary of await summaries.all()) await summary.click();
  await expect(page.locator('details[open]')).toHaveCount(3);

  expect(await violations(page)).toEqual([]);
});

test('stays WCAG AA compliant while a workflow lane is highlighted', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ymk/');
  for (const lane of ['Human-led', 'AI-led', 'Automated']) {
    const button = page.getByRole('button', { name: lane });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(await violations(page, '#workflow'), `with ${lane} highlighted`).toEqual([]);
  }
});

async function violations(page: Page, include?: string) {
  let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);
  if (include) builder = builder.include(include);
  const results = await builder.analyze();
  return results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(' ')),
  }));
}
