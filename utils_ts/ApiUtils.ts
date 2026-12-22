import type { APIRequestContext } from '@playwright/test';

export interface LoginPayload {
    userEmail: string;
    userPassword: string;
}

export interface OrderPayload {
    orders: Array<{
        country: string;
        productOrderedId: string;
    }>;
}

interface LoginResponse {
    token: string;
}

interface OrderResponse {
    orders: string[];
}

export class ApiUtils {
    constructor(
        private readonly apiContext: APIRequestContext,
        private readonly loginPayload: LoginPayload,
    ) {}

    async getToken(): Promise<string> {
        const loginResponse = await this.apiContext.post(
            'https://rahulshettyacademy.com/api/ecom/auth/login',
            { data: this.loginPayload },
        );

        if (!loginResponse.ok()) {
            throw new Error(
                `Login failed with status ${loginResponse.status()}: ${await loginResponse.text()}`,
            );
        }

        const loginResponseJson = await loginResponse.json() as LoginResponse;
        if (!loginResponseJson.token) {
            throw new Error('Login response did not contain a token.');
        }

        return loginResponseJson.token;
    }

    async createOrder(orderPayload: OrderPayload): Promise<string> {
        const token = await this.getToken();
        const orderResponse = await this.apiContext.post(
            'https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                data: orderPayload,
                headers: {
                    Authorization: token,
                    'Content-Type': 'application/json',
                },
            },
        );

        if (!orderResponse.ok()) {
            throw new Error(
                `Order creation failed with status ${orderResponse.status()}: ${await orderResponse.text()}`,
            );
        }

        const orderResponseJson = await orderResponse.json() as OrderResponse;
        const orderId = orderResponseJson.orders?.[0];
        if (!orderId) {
            throw new Error('Order creation response did not contain an order ID.');
        }

        return orderId;
    }
}