import { test as baseTest, type Page } from '@playwright/test';
import { ApiUtils, type LoginPayload, type OrderPayload } from './ApiUtils';
import { getClientAppCredentials } from './testCredentials';

const orderPayload: OrderPayload = {
    orders: [
        {
            country: 'Bahrain',
            productOrderedId: '6960eac0c941646b7a8b3e68',
        },
    ],
};

interface TestDataForTesting {
    productName1: string;
    productName2: string;
    productName3: string;
}

export const customTest = baseTest.extend<{
    authenticationPage: Page;
    createOrder: string;
    testDataForTesting: TestDataForTesting;
}>({
    authenticationPage: async ({ browser }, use) => {
        const credentials = getClientAppCredentials();
        const loginPayload: LoginPayload = {
            userEmail: credentials.email,
            userPassword: credentials.password,
        };
        const context = await browser.newContext();
        try {
            const page = await context.newPage();
            await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
            await page.locator('#userEmail').fill(loginPayload.userEmail);
            await page.locator('#userPassword').pressSequentially(loginPayload.userPassword);
            await page.locator('#login').click();
            await page.waitForLoadState('networkidle');
            await use(page);
        } finally {
            await context.close();
        }
    },

    createOrder: async ({ request }, use) => {
        const credentials = getClientAppCredentials();
        const loginPayload: LoginPayload = {
            userEmail: credentials.email,
            userPassword: credentials.password,
        };
        const apiUtils = new ApiUtils(request, loginPayload);
        const orderId = await apiUtils.createOrder(orderPayload);
        await use(orderId);
    },

    testDataForTesting: {
        productName1: 'ZARA COAT 3',
        productName2: 'ADIDAS ORIGNAL',
        productName3: 'NIKE FREE RN',
    },
});