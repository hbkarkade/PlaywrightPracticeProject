import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.getByRole('textbox', { name: 'email@example.com' }).click();
  await page.getByRole('textbox', { name: 'enter your passsword' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'search' }).click();
  await page.getByRole('button', { name: ' HOME' }).click();
  await page.getByRole('button', { name: '   ORDERS' }).click();
  await page.getByRole('button', { name: '   Cart' }).click();
  await page.getByRole('button', { name: ' HOME' }).click();
  await page.getByText('ZARA COAT').click();
  await page.getByText('$').nth(1).click();
  await page.getByRole('button', { name: 'View' }).nth(1).click();
  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByRole('button', { name: '   Cart' }).click();
  await page.getByRole('button', { name: 'Buy Now❯' }).click();
  await page.getByText('Credit Card', { exact: true }).click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('combobox').first().selectOption('11');
  await page.getByRole('combobox').nth(1).selectOption('29');
  await page.getByRole('textbox', { name: 'Select Country' }).click();
  await page.getByRole('textbox', { name: 'Select Country' }).fill('ind');
  await page.getByRole('button', { name: ' India' }).click();
});