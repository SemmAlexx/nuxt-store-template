const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page, baseURL }) => {
  page.portfolioErrors = [];
  page.foreignRequests = [];
  page.on('pageerror', error => page.portfolioErrors.push(error.message));
  await page.route('**/*', route => {
    const address = route.request().url();
    if (address.startsWith(baseURL + '/') || address.startsWith('data:') || address.startsWith('blob:')) return route.continue();
    page.foreignRequests.push(address);
    return route.abort();
  });
});

test.afterEach(async ({ page }) => {
  expect(page.portfolioErrors).toEqual([]);
  expect(page.foreignRequests).toEqual([]);
});

test('default preview displays one decoded product and a truthful demo label', async ({ page }, info) => {
  await page.goto('/');
  await expect(page.locator('.demo-banner')).toContainText('sample content');
  await expect(page.locator('.product__wrapper > li:visible')).toHaveCount(1);
  await expect(page.locator('.product__wrapper > li:visible p')).toHaveText('F-BLACK');
  expect(await page.locator('.product__wrapper > li:visible img').evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
  await page.getByRole('link', { name: 'sample gallery', exact: true }).click();
  await expect(page).toHaveURL(/#gallery$/);
  await expect(page.getByRole('heading', { name: 'Sample image gallery', exact: true })).toBeInViewport();
  await page.getByRole('link', { name: 'preview', exact: true }).click();
  await expect(page).toHaveURL(/#preview$/);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: info.outputPath('desktop-default.png') });
});

test('all thirteen finish controls update the visible product', async ({ page }, info) => {
  await page.goto('/');
  const finishes = [['Black', 'F-BLACK'], ['Violet', 'F-BLUE'], ['Coffee', 'F-COFFEE'],
    ['Green', 'F-GREEN'], ['Carbon red', 'T-RED'], ['Carbon black', 'T-BLACK'],
    ['Carbon purple', 'T-BLUE'], ['Carbon brown', 'T-BROWN'], ['Carbon coffee', 'T-COFFEE'],
    ['Carbon gray', 'T-GRAY'], ['Carbon pink', 'T-PINK'], ['Carbon silver', 'T-SILVER'], ['Carbon yellow', 'T-YELLOW']];
  for (const [label, product] of finishes) {
    await page.getByRole('radio', { name: label, exact: true }).check();
    await expect(page.locator('.product__wrapper > li:visible p')).toHaveText(product);
    await expect(page.locator('.product__wrapper > li:visible')).toHaveCount(1);
  }
  await page.getByRole('radio', { name: 'Violet', exact: true }).check();
  await expect(page.locator('.product__wrapper > li:visible p')).toHaveText('F-BLUE');
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: info.outputPath('desktop-light.png') });
});

test('native radio keyboard navigation also updates Vuex product state', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Black', exact: true }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio', { name: 'Violet', exact: true })).toBeChecked();
  await expect(page.locator('.product__wrapper > li:visible p')).toHaveText('F-BLUE');
});

test('sample gallery controls move the outer carousel', async ({ page }) => {
  await page.goto('/');
  const current = page.locator('.reviews__slider > .slick-list > .slick-track > .slick-current');
  const before = await current.getAttribute('data-index');
  expect(before).not.toBeNull();
  await page.getByRole('button', { name: 'Next sample slide' }).click();
  await expect(current).not.toHaveAttribute('data-index', before);
  await page.getByRole('button', { name: 'Previous sample slide' }).click();
  await expect(current).toHaveAttribute('data-index', before);
});

for (const width of [320, 390, 768, 1440]) {
  test(`the preview has no horizontal overflow at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('radiogroup', { name: 'Wallet finish' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('radio', { name: 'Carbon red', exact: true }).check();
    await expect(page.locator('.product__wrapper > li:visible p')).toHaveText('T-RED');
    const image = await page.locator('.product__wrapper > li:visible img').boundingBox();
    expect(image.x).toBeGreaterThanOrEqual(0);
    expect(image.x + image.width).toBeLessThanOrEqual(width);
    if (width === 390) {
      await page.evaluate(() => document.fonts.ready);
      await page.locator('.product-wrapper').screenshot({ path: info.outputPath('mobile-picker.png') });
    }
  });
}
