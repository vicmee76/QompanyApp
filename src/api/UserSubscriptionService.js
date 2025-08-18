import authService from './AuthService';

class UserSubscriptionService {
    constructor() {
        this.baseURL = process.env.REACT_APP_QOMPANY_API_BASE_URL;
        this.createUserSubscriptionURL = process.env.REACT_APP_QOMPANY_API_CREATE_USER_SUBSCRIPTION_URL;
        this.getActiveUserSubscriptionURL = process.env.REACT_APP_QOMPANY_API_GET_ACTIVE_USER_SUBSCRIPTION_URL;
        this.getSubscriptionByUserIdURL = process.env.REACT_APP_QOMPANY_API_GET_SUBSCRIPTION_BY_USER_ID_URL;
        this.cancelUserSubscriptionURL = process.env.REACT_APP_QOMPANY_API_CANCEL_USER_SUBSCRIPTION_URL;
        this.getAllUserSubscriptionsURL = process.env.REACT_APP_QOMPANY_API_GET_ALL_USER_SUBSCRIPTIONS_URL;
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

    // Create a user subscription
    async createUserSubscription(userId, subscriptionPlanId, amountPaid, subscriptionType, paymentId) {
        try {
            const response = await fetch(`${this.baseURL}${this.createUserSubscriptionURL}`, {
                method: 'POST',
                headers: await this.getAuthHeaders(),
                body: JSON.stringify({
                    userId: userId,
                    subscriptionPlanId: subscriptionPlanId,
                    amountPaid: amountPaid,
                    subscriptionType: subscriptionType,
                    paymentId: paymentId
                })
            });

            const data = await response.json();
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
            return {
                ok: false,
                status: 500,
                data: null,
                message: 'Network error occurred while creating user subscription'
            };
        }
    }

    // Get active user subscription
    async getActiveUserSubscription(userId) {
        try {
            const response = await fetch(`${this.baseURL}${this.getActiveUserSubscriptionURL}/${userId}`, {
                method: 'GET',
                headers: await this.getAuthHeaders()
            });

            const data = await response.json();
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
            return {
                ok: false,
                status: 500,
                data: null,
                message: 'Network error occurred while getting active user subscription'
            };
        }
    }

    // Get user subscription history
    async getSubscriptionByUserId(userId) {
        try {
            const response = await fetch(`${this.baseURL}${this.getSubscriptionByUserIdURL}/${userId}`, {
                method: 'GET',
                headers: await this.getAuthHeaders()
            });

            const data = await response.json();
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
            return {
                ok: false,
                status: 500,
                data: null,
                message: 'Network error occurred while getting user subscription history'
            };
        }
    }

    // Cancel user subscription
    async cancelUserSubscription(userId) {
        try {
            const response = await fetch(`${this.baseURL}${this.cancelUserSubscriptionURL}/${userId}`, {
                method: 'PUT',
                headers: await this.getAuthHeaders()
            });

            const data = await response.json();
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
            return {
                ok: false,
                status: 500,
                data: null,
                message: 'Network error occurred while cancelling user subscription'
            };
        }
    }

    // Get all user subscriptions with pagination and filtering
    async getAllUserSubscriptions(params = {}) {
        try {
            const {
                page = 1,
                limit = 10,
                subscriptionStatus,
                search,
                plan,
                startDate,
                endDate
            } = params;

            // Build query parameters
            const queryParams = new URLSearchParams();
            queryParams.append('page', page);
            queryParams.append('limit', limit);
            
            if (subscriptionStatus) {
                queryParams.append('subscriptionStatus', subscriptionStatus);
            }
            
            // Add filter parameters
            if (search) {
                queryParams.append('search', search);
            }
            
            if (plan) {
                queryParams.append('plan', plan);
            }
            
            if (startDate) {
                queryParams.append('startDate', startDate);
            }
            
            if (endDate) {
                queryParams.append('endDate', endDate);
            }

            const response = await fetch(`${this.baseURL}${this.getAllUserSubscriptionsURL}?${queryParams.toString()}`, {
                method: 'GET',
                headers: await this.getAuthHeaders()
            });

            const data = await response.json();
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
            return {
                ok: false,
                status: 500,
                data: null,
                message: 'Network error occurred while getting all user subscriptions'
            };
        }
    }


}

export default UserSubscriptionService; 