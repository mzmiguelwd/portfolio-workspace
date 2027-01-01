import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['', 'es/'].flatMap((language) => [
  `/${language}`,
  ...['naticake', 'server', 'underwater', 'space-uv', 'site'].map(
    (project) => `/${language}projects/${project}/`,
  ),
]);

for (const path of [...pages, '/404.html']) {
  test(`${path} loads and is accessible in both themes`, async ({ page }) => {
    const errors: string[] = [];

    page.on('pageerror', (error) => errors.push(error.message));
    page.on('requestfailed', (request) => errors.push(request.url()));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });

    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

      const { violations } = await new AxeBuilder({ page }).analyze();

      expect(violations.map(({ id, nodes }) => [id, nodes[0].html])).toEqual(
        [],
      );
    }

    expect(errors).toEqual([]);
  });

  test(`${path} has no broken links`, async ({ page }) => {
    await page.goto(path);

    const links = await page
      .locator('a')
      .evaluateAll((all) =>
        all.map((link) => (link as HTMLAnchorElement).href),
      );
    const { origin } = new URL(page.url());
    const ownLinks = new Set(links.filter((link) => link.startsWith(origin)));

    for (const link of ownLinks) {
      const response = await page.request.get(link);
      const id = new URL(link).hash.slice(1);

      expect(response.status(), link).toBe(200);
      if (id) expect(await response.text(), link).toContain(`id="${id}"`);
    }
  });

  test(`${path} fits a small screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);

    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );

    expect(extra).toBe(0);
  });
}
