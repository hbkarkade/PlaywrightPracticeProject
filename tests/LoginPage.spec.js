//https://rahulshettyacademy.com/loginpagePractise/
// Title of this URL need to assert
// Provide wrong cred. and validate the error message.


const {test, expect} = require('@playwright/test');


test('Visit the webPage and perform basic assertions', async ({page}) =>
    {
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const title = await page.title();
        const userName = page.locator("#username");
        const userPassward = page.locator("[name='password']");
        const signInBtn = page.locator("#signInBtn");
        const errorMsg = "Incorrect username/password";
        const dropDown = page.locator("select.form-control");
        const confirmationBtn = page.locator('#okayBtn');
        const terms = page.locator("#terms");
       
        await expect (page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
        expect (title).toContain("Practise");

/*
        await userName.fill('rahulacademy');
        await userPassward.type('Learning@8mK2')
        await signInBtn.click();
        await expect(page.locator("[style*='block']")).toContainText(errorMsg);
*/

        await userName.fill('rahulshettyacademy');
        await userPassward.fill('Learning@830$3mK2')

        // Handling the dropdown
        await dropDown.selectOption('consult');

        // Handling radio buttons
        await page.locator(".radiotextsty").nth(1).click();
        await confirmationBtn.click();
        // Assertion for selcted radio btn
        await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();

        // Handling and asserting the checkBox
        await terms.click();
        await expect(terms).toBeChecked();
        // console.log(await terms.isChecked());
        await page.pause();
        await terms.uncheck();
        await expect(terms).not.toBeChecked()
        expect(await terms.isChecked()).toBeFalsy();
 
});

