// The web build installs a service worker that precaches everything, so after one online
// visit the app loads and works with the network off.
import { expect, open, test } from './support';

test('works offline after the first visit', async ({ context }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'one viewport is enough');

  const page = await open(context);
  // The worker activates and claims the page once the precache is complete.
  await page.waitForFunction(() => navigator.serviceWorker?.controller !== null, null, {
    timeout: 15_000,
  });

  const manifest = await page.evaluate(async () => {
    const href = document.querySelector<HTMLLinkElement>('link[rel="manifest"]')!.href;
    return (await fetch(href)).json();
  });
  expect(manifest).toMatchObject({ short_name: 'Strung', display: 'standalone' });

  await context.setOffline(true);
  await page.reload();
  await page.locator('html[data-ready="1"]').waitFor({ state: 'attached' });
  // The start racquet's 88 string and hybrid rows (82 until v1.31 added Gosen's six) and its 7
  // gut rows (pages build on first show since v1.10), and the 35 grips.
  await expect(page.locator('tr[data-id]')).toHaveCount(130);
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family);
  });
  expect(fonts.join(',')).toMatch(/DM Sans/);
  expect(fonts.join(',')).toMatch(/Space Mono/);

  // Navigating offline still works: the filters and search run on the cached bundle.
  await page.locator('[data-rpick="card"] [data-rpick-toggle]').click();
  await page.locator('[data-rpick="card"] [data-rpick-value="percept"]').click();
  await expect(page.locator('#percept-content')).toBeVisible();
  await context.setOffline(false);
});
