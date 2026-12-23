import { test, expect } from "@playwright/test";
import { POManager } from "../PageObject_ts/POManager";
import { getClientAppCredentials } from "../utils_ts/testCredentials";

//Author: Hemant Karkade

const productName = "ZARA COAT 3";

test('@Web end to end automation for client app', async ({page}) =>
    { 
   const { email, password } = getClientAppCredentials();
   // Creating object for the Login Page
   const poManager = new POManager(page);
   const loginPage = await poManager.getLoginPage();
   await loginPage.navigateToURL();
   await loginPage.validLogin(email, password)
   console.log(await page.locator(".card-body b").first().textContent())
   await page.waitForLoadState('networkidle');
   const dashboardPage = await poManager.getDashboardPage();
   await dashboardPage.searchProductAddCart(productName);
   await dashboardPage.navigateToCart();
   
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   // Below assertion will fail if bool is returning FALSE
   expect(bool).toBeTruthy();
   await page.locator("text=Buy Now").click();
 
   await page.locator("[placeholder*='Country']").pressSequentially("ind");
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
 
   await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   // Click on Place Order Button
   await page.locator(".action__submit").click();

   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   
   let orderId:any;  
   orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 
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

