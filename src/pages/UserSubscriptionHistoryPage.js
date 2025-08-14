import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import UserSubscriptionService from '../api/UserSubscriptionService';
import authService from '../api/AuthService';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';

const PageContainer = styled.div`
  width: 100%;
  margin-left: ${props => props.isAdmin ? '100px' : '0'};
  padding: 24px;
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding: 16px;
  }
`;

const WelcomeRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 10px;
`;

const WelcomeSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    padding: 20px 8px;
  }
  
  @media (max-width: 768px) {
    padding: 20px;
    gap: 16px;
  }
`;

const WelcomeText = styled.div`
  flex: 1;
`;

const WelcomeTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const WelcomeSubtitle = styled.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const BreadcrumbsWrapper = styled.nav`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const CrumbLink = styled.button`
  background: none;
  border: none;
  color: #2563eb;
  cursor: pointer;
  font-size: 14px;
  padding: 0;
  
  &:hover {
    text-decoration: underline;
  }
`;

const CrumbSeparator = styled.span`
  margin: 0 4px;
  color: #9ca3af;
`;

const CrumbCurrent = styled.span`
  color: #111827;
  font-weight: 500;
`;

const Breadcrumbs = () => (
  <BreadcrumbsWrapper aria-label="breadcrumb">
    <CrumbLink onClick={() => window.history.back()}>Dashboard</CrumbLink>
    <CrumbSeparator>&gt;</CrumbSeparator>
    <CrumbCurrent>Subscription History</CrumbCurrent>
  </BreadcrumbsWrapper>
);

const ContentCard = styled.div`
  border-radius: 12px;
  margin-bottom: 24px;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
`;

const HistoryContainer = styled.div`
  padding: 32px;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #f3f4f6;
  border-top: 4px solid rgb(8, 129, 255);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 48px 24px;
  color: #6b7280;
`;

const EmptyStateIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const EmptyStateTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 8px 0;
`;

const EmptyStateMessage = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;

const SubscriptionCard = styled.div`
  border: 2px solid ${props => props.isActive ? '#16a34a' : '#e5e7eb'};
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  background: #f9fafb;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border-color: ${props => props.isActive ? '#15803d' : '#d1d5db'};
  }
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SubscriptionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const PlanName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  
  &.active {
    background: #dcfce7;
    color: #16a34a;
  }
  
  &.expired {
    background: #fef2f2;
    color: #dc2626;
  }
  
  &.cancelled {
    background: #f3f4f6;
    color: #6b7280;
  }
`;

const SubscriptionDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 12px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const DetailLabel = styled.span`
  font-size: 12px;
  color: #6b7280;
  font-weight: 500;
`;

const DetailValue = styled.span`
  font-size: 14px;
  color: #111827;
  font-weight: 500;
`;

const PaymentInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #e5e7eb;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;

const PaymentAmount = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #111827;
`;

const PaymentDate = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

// Skeleton Loading Components
const SkeletonPulse = styled.div`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: pulse 1.5s ease-in-out infinite;
  border-radius: 4px;
  
  @keyframes pulse {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
`;

const SkeletonSubscriptionCard = styled.div`
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  background: #f9fafb;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SkeletonCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const SkeletonPlanName = styled(SkeletonPulse)`
  height: 20px;
  width: 150px;
`;

const SkeletonStatusBadge = styled(SkeletonPulse)`
  height: 24px;
  width: 80px;
  border-radius: 12px;
`;

const SkeletonDetailsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 12px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const SkeletonDetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const SkeletonDetailLabel = styled(SkeletonPulse)`
  height: 12px;
  width: 80px;
`;

const SkeletonDetailValue = styled(SkeletonPulse)`
  height: 16px;
  width: 120px;
`;

const SkeletonPaymentInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #e5e7eb;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;

const SkeletonPaymentAmount = styled(SkeletonPulse)`
  height: 20px;
  width: 100px;
`;

const SkeletonPaymentDate = styled(SkeletonPulse)`
  height: 14px;
  width: 140px;
  margin-top: 4px;
`;

const SkeletonPaymentStatus = styled(SkeletonPulse)`
  height: 16px;
  width: 80px;
`;

const SubscriptionCardSkeleton = () => (
  <SkeletonSubscriptionCard>
    <SkeletonCardHeader>
      <SkeletonPlanName />
      <SkeletonStatusBadge />
    </SkeletonCardHeader>
    
    <SkeletonDetailsGrid>
      <SkeletonDetailItem>
        <SkeletonDetailLabel />
        <SkeletonDetailValue />
      </SkeletonDetailItem>
      
      <SkeletonDetailItem>
        <SkeletonDetailLabel />
        <SkeletonDetailValue />
      </SkeletonDetailItem>
      
      <SkeletonDetailItem>
        <SkeletonDetailLabel />
        <SkeletonDetailValue />
      </SkeletonDetailItem>
      
      <SkeletonDetailItem>
        <SkeletonDetailLabel />
        <SkeletonDetailValue />
      </SkeletonDetailItem>
    </SkeletonDetailsGrid>
    
    <SkeletonPaymentInfo>
      <div>
        <SkeletonPaymentAmount />
        <SkeletonPaymentDate />
      </div>
      <SkeletonPaymentStatus />
    </SkeletonPaymentInfo>
  </SkeletonSubscriptionCard>
);

const ErrorState = styled.div`
  text-align: center;
  padding: 40px;
  color: #dc2626;
  background: #fef2f2;
  border-radius: 8px;
  margin: 24px 0;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin: 16px 0;
  }
`;

const UserSubscriptionHistoryPage = () => {
  const [subscriptionHistory, setSubscriptionHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  useEffect(() => {
    const fetchSubscriptionHistory = async () => {
      try {
        setLoading(true);
        const user = authService.getUser();
        
        if (!user) {
          setError('User not authenticated');
          return;
        }

        const userSubscriptionService = new UserSubscriptionService();
        const result = await userSubscriptionService.getSubscriptionByUserId(user.userId);

        if (result.ok) {
          setSubscriptionHistory(result.data.data || []);
        } else {
          setError(result.data.message || 'Failed to fetch subscription history');
        }
      } catch (error) {
        console.error('Error fetching subscription history:', error);
        setError('Network error occurred while fetching subscription history');
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptionHistory();
  }, []);

  const isSubscriptionActive = (subscription) => {
    const now = new Date();
    const endDate = new Date(subscription.subscriptionEndDate);
    return subscription.subscriptionStatus === 'active' && endDate > now;
  };

  const getStatusBadge = (subscription) => {
    const now = new Date();
    const endDate = new Date(subscription.subscriptionEndDate);
    
    if (subscription.subscriptionStatus === 'cancelled') {
      return <StatusBadge className="cancelled">Cancelled</StatusBadge>;
    }
    
    if (subscription.subscriptionStatus === 'active' && endDate > now) {
      return <StatusBadge className="active">Active</StatusBadge>;
    } else {
      return <StatusBadge className="expired">Expired</StatusBadge>;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatPrice = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'NGN'
    }).format(amount);
  };

  const user = authService.getUser();
  const isAdmin = user?.role === 'admin';

  return (
    <AdminPageLayout>
      <PageContainer isAdmin={isAdmin}>
        <WelcomeRow>
          <WelcomeSection>
            <WelcomeText>
              <WelcomeTitle>Subscription History</WelcomeTitle>
              <WelcomeSubtitle>View your past and current subscription plans</WelcomeSubtitle>
            </WelcomeText>
            <Breadcrumbs />
          </WelcomeSection>
        </WelcomeRow>

        <br></br>

        <ContentCard>
          <HistoryContainer>
            {loading ? (
              <>
                <SubscriptionCardSkeleton />
                <SubscriptionCardSkeleton />
                <SubscriptionCardSkeleton />
                <SubscriptionCardSkeleton />
              </>
            ) : error ? (
              <ErrorState>
                <h3>Error Loading History</h3>
                <p>{error}</p>
              </ErrorState>
            ) : subscriptionHistory.length === 0 ? (
              <EmptyState>
                <EmptyStateIcon>📋</EmptyStateIcon>
                <EmptyStateTitle>No Subscription History</EmptyStateTitle>
                <EmptyStateMessage>
                  You haven't had any subscriptions yet. Start by upgrading your plan.
                </EmptyStateMessage>
              </EmptyState>
            ) : (
              
              subscriptionHistory.map((subscription, index) => (
                 <SubscriptionCard key={subscription._id || index} isActive={isSubscriptionActive(subscription)}>
                   <SubscriptionHeader>
                     <PlanName>
                       {subscription.subscriptionPlanId?.subscriptionPlanName || 'Unknown Plan'}
                     </PlanName>
                     {getStatusBadge(subscription)}
                   </SubscriptionHeader>
                   
                   <SubscriptionDetails>
                     <DetailItem>
                       <DetailLabel>Start Date</DetailLabel>
                       <DetailValue>
                         {subscription.subscriptionStartDate ? formatDate(subscription.subscriptionStartDate) : 'N/A'}
                       </DetailValue>
                     </DetailItem>
                     
                     <DetailItem>
                       <DetailLabel>End Date</DetailLabel>
                       <DetailValue>
                         {subscription.subscriptionEndDate ? formatDate(subscription.subscriptionEndDate) : 'N/A'}
                       </DetailValue>
                     </DetailItem>
                     
                     <DetailItem>
                       <DetailLabel>Subscription Type</DetailLabel>
                       <DetailValue>
                         {subscription.subscriptionType ? subscription.subscriptionType.charAt(0).toUpperCase() + subscription.subscriptionType.slice(1) : 'Monthly'}
                       </DetailValue>
                     </DetailItem>
                     
                     <DetailItem>
                       <DetailLabel>Payment Reference</DetailLabel>
                       <DetailValue>
                         {subscription.paymentId?.reference || 'N/A'}
                       </DetailValue>
                     </DetailItem>
                   </SubscriptionDetails>
                   
                   <PaymentInfo>
                     <div>
                       <PaymentAmount>
                         {subscription.amountPaid ? formatPrice(subscription.amountPaid) : 'N/A'}
                       </PaymentAmount>
                       <PaymentDate>
                         Paid on {subscription.paymentId?.paidAt ? `${formatDate(subscription.paymentId.paidAt)} at ${new Date(subscription.paymentId.paidAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase()}` : 'N/A'}
                       </PaymentDate>
                     </div>
                     <div style={{ textAlign: 'right' }}>
                       <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>
                         Status: {subscription.paymentId?.transactionStatus || 'N/A'}
                       </div>
                     </div>
                   </PaymentInfo>
                 </SubscriptionCard>
               ))
            )}
          </HistoryContainer>
        </ContentCard>
      </PageContainer>
    </AdminPageLayout>
  );
};

export default UserSubscriptionHistoryPage; 