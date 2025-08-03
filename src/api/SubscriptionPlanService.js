import authService from './AuthService';

class SubscriptionPlanService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_QOMPANY_API_BASE_URL;
    this.getAllPlansPath = process.env.REACT_APP_SUBSCRIPTION_PLANS_GET_ALL_PATH;
    this.createPlanPath = process.env.REACT_APP_SUBSCRIPTION_PLANS_CREATE_PATH;
    this.updatePlanPath = process.env.REACT_APP_SUBSCRIPTION_PLANS_UPDATE_PATH;
    this.deletePlanPath = process.env.REACT_APP_SUBSCRIPTION_PLANS_DELETE_PATH;
    this.getPlanByIdPath = process.env.REACT_APP_SUBSCRIPTION_PLANS_GET_BY_ID_PATH;
  }

  /**
   * Get all subscription plans with pagination
   * @param {Object} options - Query parameters
   * @param {number} options.page - Page number (default: 1)
   * @param {number} options.limit - Number of items per page (default: 10)
   * @returns {Promise<Object>} The subscription plans response
   */
  async getAllSubscriptionPlans({ page = 1, limit = 10 } = {}) {
    const url = new URL(`${this.baseUrl}${this.getAllPlansPath}`);
    
    // Add query parameters
    url.searchParams.append('page', page.toString());
    url.searchParams.append('limit', limit.toString());
    
    console.log('Making API call to:', url.toString());

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        signal: controller.signal
      });
      clearTimeout(timeout);
      
      const data = await response.json();
      console.log('Response data:', data);
      
      // Handle the specific API response structure
      if (data.result) {
        return { 
          ok: data.result.success === true, 
          data: {
            message: data.result.message,
            code: data.result.code,
            subscriptionPlans: data.result.data.subscriptionPlans || [],
            total: data.result.data.total || 0,
            totalPages: data.result.data.totalPages || 0,
            page: data.result.data.page || page,
            limit: data.result.data.limit || limit
          }
        };
      } else {
        return { 
          ok: false, 
          data: {
            message: 'Invalid response format',
            code: 500,
            subscriptionPlans: []
          }
        };
      }
    } catch (error) {
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Fetch error:', error);
      throw error;
    }
  }

  /**
   * Create a new subscription plan
   * @param {Object} payload - The subscription plan payload
   * @param {string} payload.name - The plan name
   * @param {string} payload.description - The plan description
   * @param {number} payload.price - The plan price
   * @param {string} payload.billingCycle - The billing cycle (monthly, yearly, etc.)
   * @param {Array} payload.features - Array of plan features
   * @param {boolean} payload.isActive - Whether the plan is active
   * @returns {Promise<Object>} The creation response
   */
  async createSubscriptionPlan(payload) {
    const url = `${this.baseUrl}${this.createPlanPath}`;
    
    const token = await authService.getValidAccessToken();
    
    console.log('Making API call to:', url);
    console.log('Payload:', payload);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          ...(token ? { 'authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      
      const data = await response.json();
      console.log('Response data:', data);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Fetch error:', error);
      throw error;
    }
  }

  /**
   * Update an existing subscription plan
   * @param {string} planId - The plan ID to update
   * @param {Object} payload - The updated plan data
   * @returns {Promise<Object>} The update response
   */
  async updateSubscriptionPlan(planId, payload) {
    const url = `${this.baseUrl}${this.updatePlanPath}${planId}`;
    const requestPayload = { ...payload };
    
    const token = await authService.getValidAccessToken();
    
    console.log('Making API call to:', url);
    console.log('Payload:', requestPayload);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          ...(token ? { 'authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(requestPayload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      
      const data = await response.json();
      console.log('Response data:', data);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Fetch error:', error);
      throw error;
    }
  }

  /**
   * Delete a subscription plan
   * @param {string} planId - The plan ID to delete
   * @returns {Promise<Object>} The deletion response
   */
  async deleteSubscriptionPlan(planId) {
    const url = `${this.baseUrl}${this.deletePlanPath}${planId}`;
    const token = await authService.getValidAccessToken();
    console.log('Making API call to:', url);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          ...(token ? { 'authorization': `Bearer ${token}` } : {})
        },
        signal: controller.signal
      });
      clearTimeout(timeout);
      
      const data = await response.json();
      console.log('Response data:', data);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Fetch error:', error);
      throw error;
    }
  }

  /**
   * Get a subscription plan by ID
   * @param {string} planId - The plan ID
   * @returns {Promise<Object>} The plan data
   */
  async getSubscriptionPlanById(planId) {
    const url = new URL(`${this.baseUrl}${this.getPlanByIdPath}`);
    url.searchParams.append('planId', planId);
    
    console.log('Making API call to:', url.toString());

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        signal: controller.signal
      });
      clearTimeout(timeout);
      
      const data = await response.json();
      console.log('Response data:', data);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Fetch error:', error);
      throw error;
    }
  }
}

export default SubscriptionPlanService; 