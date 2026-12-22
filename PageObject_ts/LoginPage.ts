import { type Locator, type Page } from '@playwright/test';

export class LoginPage
{
    page: Page;
    userNameAttr: Locator;
    userPasswrodAttr: Locator;
    signInButtonAttr: Locator;

    constructor(page: Page){
        this.page = page;
        this.userNameAttr = page.locator("#userEmail");
        this.userPasswrodAttr = page.locator("#userPassword");
        this.signInButtonAttr = page.locator("#login");
    }

    async navigateToURL(){
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }
    
    async validLogin(useName: string, userPassword: string){
        await this.userNameAttr.fill(useName);
        await this.userPasswrodAttr.pressSequentially(userPassword);
        await this.signInButtonAttr.click();
        await this.page.waitForLoadState('networkidle');
    }  
}

// module.exports = {LoginPage};