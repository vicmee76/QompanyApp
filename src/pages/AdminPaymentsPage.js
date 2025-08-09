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

const AdminPaymentsPage = () => {
  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  return (
    <AdminPageLayout>
      
      <ContentCard>
        <h2>Payments Management</h2>
        <p>This page will contain the payments management interface.</p>
        <p>Features to be implemented:</p>
        <ul>
          <li>View payment transactions</li>
          <li>Process refunds</li>
          <li>Generate payment reports</li>
          <li>Manage payment methods</li>
          <li>Handle payment disputes</li>
        </ul>
      </ContentCard>
    </AdminPageLayout>
  );
};

export default AdminPaymentsPage; 