import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../api/AuthService';

/**
 * Custom hook for handling authentication redirects
 * @param {string} redirectTo - URL to redirect to if not authenticated
 * @param {boolean} showPopup - Whether to show popup message
 * @returns {boolean} - True if authenticated, false otherwise
 */
export const useAuthRedirect = (redirectTo = '/login', showPopup = true) => {
  const navigate = useNavigate();
  
  useEffect(() => {
    const isAuthenticated = authService.isAuthenticated();
    
    if (!isAuthenticated) {
      if (showPopup) {
        showAuthPopup(navigate, redirectTo);
      } else {
        navigate(redirectTo);
      }
    }
  }, [navigate, redirectTo, showPopup]);
  
  return authService.isAuthenticated();
};

/**
 * Show authentication popup and redirect using React Router
 * @param {Function} navigate - React Router's navigate function
 * @param {string} redirectTo - URL to redirect to
 */
const showAuthPopup = (navigate, redirectTo = '/login') => {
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
      id="auth-popup-button"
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
  
  // Add event listener for button click
  const button = popup.querySelector('#auth-popup-button');
  const handleClick = () => {
    popup.remove();
    navigate(redirectTo);
  };
  button.addEventListener('click', handleClick);
  
  // Auto-redirect after 3 seconds if user doesn't click
  setTimeout(() => {
    if (document.body.contains(popup)) {
      popup.remove();
      navigate(redirectTo);
    }
  }, 3000);
};

/**
 * Hook for logout with React Router navigation
 * @param {string} redirectTo - URL to redirect to after logout
 * @returns {Function} - Logout function
 */
export const useLogout = (redirectTo = '/login') => {
  const navigate = useNavigate();
  
  const logout = () => {
    authService.logout();
    navigate(redirectTo);
  };
  
  return logout;
};
