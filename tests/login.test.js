import { test, expect } from '@playwright/test';

test('login admin Tracer Study', async ({ page }) => {
  await page.goto('http://127.0.0.1:8000/login');

  await page.fill('input[name="username"]', 'testpw'); // ganti dengan username admin
  await page.fill('input[name="password"]', '12345'); // ganti dengan password admin

  await page.click('button[type="submit"]');

  // cek apakah diarahkan ke dashboard admin
  await expect(page).toHaveURL(/admin\/dashboard/);

  await expect(page.locator('h3')).toHaveText(/Welcome, Admin Tracer Study/);
});
