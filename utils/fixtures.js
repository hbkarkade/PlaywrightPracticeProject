const base = require('@playwright/test');
const {request} = require('@playwright/test');
const {ApiUtils}= require('./ApiUtils.js');
const { getClientAppCredentials } = require('./testCredentials');

const orderPayload = {orders:[{country:"Bahrain",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

export const customTest = base.test.extend({
    authenticationPage: async ({browser}, use) =>{
        const { email, password } = getClientAppCredentials();
        const loginPayload = { userEmail: email, userPassword: password };
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.locator("#userEmail").fill(email);
        await page.locator("#userPassword").pressSequentially(password);
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle');
        await use(page);
        //tear down code
        await context.close();
    },

    createOrder: async ({}, use) => {
    const { email, password } = getClientAppCredentials();
    const loginPayload = { userEmail: email, userPassword: password };
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayload);
    const response = await apiUtils.createOrder(orderPayload);
    await use(response);
    // tear down code
    await apiContext.dispose();
    },

    testDataForTesting: {
            productName1: "ZARA COAT 3",
            productName2: "ADIDAS ORIGNAL",
            productName3: "NIKE FREE RN"
    },

})

         
        