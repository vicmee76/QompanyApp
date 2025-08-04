import authService from './AuthService';

class PaymentService {
    constructor() {
        this.baseURL = process.env.REACT_APP_QOMPANY_API_BASE_URL;
        this.createFreePaymentURL = process.env.REACT_APP_QOMPANY_API_CREATE_FREE_PAYMENT_URL;
    }

    // Get authorization headers
    async getAuthHeaders() {
        const token = await authService.getValidAccessToken();
        return {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            ...(token ? { 'authorization': `Bearer ${token}` } : {})
        };
    }



    // Create a free payment
    async createFreePayment(userId, subscriptionPlanId) {
        try {
            var url = `${this.baseURL}${this.createFreePaymentURL}`;
            console.log(url);
            const response = await fetch(url, {
                method: 'POST',
                headers: await this.getAuthHeaders(),
                body: JSON.stringify({
                    userId: userId,
                    amountPaid: 0,
                    subscriptionPlanId: subscriptionPlanId
                })
            });

            const data = await response.json();

            console.log(data);
            
            if (data.result) {
                return {
                    ok: data.result.success === true,
                    data: {
                        message: data.result.message,
                        code: data.result.code,
                        data: data.result.data
                    }
                };
            } else {
                return {
                    ok: false,
                    data: {
                        message: 'Invalid response format',
                        code: 500,
                        data: null
                    }
                };
            }
        } catch (error) {
            console.error('Error creating free payment:', error);
            return {
                ok: false,
                status: 500,
                data: null,
                message: 'Network error occurred while creating free payment'
            };
        }
    }

}

export default PaymentService; 