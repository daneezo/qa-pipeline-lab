import { test, expect } from '@playwright/test';
import { login } from '../utils/login';

test.beforeEach(async ({ page }) => {
  await login(page);
  await expect(page).toHaveURL(/inventory\.html/);
});

test('user can sort products by name from Z to A', async ({ page }) => {
  await page.locator('[data-test="product-sort-container"]').selectOption('za');

  const names = await page.locator('[data-test="inventory-item-name"]').allTextContents();
  const expected = [...names].sort((a, b) => b.localeCompare(a));
  expect(names).toEqual(expected);
});

test('user can sort products by price from low to high', async ({ page }) => {
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  const prices = (await page.locator('[data-test="inventory-item-price"]').allTextContents()).map((price) =>
    parseFloat(price.replace('$', ''))
  );
  const expected = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(expected);
});

test('user can sort products by price from high to low', async ({ page }) => {
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

  const prices = (await page.locator('[data-test="inventory-item-price"]').allTextContents()).map((price) =>
    parseFloat(price.replace('$', ''))
  );
  const expected = [...prices].sort((a, b) => b - a);
  expect(prices).toEqual(expected);
});
