import React from 'react';
import styled from 'styled-components';
import AdminPageLayout from '../components/layout/AdminPageLayout';


const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`;

const AdminChatsPage = () => {
  return (
    <AdminPageLayout>
      
      <ContentCard>
        <h2>Chats Management</h2>
        <p>This page will contain the chats management interface.</p>
        <p>Features to be implemented:</p>
        <ul>
          <li>View all chat conversations</li>
          <li>Monitor chat performance</li>
          <li>Review chat quality</li>
          <li>Export chat data</li>
          <li>Manage chat settings</li>
        </ul>
      </ContentCard>
    </AdminPageLayout>
  );
};

export default AdminChatsPage; 