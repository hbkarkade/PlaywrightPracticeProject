const {test, expect} = require('@playwright/test');
const { POManager } = require('../PageObject/POManager.js');
const { getClientAppCredentials } = require('../utils/testCredentials');

         
const productName = "ZARA COAT 3";

test('@API end to end automation for client app', async ({page}) =>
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
      //   const titles = await page.locator(".card-body b").allTextContents();
      //   console.log(titles);
      //   //india

      //   const products = page.locator(".card-body");
      //   const count = await products.count();
      //   console.log(count);
    
      //   for (let i=0; i<count; i++){
      //       if (await products.nth(i).locator("b").textContent() === productName){
      //           await products.nth(i).locator('text =" Add To Cart"').click();
      //           break;
      //       }
      //   }

   // await page.locator("[routerlink*='cart']").click();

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
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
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

