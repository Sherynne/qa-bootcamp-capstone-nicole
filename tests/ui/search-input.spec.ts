import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

/*
 * TS-09 - Search for a term with no matching products
 * TS-10 - Searching with an empty box restores the full catalogue
 * TS-31 - Leading and trailing spaces are ignored
 * Source: Product owner answers (confirmed requirements 3, 4 and 9)
 * Data:   Terms are discovered at runtime; no fixed product names.
 *
 * TS-10 is a KNOWN FAILURE (DEF-01, see docs/defects.md): after a search,
 * clicking Search with the (self-emptied) box keeps the previous results.
 * It is marked with test.fail() so the suite stays green. When the site is
 * fixed, this test will start "passing unexpectedly" and fail the run,
 * which is the signal to remove test.fail().
 */

test('TS-09 - Search for a term with no matching products', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();
  await homePage.getFirstProductName(); // wait for the catalogue to load

  await homePage.searchForProduct('zzqxv-no-such-product');

  // No products listed, and a clear message is shown
  await expect
    .poll(() => homePage.getDisplayedProductNames(), { timeout: 15000 })
    .toEqual([]);
  await expect(page.locator('[data-test="no-results"]')).toBeVisible();

  await page.screenshot({
    path: 'screenshots/TS-09-no-results.png',
    fullPage: true,
  });
});

test('TS-10 - Searching with an empty box restores the full catalogue', async ({
  page,
}) => {
  test.fail(true, 'DEF-01: an empty search keeps the previous results');

  const homePage = new HomePage(page);
  await homePage.open();
  const productName = await homePage.getFirstProductName();
  const initialNames = await homePage.getDisplayedProductNames();

  // Filter the list down first
  await homePage.searchForProduct(productName);
  await expect
    .poll(() => homePage.getDisplayedProductNames(), { timeout: 15000 })
    .toEqual([productName]);

  // The site empties the box after a search, so click Search again with an empty term
  await homePage.searchForProduct('');

  try {
    // Expected (product owner): the full catalogue is shown again
    await expect
      .poll(() => homePage.getDisplayedProductNames(), { timeout: 15000 })
      .toEqual(initialNames);
  } finally {
    // Capture the evidence whether the assertion passes or fails
    await page.screenshot({
      path: 'screenshots/DEF-01-empty-search-keeps-results.png',
      fullPage: true,
    });
  }
});

test('TS-10b - The X control restores the full catalogue', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();
  const productName = await homePage.getFirstProductName();
  const initialNames = await homePage.getDisplayedProductNames();

  await homePage.searchForProduct(productName);
  await expect
    .poll(() => homePage.getDisplayedProductNames(), { timeout: 15000 })
    .toEqual([productName]);

  await page.getByRole('button', { name: 'X', exact: true }).click();

  await expect
    .poll(() => homePage.getDisplayedProductNames(), { timeout: 15000 })
    .toEqual(initialNames);

  await page.screenshot({
    path: 'screenshots/DEF-01-x-restores-list.png',
    fullPage: true,
  });
});


test('TS-31 - Leading and trailing spaces are ignored', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();
  const productName = await homePage.getFirstProductName();
  const term = productName.split(/\s+/).pop()!; // last word of a real product

  // Baseline: search without spaces
  await homePage.searchForProduct(term);
  await expect
    .poll(
      async () => {
        const names = await homePage.getDisplayedProductNames();
        return (
          names.length > 0 &&
          names.every((n) => n.toLowerCase().includes(term.toLowerCase()))
        );
      },
      { timeout: 15000 },
    )
    .toBe(true);
  const baseline = (await homePage.getDisplayedProductNames()).sort();

  // Same term with spaces around it
  await homePage.searchForProduct(`  ${term}  `);
  await expect
    .poll(async () => (await homePage.getDisplayedProductNames()).sort(), {
      timeout: 15000,
    })
    .toEqual(baseline);

  await page.screenshot({
    path: 'screenshots/TS-31-spaces.png',
    fullPage: true,
  });
});
