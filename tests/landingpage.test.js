import { test, expect } from '@playwright/test';

test('cek halaman utama Tracer Study', async ({ page }) => {
  // ganti dengan alamat Laravel kamu
  await page.goto('http://127.0.0.1:8000');

  // cek apakah halaman memuat teks tertentu, misalnya "Tracer Study"
  await expect(page).toHaveTitle(/Tracer Study/);
});
