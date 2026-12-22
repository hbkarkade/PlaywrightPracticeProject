const {test, expect, request} = require('@playwright/test');
const {ApiUtils}= require('../utils/ApiUtils');
const { getClientAppCredentials } = require('../utils/testCredentials');

const orderPayload = {orders:[{country:"Bahrain",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
const fakePayLoadOrders = { data: [], message: "No Orders" };
let token;
let orderId;

test.beforeAll(async()=>
{
const { email, password } = getClientAppCredentials();
const loginPayload = { userEmail: email, userPassword: password };
const apiContext = await request.newContext();
const apiUtils = new ApiUtils(apiContext, loginPayload);
token = await apiUtils.getToken();
orderId = await apiUtils.createOrder(orderPayload);
});

test('API Response Interception test', async ({page}) =>
    {
        page.addInitScript(value => {
            window.localStorage.setItem('token', value);
        }, token);
        
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
     async route => {
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(fakePayLoadOrders);
      route.fulfill(
        {
          response,
          body, 
        });
      // Intercepting response - Api response -> { playwright fakeresponse} -> browser -> render data on UI
    });

  await page.locator("button[routerlink*='myorders']").click();

  await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
await page.pause();
  console.log("FINAL RESULTS : ", await page.locator(".mt-4").textContent());
});