import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;

    // Search controls
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');

    // Product names displayed in the catalogue
    this.productNames = page.locator('[data-test="product-name"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async getFirstProductName(): Promise<string> {
    await expect(this.productNames.first()).toBeVisible({ timeout: 15000 });

    const productName = (await this.productNames.first().innerText()).trim();

    if (!productName) {
      throw new Error('Could not discover a product name.');
    }

    return productName;
  }

  async searchForProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async getDisplayedProductNames(): Promise<string[]> {
    return (await this.productNames.allInnerTexts())
      .map((name) => name.trim())
      .filter((name) => name.length > 0);
  }
}