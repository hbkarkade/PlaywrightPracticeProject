// Handling child window======

const { test, expect } = require("@playwright/test");

// const {test, expect} = require('@playwright/test');


test('Visit the webPage and perform basic assertions', async ({browser}) =>
    {
        
        const context = await browser.newContext();
        const page1 = await context.newPage();
        page1.route('**/*.css', route => route.abort());
        await page1.goto("https://rahulshettyacademy.com/loginpagePractise/");
        await page1.pause()
        
        const documentLink = page1.locator(`[href="https://rahulshettyacademy.com/documents-request"]`);
        const userName = page1.locator("#username");
        // await documentLink.click();
        // const page2 = await browserContext1.waitForEvent('Page');         //pending, fulfilles, rejected
        
        const [newPage] = await Promise.all([
        context.waitForEvent('page'),           //pending, fulfilles, rejected
        documentLink.click()
        ])

        await newPage.waitForLoadState();

        const text = await newPage.locator(".red").first().textContent();
        console.log(text);
        const spliteText = text.split("@");
        const domain = spliteText[1].split(" ")[0];  
        console.log(domain);  
        
        await page1.locator("#username").fill(domain);
      
        // Now I need to capture the entred domain text and assert with the actual text
        const typedUserName = await userName.inputValue();

        // Now I can assert with the domain name
        expect(typedUserName).toEqual(domain);
        
    })
