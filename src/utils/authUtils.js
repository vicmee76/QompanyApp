import authService from '../api/AuthService';

/**
 * Check if user is authenticated and redirect if not
 * @param {Function} navigate - React Router's navigate function
 * @param {string} redirectTo - URL to redirect to if not authenticated
 * @param {boolean} showPopup - Whether to show popup message
 * @returns {boolean} - True if authenticated, false otherwise
 */
export const checkAuthAndRedirect = (navigate, redirectTo = '/login', showPopup = true) => {
  const isAuthenticated = authService.isAuthenticated();
  
  if (!isAuthenticated) {
    if (showPopup) {
      showAuthPopup(navigate, redirectTo);
    } else {
      navigate(redirectTo);
    }
  }
  
  return isAuthenticated;
};

/**
 * Show authentication popup and redirect
 * @param {Function} navigate - React Router's navigate function
 * @param {string} redirectTo - URL to redirect to
 */
export const showAuthPopup = (navigate, redirectTo = '/login') => {
  const message = 'Your session has expired. Please sign in again to continue.';
  
  // Create and show a custom popup
  const popup = document.createElement('div');
  popup.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    max-width: 400px;
    text-align: center;
    border: 1px solid #e5e7eb;
  `;
  
  popup.innerHTML = `
    <div style="margin-bottom: 16px;">
      <div style="font-size: 18px; font-weight: 600; color: #111827; margin-bottom: 8px;">
        Session Expired
      </div>
      <div style="font-size: 14px; color: #6b7280; line-height: 1.5;">
        ${message}
      </div>
    </div>
    <button 
      onclick="this.parentElement.remove(); window.navigateTo('${redirectTo}');"
      style="
        background: rgb(8, 129, 255);
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 6px;
        font-weight: 500;
        cursor: pointer;
        font-size: 14px;
      "
    >
      Sign In
    </button>
  `;
  
  document.body.appendChild(popup);
  
  // Store navigate function globally for popup access
  window.navigateTo = (path) => navigate(path);
  
  // Auto-redirect after 3 seconds if user doesn't click
  setTimeout(() => {
    if (document.body.contains(popup)) {
      popup.remove();
      navigate(redirectTo);
    }
  }, 3000);
};

/**
 * Check if user is authenticated without redirecting
 * @returns {boolean} - True if authenticated, false otherwise
 */
export const isUserAuthenticated = () => {
  return authService.isAuthenticated();
};

/**
 * Get current user data
 * @returns {Object|null} - User data or null if not authenticated
 */
export const getCurrentUser = () => {
  return authService.getUser();
};

/**
 * Logout user and redirect
 * @param {Function} navigate - React Router's navigate function
 * @param {string} redirectTo - URL to redirect to after logout
 */
export const logoutAndRedirect = (navigate, redirectTo = '/login') => {
  authService.logout();
  navigate(redirectTo);
};
