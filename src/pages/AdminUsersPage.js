import React, { useEffect } from 'react';
import styled from 'styled-components';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';



const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`;

const AdminUsersPage = () => {
  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);   
  }, []);

  return (
    <AdminPageLayout>
      <ContentCard>
        <h2>Users Management</h2>
        <p>This page will contain the users management interface.</p>
        <p>Features to be implemented:</p>
        <ul>
          <li>View all user accounts</li>
          <li>Edit user information</li>
          <li>Manage user roles and permissions</li>
          <li>Suspend/activate user accounts</li>
          <li>View user activity logs</li>
        </ul>
      </ContentCard>
    </AdminPageLayout>
  );
};

export default AdminUsersPage; 