const {test, expect, request} = require('@playwright/test');
const { getClientAppCredentials } = require('../utils/testCredentials');

const orderPayload = {orders:[{country:"Bahrain",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;

// import test from "@playwright/test";
test.beforeAll(async()=>
{
const { email, password } = getClientAppCredentials();
const loginPayload = { userEmail: email, userPassword: password };
const apiContext = await request.newContext();
const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
    {
        data:loginPayload
    });

        expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        token = loginResponseJson.token;
        let successMessage = loginResponseJson.message;
        console.log(token);
        console.log(successMessage);

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
         {data: orderPayload,
        headers:{
            "Authorization": token,
            "Content-Type": "application/json"
             }
         });

        expect(orderResponse.ok()).toBeTruthy();
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        orderId = await orderResponseJson.orders[0];
        console.log("The Api responded with OrderId : ", orderId);
});


test('end to end automation for client app', async ({page}) =>
    {
        page.addInitScript(value => {
            window.localStorage.setItem('token', value);
        }, token);
        
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    
    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 

