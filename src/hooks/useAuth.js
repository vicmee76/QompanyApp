import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../api/AuthService';

const useAuth = (redirectTo = '/login') => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = authService.isAuthenticated();
      const currentUser = authService.getUser();
      
      setIsAuthenticated(authenticated);
      setUser(currentUser);
      setIsLoading(false);

      if (!authenticated) {
        // Show popup message before redirecting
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
            onclick="this.parentElement.remove(); window.location.href='${redirectTo}';"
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
        
        // Auto-redirect after 3 seconds if user doesn't click
        setTimeout(() => {
          if (document.body.contains(popup)) {
            popup.remove();
            navigate(redirectTo);
          }
        }, 3000);
      }
    };

    // Check auth immediately
    checkAuth();

    // Listen for auth state changes
    const handleAuthStateChange = () => {
      checkAuth();
    };

    window.addEventListener('authStateChanged', handleAuthStateChange);

    return () => {
      window.removeEventListener('authStateChanged', handleAuthStateChange);
    };
  }, [navigate, redirectTo]);

  return {
    isAuthenticated,
    isLoading,
    user,
    logout: () => {
      authService.logout();
      navigate(redirectTo);
    }
  };
};

export default useAuth;
