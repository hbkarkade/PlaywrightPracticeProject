import { test, expect } from '@playwright/test';
 
test('Screen Shot Demo: ', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.screenshot({path: 'fullPageScreenshot.png'});
    await page.locator("#displayed-text").screenshot({path: 'elementScreenshot.png'});
})

test('Visual Testing Demo: ', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    expect(await page.screenshot()).toMatchSnapshot('MasterAutomationPracticeImage.png');
})
