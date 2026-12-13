import { test, expect } from '@playwright/test';

const API_BASE_URL = 'https://api.practicesoftwaretesting.com';

/*
 * TS-12 - Filter products by a valid category
 * Request:  GET /products?by_category=<category id>
 * Expected: HTTP 200, a `data` array, and every returned product
 *           has category.id equal to the requested category id.
 * Source:   Release brief (category filtering requirement) and
 *           API docs for GET /products (by_category parameter).
 * Data:     Category is discovered at runtime; no hard-coded id or count.
 */

type Category = { id: string; name?: string };

type Product = {
  id: string;
  name: string;
  category: { id: string; name?: string };
};

type ProductResponse = { data: Product[]; total: number };

test('TS-12 - Filter products by a valid category', async ({ request }) => {
  // 1. Retrieve current categories
  const categoriesResponse = await request.get(`${API_BASE_URL}/categories`);
  expect(categoriesResponse.status()).toBe(200);

  const categories: Category[] = await categoriesResponse.json();
  expect(Array.isArray(categories)).toBe(true);

  const validCategories = categories.filter((category) => category.id);
  expect(validCategories.length).toBeGreaterThan(0);

  // 2. Find a category that currently has products
  let selectedCategory: Category | undefined;
  let filteredProducts: Product[] = [];

  for (const category of validCategories) {
    const response = await request.get(`${API_BASE_URL}/products`, {
      params: { by_category: category.id },
    });
    expect(response.status()).toBe(200);

    const body: ProductResponse = await response.json();
    if (body.data.length > 0) {
      selectedCategory = category;
      filteredProducts = body.data;
      break;
    }
  }

  // 3. Make sure suitable test data was found
  expect(selectedCategory).toBeDefined();
  expect(filteredProducts.length).toBeGreaterThan(0);

  // 4. Every returned product must belong to the selected category
  for (const product of filteredProducts) {
    expect(product.category.id).toBe(selectedCategory!.id);
  }
});
