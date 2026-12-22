const {LoginPage} = require('./LoginPage.js');
const {DashboardPage} = require('./DashboardPage.js');
// const {OrderReviewPage} = require('./OrderReviewPage.js');
// const {CartPage} = require('./CartPage.js');
// const {OrderHistoryPage} = require('./OrderHistoryPage.js');

class POManager
{
constructor(page)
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
}

module.exports = {POManager};