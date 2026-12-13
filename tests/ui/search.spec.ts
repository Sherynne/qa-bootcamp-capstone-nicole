import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

test('TS-06 - Search using a valid exact product name', async ({ page }) => {
  const homePage = new HomePage(page);

  // Step 1: Open the application
  await homePage.open();

  // Step 2: Discover a valid product name dynamically
  const productName = await homePage.getFirstProductName();
  console.log(`Product selected for testing: ${productName}`);

  // Step 3: Search using the exact product name
  await homePage.searchForProduct(productName);

  // Step 4: Wait for the results to filter down to the searched product.
  // expect.poll keeps retrying, so it can't pass on the stale unfiltered list.
  await expect
    .poll(() => homePage.getDisplayedProductNames(), { timeout: 15000 })
    .toEqual([productName]);

  // Step 5: Capture evidence
  await page.screenshot({
    path: 'screenshots/TS-06-search-success.png',
    fullPage: true,
  });
});
