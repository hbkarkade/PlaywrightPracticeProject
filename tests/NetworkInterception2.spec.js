const { test,expect } = require('@playwright/test');
const { getClientAppCredentials } = require('../utils/testCredentials');
 
test('API Security test request url intercept', async ({ page }) => {

  // route the request URL for click action on view button and redirect to another URL with different orderId
  page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", 
    route => {
    route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6afc6e9092a4341c4c1f2c95"})
  // route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6afc6cd492a4341c4c1f28d4"})
  }
  );

  //login and reach orders page
  const { email, password } = getClientAppCredentials();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").pressSequentially(password);
  await page.locator("#login").click();

  await page.locator("button[routerlink*='myorders']").click();

  
  await page.locator("button:has-text('View')").first().click();


  const validationMessage = await page.locator(".blink_me").first().textContent();
  
  expect(validationMessage).toEqual("You are not authorize to view this order");
   
})