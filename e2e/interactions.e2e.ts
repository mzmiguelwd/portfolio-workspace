import { expect, test } from '@playwright/test';

// The browser sometimes scrolled to the # after the position was restored.
for (const address of ['/', '/#server']) {
  test(`changing the language on ${address} keeps the position`, async ({
    page,
  }) => {
    const section = page.locator('#skills');
    const getTop = () =>
      section.evaluate((element) => element.getBoundingClientRect().top);

    await page.goto(address);
    // Leave the section just below the header, where the reader would start.
    await section.evaluate((element) => {
      scrollTo(0, element.getBoundingClientRect().top + scrollY - 70);
    });

    const top = await getTop();

    // Press the link from the page: Playwright's click can scroll before it.
    await page
      .getByRole('link', { name: 'ES, Español' })
      .evaluate((link) => (link as HTMLElement).click());
    await page.waitForURL(`/es${address}`);

    expect(Math.abs((await getTop()) - top)).toBeLessThan(5);

    if (address.includes('#')) {
      await expect(page.locator('#server')).toBeVisible();
    }
  });
}

test('the chosen theme stays after reloading', async ({ page }) => {
  const root = page.locator('html');

  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch theme' }).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');

  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'dark');
});

test('each tab shows only its project', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('navigation', { name: 'Projects' })
    .getByRole('link', { name: 'Space UV' })
    .click();

  await expect(page.locator('#space-uv')).toBeVisible();
  await expect(page.locator('#naticake')).toBeHidden();
});

test('the small version of the site changes its language and theme', async ({
  page,
}) => {
  const preview = page.locator('#site .window');

  await page.goto('/#site');
  await expect(preview).toContainText('I build software');

  await page.locator('#site').getByLabel('Español').check();
  await expect(preview.getByText('Construyo software')).toBeVisible();
  await expect(preview.getByText('I build software')).toBeHidden();

  await page.locator('#site').getByLabel('Dark').check();
  await expect(preview).toHaveCSS('color-scheme', 'dark');
});

test('choosing a skill shows where I used it', async ({ page }) => {
  const proof = page.locator('#skills p[data-skill="testing"]').first();

  await page.goto('/');
  await expect(proof).toBeHidden();

  await page.getByRole('radio', { name: 'Testing' }).check({ force: true });
  await expect(proof).toBeVisible();
});

test('the menu opens on mobile and closes after choosing', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Wide screens always show the links.');

  const link = page.locator('#site-menu').getByRole('link', { name: 'Skills' });

  await page.goto('/');
  await expect(link).toBeHidden();

  await page.getByRole('button', { name: 'Menu' }).click();
  await link.click();
  await expect(link).toBeHidden();
  await expect(page).toHaveURL('/#skills');
});

// The build once joined these properties and the browser ignored them.
test('the process drawing moves with the scroll', async ({ page }) => {
  await page.goto('/');

  const timelines = await page
    .locator('#process .ball')
    .evaluateAll((balls) =>
      balls.map((ball) =>
        getComputedStyle(ball).getPropertyValue('animation-timeline'),
      ),
    );

  expect(timelines.length).toBeGreaterThan(0);
  expect(new Set(timelines)).toEqual(new Set(['--scene']));
});
