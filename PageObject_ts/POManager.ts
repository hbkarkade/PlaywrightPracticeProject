import { type Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';

// const {LoginPage} = require('./LoginPage.js');
// const {DashboardPage} = require('./DashboardPage.js');
// const {OrderReviewPage} = require('./OrderReviewPage.js');
// const {CartPage} = require('./CartPage.js');
// const {OrderHistoryPage} = require('./OrderHistoryPage.js');

export class POManager
{
    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    // ordersHistoryPage: OrdersHistoryPage;
    // ordersReviewPage: OrdersReviewPage;
    // cartPage: CartPage;  
constructor(page: Page)
{
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
    // this.ordersHistoryPage = new OrderHistoryPage(page);
    // this.ordersReviewPage = new OrderReviewPage(page);
    // this.cartPage = new CartPage(page);
}

getLoginPage()
{
    return this.loginPage;
}

getDashboardPage()
{
    return this.dashboardPage;
}

// getCartPage()
// {
//     return this.cartPage;
// }



// getOrdersHistoryPage()
// {
//     return this.ordersHistoryPage;
// }

// getOrdersReviewPage()
// {
//     return this.ordersReviewPage;
// }
};