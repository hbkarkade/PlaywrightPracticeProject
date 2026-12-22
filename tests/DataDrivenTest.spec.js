const {test, expect} = require('@playwright/test');
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));
const { getClientAppCredentials } = require('../utils/testCredentials');

let webContext;

// test.beforeAll(async({browser})=>
// {
//       const context = await browser.newContext();
//       const page = await context.newPage();  
//       await page.goto(dataset.url);
//       await page.locator("#userEmail").fill(dataset.email);
//       await page.locator("#userPassword").pressSequentially(dataset.password);
//       await page.locator("#login").click();
//       await page.waitForLoadState('networkidle');
     
//       // inject all these captured storage state, cookies, and other info. into the browser so that we can use it in the next test case
//       webContext = await browser.newContext({storageState: 'state.json'});

// });

test('Test case 1', async () =>
    {
        const page = await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        
        console.log(await page.locator(".card-body b").first().textContent())
        await page.waitForLoadState('networkidle');
        const titles = await page.locator(".card-body b").allTextContents();
        console.log(titles);
        //india
 
});
for(const data of dataset){
test(`Client app test for data driven parameterization ${data.productName}`, async ({browser}) =>
    {
      const { email, password } = getClientAppCredentials(data.credentialSet);
      const context = await browser.newContext();
      const page = await context.newPage();  
      await page.goto(data.url);
      await page.locator("#userEmail").fill(email);
      await page.locator("#userPassword").pressSequentially(password);
      await page.locator("#login").click();
      await page.waitForLoadState('networkidle');

        console.log(await page.locator(".card-body b").first().textContent())
        
        await page.waitForLoadState('networkidle');
        const titles = await page.locator(".card-body b").allTextContents();
        console.log(titles);
        //india

        const products = page.locator(".card-body");
        const count = await products.count();
        console.log(count);
    
        for (let i=0; i<count; i++){
            if (await products.nth(i).locator("b").textContent() === data.productName){
                await products.nth(i).locator('text =" Add To Cart"').click();
                break;
            }
        }

   await page.locator("[routerlink*='cart']").click();
   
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
 
   // await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   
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
}
