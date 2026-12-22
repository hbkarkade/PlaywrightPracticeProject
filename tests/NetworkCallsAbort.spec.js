const { test, expect } = require("@playwright/test");

test('Abort network calls', async ({page}) =>
    {
        // page.route('**/*.css', route => route.abort());
        page.route('https://rahulshettyacademy.com/loginpagePractise/', route => route.abort());
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        
        await page.pause();
    })
