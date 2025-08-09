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

const AdminCompaniesPage = () => {
  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  return (
    <AdminPageLayout>
     
      <ContentCard>
        <h2>Companies Management</h2>
        <p>This page will contain the companies management interface.</p>
        <p>Features to be implemented:</p>
        <ul>
          <li>View all company accounts</li>
          <li>Edit company information</li>
          <li>Manage company subscriptions</li>
          <li>View company analytics</li>
          <li>Manage company knowledge bases</li>
        </ul>
      </ContentCard>
    </AdminPageLayout>
  );
};

export default AdminCompaniesPage; 