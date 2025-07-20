import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../api/AuthService';

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      console.log('ProtectedRoute: User not authenticated, redirecting to home');
      navigate('/', { replace: true });
    }
  }, [navigate]);

  // Don't render children if not authenticated
  if (!authService.isAuthenticated()) {
    return null;
  }

  return children;
};

export default ProtectedRoute; 