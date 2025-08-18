import React from 'react';
import { Navigate } from 'react-router-dom';
import authService from '../../api/AuthService';

const AdminRoute = ({ children }) => {
  const isAuthenticated = authService.isAuthenticated();
  const userRole = authService.getUserRole();

  if (!isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  if (userRole !== 'admin') {
    // Redirect to dashboard if not admin
    return <Navigate to="/dashboard" replace />;
  }

  // Render the admin component if user is authenticated and has admin role
  return children;
};

export default AdminRoute; 