// test is one of the module from playwright/test
const {test} = require('@playwright/test');


test('First UI basic test', async ({browser}) =>
    {
        const context1 = await browser.newContext();
        const page1 = await context1.newPage();
        await page1.goto("https://netbanking.hdfcbank.com/netbanking/")

        const context2 = await browser.newContext();
        const page2 = await context2.newPage();
        await page2.goto("https://bankofindia.bank.in/")

});

test('Page Playwright Test', async ({page}) =>
    {
        // const context1 = await browser.newContext();
        // const page1 = await context1.newPage();
       
        await page.goto("https://netbanking.hdfcbank.com/netbanking/");

        // const context2 = await browser.newContext();
        // const page2 = await context2.newPage();
        // await page2.goto("https://bankofindia.bank.in/")

});

// Brower ====> It will create a new brower like incognito 
// Browser context ==== > Create multiple context without carring the cache/cookies/ of the browser
// Page ====> Page is default fixture in playwright this is a instance created by ref. browser context