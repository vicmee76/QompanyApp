import userService from './UserService';

class AuthService {
  constructor() {
    this.accessTokenKey = 'qompany_access_token';
    this.refreshTokenKey = 'qompany_refresh_token';
    this.userKey = 'qompany_user_data';
  }

  // Store authentication data
  setAuthData(authData) {
    const { token, refreshToken, ...userData } = authData;
    
    localStorage.setItem(this.accessTokenKey, token);
    localStorage.setItem(this.refreshTokenKey, refreshToken);
    localStorage.setItem(this.userKey, JSON.stringify(userData));
    
    console.log('AuthService: Authentication data stored');
    
    // Dispatch custom event to notify components of auth state change
    window.dispatchEvent(new Event('authStateChanged'));
  }

  // Get access token
  getAccessToken() {
    return localStorage.getItem(this.accessTokenKey);
  }

  // Get refresh token
  getRefreshToken() {
    return localStorage.getItem(this.refreshTokenKey);
  }

  // Get user data
  getUser() {
    const userData = localStorage.getItem(this.userKey);
    return userData ? JSON.parse(userData) : null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    const token = this.getAccessToken();
    if (!token) return false;
    
    // Check if token is expired
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp > currentTime;
    } catch (error) {
      console.error('AuthService: Error parsing token:', error);
      return false;
    }
  }

  // Refresh access token
  async refreshAccessToken() {
    const refreshToken = this.getRefreshToken();
    const user = this.getUser();
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    if (!user?.userId) {
      throw new Error('No user ID available');
    }

    try {
      const { ok, data } = await userService.refreshToken(user.userId, refreshToken);
      
      if (ok) {
        const { token, refreshToken: newRefreshToken } = data.data;
        localStorage.setItem(this.accessTokenKey, token);
        localStorage.setItem(this.refreshTokenKey, newRefreshToken);
        return token;
      } else {
        throw new Error(data.message || 'Failed to refresh token');
      }
    } catch (error) {
      console.error('AuthService: Error refreshing token:', error);
      this.logout();
      throw error;
    }
  }

  // Get authenticated headers for API calls
  async getAuthHeaders() {
    if (!this.isAuthenticated()) {
      throw new Error('User not authenticated');
    }

    const token = this.getAccessToken();
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  }

  // Logout user
  logout() {
    localStorage.removeItem(this.accessTokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    localStorage.removeItem(this.userKey);
    console.log('AuthService: User logged out');
    
    // Dispatch custom event to notify components of auth state change
    window.dispatchEvent(new Event('authStateChanged'));
  }

  // Get user display name
  getUserDisplayName() {
    const user = this.getUser();
    return user?.fullname || user?.email || 'User';
  }

  // Get user email
  getUserEmail() {
    const user = this.getUser();
    return user?.email || '';
  }

  // Get user role
  getUserRole() {
    const user = this.getUser();
    return user?.role || 'user';
  }

  // Get a valid access token (refresh if expired)
  async getValidAccessToken() {
    if (this.isAuthenticated()) {
      return this.getAccessToken();
    }
    // If not authenticated but refresh token exists, try to refresh
    const refreshToken = this.getRefreshToken();
    if (refreshToken) {
      try {
        const newToken = await this.refreshAccessToken();
        return newToken;
      } catch (error) {
        this.logout();
        throw new Error('Session expired. Please log in again.');
      }
    } else {
      this.logout();
      throw new Error('Session expired. Please log in again.');
    }
  }
}

const authService = new AuthService();
export default authService; 