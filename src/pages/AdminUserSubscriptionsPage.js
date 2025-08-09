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

const AdminUserSubscriptionsPage = () => {
  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  return (
    <AdminPageLayout>
     
      <ContentCard>
        <h2>User Subscriptions Management</h2>
        <p>This page will contain the user subscriptions management interface.</p>
        <p>Features to be implemented:</p>
        <ul>
          <li>View all user subscriptions</li>
          <li>Manage subscription status</li>
          <li>Handle subscription upgrades/downgrades</li>
          <li>Process subscription cancellations</li>
          <li>Generate subscription reports</li>
        </ul>
      </ContentCard>
    </AdminPageLayout>
  );
};

export default AdminUserSubscriptionsPage; 