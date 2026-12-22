import { test, expect } from '@playwright/test';
 
test('Handling the shadow DOM elements', async ({ page }) => {

    await page.goto("https://selectorshub.com/xpath-practice-page/");

    // await page.locator("div input#shub43").fill("Playwright")

    const shadowRoot =  page.locator("#userName");
    await shadowRoot.locator("#kils").fill("Automation");
    await expect(shadowRoot.locator("#pwd")).toBeVisible();
    await expect(shadowRoot.locator("#pwd")).toBeHidden();
});