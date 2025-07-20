class UserService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_QOMPANY_API_BASE_URL;
    this.registerPath = process.env.REACT_APP_QOMPANY_API_REGISTER_PATH;
    this.verifyTokenPath = process.env.REACT_APP_QOMPANY_API_VERIFY_TOKEN_PATH;
    this.resendTokenPath = process.env.REACT_APP_QOMPANY_API_RESEND_TOKEN_PATH;
    this.refreshTokenPath = process.env.REACT_APP_QOMPANY_API_REFRESH_TOKEN_PATH;
    this.loginPath = process.env.REACT_APP_QOMPANY_API_LOGIN_PATH;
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
    
    console.log('Making API call to:', url);
    console.log('Payload:', { ...payload, password: '[HIDDEN]' });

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
      console.log('Response data:', data);
      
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
    
    console.log('Making verification API call to:', url);
    console.log('Payload:', payload);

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
      console.log('Verification response data:', data);
      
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
    
    console.log('Making resend token API call to:', url);
    console.log('Payload:', payload);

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
      console.log('Resend token response data:', data);
      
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
    
    console.log('Making refresh token API call to:', url);
    console.log('Payload:', { ...payload, refreshToken: '[HIDDEN]' });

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
      console.log('Refresh token response data:', data);
      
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
    
    console.log('Making login API call to:', url);
    console.log('Payload:', { ...payload, password: '[HIDDEN]' });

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
      console.log('Login response data:', data);
      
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
}

const userService = new UserService();
export default userService; 