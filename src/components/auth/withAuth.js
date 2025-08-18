import React from 'react';
import useAuth from '../../hooks/useAuth';

const withAuth = (WrappedComponent, redirectTo = '/login') => {
  const WithAuthComponent = (props) => {
    const { isAuthenticated, isLoading } = useAuth(redirectTo);

    if (isLoading) {
      return (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          fontSize: '16px',
          color: '#6b7280'
        }}>
          Loading...
        </div>
      );
    }

    if (!isAuthenticated) {
      return null; // The useAuth hook will handle the redirect and popup
    }

    return <WrappedComponent {...props} />;
  };

  WithAuthComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return WithAuthComponent;
};

export default withAuth;
