import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

/*
 * TS-07 - Search using part of a product name
 * TS-08 - Search is case-insensitive
 * Expected: every returned product name contains the search term
 *           (ignoring case), and the product we took the term from
 *           is among the results.
 * Data:     Product and search term are discovered at runtime.
 */

// Build a partial term from a real product name: the last word,
// or the first half of the name if it is a single word.
function buildPartialTerm(productName: string): string {
  const words = productName.split(/\s+/);
  if (words.length > 1) {
    return words[words.length - 1];
  }
  return productName.slice(0, Math.max(3, Math.floor(productName.length / 2)));
}

test('TS-07 - Search using part of a product name', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  const productName = await homePage.getFirstProductName();
  const term = buildPartialTerm(productName);
  console.log(`Product: ${productName} | Partial term: ${term}`);

  await homePage.searchForProduct(term);

  // Poll until the unfiltered list has been replaced by matching results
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

  expect(await homePage.getDisplayedProductNames()).toContain(productName);

  await page.screenshot({
    path: 'screenshots/TS-07-partial-search.png',
    fullPage: true,
  });
});

test('TS-08 - Search is case-insensitive', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  const productName = await homePage.getFirstProductName();
  const term = buildPartialTerm(productName);
  const upperTerm = term.toUpperCase();
  console.log(`Product: ${productName} | Search term: ${upperTerm}`);

  await homePage.searchForProduct(upperTerm);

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

  expect(await homePage.getDisplayedProductNames()).toContain(productName);

  await page.screenshot({
    path: 'screenshots/TS-08-case-insensitive.png',
    fullPage: true,
  });
});
