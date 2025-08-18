import authService from './AuthService';

class UserService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_QOMPANY_API_BASE_URL;
    this.registerPath = process.env.REACT_APP_QOMPANY_API_REGISTER_PATH;
    this.verifyTokenPath = process.env.REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH;
    this.resendTokenPath = process.env.REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH;
    this.refreshTokenPath = process.env.REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH;
    this.loginPath = process.env.REACT_APP_QOMPANY_API_LOGIN_PATH;
    this.getAllUsersPath = process.env.REACT_APP_QOMPANY_API_GET_ALL_USERS_PATH;
    this.activateUserPath = process.env.REACT_APP_QOMPANY_API_ACTIVATE_USER_PATH;
    this.deactivateUserPath = process.env.REACT_APP_QOMPANY_API_DEACTIVATE_USER_PATH;
  }

  /*
  * Register user
  * @param {Object} payload - The registration payload
  * @param {string} payload.firstName - The user's first name
  * @param {string} payload.lastName - The user's last name
  * @param {string} payload.email - The user's email
  * @param {string} payload.password - The user's password
  * @param {string} payload.role - The user's role
  * @returns {Promise<Object>} The registration response
  */
  async registerUser({ firstName, lastName, email, password, role = 'user' }) {
    const url = `${this.baseUrl}${this.registerPath}`;
    const payload = { firstName, lastName, email, password, role };
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      
      const data = await response.json();
      
      // Handle different API response structures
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






  /*
  * Verify token
  * @param {string} userId - The user's ID
  * @param {string} token - The verification token
  * @returns {Promise<Object>} The verification response
  */
  async verifyToken(userId, token) {
    const url = `${this.baseUrl}${this.verifyTokenPath}`;
    const payload = { userId, token };
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Verification fetch error:', error);
      throw error;
    }
  }






  /*
  * Resend token
  * @param {string} userId - The user's ID
  * @returns {Promise<Object>} The resend token response
  */
  async resendToken(userId) {
    const url = `${this.baseUrl}${this.resendTokenPath}`;
    const payload = { userId };
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Resend token fetch error:', error);
      throw error;
    }
  }

  /*
  * Refresh token
  * @param {string} userId - The user's ID
  * @param {string} refreshToken - The refresh token
  * @returns {Promise<Object>} The refresh token response
  */
  async refreshToken(userId, refreshToken) {
    const url = `${this.baseUrl}${this.refreshTokenPath}`;
    const payload = { userId, refreshToken };
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Refresh token fetch error:', error);
      throw error;
    }
  }




  /*
  * Login user
  * @param {Object} payload - The login payload
  * @param {string} payload.email - The user's email
  * @param {string} payload.password - The user's password
  * @returns {Promise<Object>} The login response
  */
  async loginUser({ email, password }) {
    const url = `${this.baseUrl}${this.loginPath}`;
    const payload = { email, password };
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      
      const data = await response.json();
      // console.log('Login response data:', data);
      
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
      console.error('Login fetch error:', error);
      throw error;
    }
  }

  /*
  * Get all users with pagination and filters
  * @param {Object} params - The query parameters
  * @param {string} params.firstName - Filter by first name
  * @param {string} params.lastName - Filter by last name
  * @param {string} params.email - Filter by email
  * @param {number} params.page - Page number (default: 1)
  * @param {number} params.limit - Number of items per page (default: 10)
  * @returns {Promise<Object>} The users response
  */
  async getAllUsers({ firstName, lastName, email, page = 1, limit = 10 } = {}) {
    const url = `${this.baseUrl}${this.getAllUsersPath}`;
    
    // Build query parameters
    const params = new URLSearchParams();
    if (firstName) params.append('firstName', firstName);
    if (lastName) params.append('lastName', lastName);
    if (email) params.append('email', email);
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    
    const fullUrl = `${url}?${params.toString()}`;
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    
    // Get auth token using AuthService
    let token;
    try {
      token = await authService.getValidAccessToken();
    } catch (error) {
      console.error('Error getting valid access token:', error);
      throw new Error('Authentication required. Please log in again.');
    }
    
    try {
      const response = await fetch(fullUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        signal: controller.signal
      });
      clearTimeout(timeout);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Get all users fetch error:', error);
      throw error;
    }
  }

  /*
  * Activate user
  * @param {string} userId - The user's ID
  * @returns {Promise<Object>} The activation response
  */
  async activateUser(userId) {
    const url = `${this.baseUrl}${this.activateUserPath}/${userId}`;
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    
    // Get auth token using AuthService
    let token;
    try {
      token = await authService.getValidAccessToken();
    } catch (error) {
      console.error('Error getting valid access token:', error);
      throw new Error('Authentication required. Please log in again.');
    }
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        signal: controller.signal
      });
      clearTimeout(timeout);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Activate user fetch error:', error);
      throw error;
    }
  }

  /*
  * Deactivate user
  * @param {string} userId - The user's ID
  * @returns {Promise<Object>} The deactivation response
  */
  async deactivateUser(userId) {
    const url = `${this.baseUrl}${this.deactivateUserPath}/${userId}`;
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    
    // Get auth token using AuthService
    let token;
    try {
      token = await authService.getValidAccessToken();
    } catch (error) {
      console.error('Error getting valid access token:', error);
      throw new Error('Authentication required. Please log in again.');
    }
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        signal: controller.signal
      });
      clearTimeout(timeout);
      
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
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      console.error('Deactivate user fetch error:', error);
      throw error;
    }
  }


}

const userService = new UserService();
export default userService; 