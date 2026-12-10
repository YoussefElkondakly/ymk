import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('has no detectable WCAG 2.1 A/AA violations, including expanded content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ymk/');

  // Expand every project so hidden detail panels are audited too.
  // Each click renames the button to "Hide details", so always take the first remaining one.
  const closed = page.getByRole('button', { name: /show details/i });
  for (let remaining = await closed.count(); remaining > 0; remaining = await closed.count()) {
    await closed.first().click();
  }
  await expect(page.getByRole('button', { name: /hide details/i })).toHaveCount(3);

  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

  const summary = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(' ')),
  }));
  expect(summary).toEqual([]);
});
