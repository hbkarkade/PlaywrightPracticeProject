const {customTest} = require('../utils/fixtures.js');
const {expect} = require('@playwright/test');


customTest('Fixture Demo Test', async ({authenticationPage, createOrder, testDataForTesting}) =>
    {
        await authenticationPage.goto("https://rahulshettyacademy.com/client/#/auth/login"); 
        await authenticationPage.locator("button[routerlink*='myorders']").click();
        await authenticationPage.waitForLoadState('networkidle');

        console.log("The OrderId is : ", createOrder);
        await expect(authenticationPage.getByText(createOrder)).toBeVisible();
        
        console.log(testDataForTesting.productName1);
        console.log(testDataForTesting.productName2);
        console.log(testDataForTesting.productName3);
});