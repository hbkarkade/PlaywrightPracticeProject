// API Helper for Web Automation
class ApiUtils {

constructor(apiContext, loginPayload){
    this.apiContext = apiContext;
    this.loginPayload = loginPayload;
}

async getToken(){
    const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
        {
            data:this.loginPayload
        });
            const loginResponseJson = await loginResponse.json();
            let token = loginResponseJson.token;
            console.log(token);
            return token; 
}

    async createOrder(orderPayload){
           let token = await this.getToken();
    const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
             {data: orderPayload,
            headers:{
                "Authorization": token,
                "Content-Type": "application/json"
                 }
             });
            const orderResponseJson = await orderResponse.json();
            console.log(orderResponseJson);
            const orderId = await orderResponseJson.orders[0];
            console.log("The Api responded with OrderId : ", orderId);
            return orderId;
}
}

module.exports = {ApiUtils};