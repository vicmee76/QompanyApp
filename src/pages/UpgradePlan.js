import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import SubscriptionPlanService from '../api/SubscriptionPlanService';
import UserSubscriptionService from '../api/UserSubscriptionService';
import PaymentService from '../api/PaymentService';
import authService from '../api/AuthService';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';

const PageContainer = styled.div`
  padding: 24px;
  margin: 0 auto;
  width: 100%;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
  
  @media (max-width: 480px) {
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

const ContentCard = styled.div`
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin-bottom: 16px;
  }
  
  @media (max-width: 480px) {
    padding: 16px;
    margin-bottom: 12px;
  }
`;

const CurrentPlanSection = styled.div`
  background: #f8fafc;
  border: 2px solid #3B82F6;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  text-align: center;
  
  @media (max-width: 768px) {
    padding: 20px;
    margin-bottom: 24px;
  }
`;

const CurrentPlanTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
`;

const CurrentPlanDetails = styled.div`
  display: flex;
  justify-content: center;
  gap: 32px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 16px;
  }
`;

const PlanDetail = styled.div`
  text-align: center;
`;

const DetailLabel = styled.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
`;

const DetailValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #111827;
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  margin-top: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-top: 16px;
  }
  
  @media (max-width: 480px) {
    gap: 12px;
    margin-top: 12px;
  }
`;

const PlanCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  min-height: 400px;
  position: relative;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
  
  ${props => props.isCurrentPlan && `
    border-color: #3B82F6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
  `}
  
  @media (max-width: 768px) {
    padding: 16px;
    min-height: 320px;
    border-radius: 8px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
    min-height: 280px;
    border-radius: 6px;
  }
`;

const CurrentPlanBadge = styled.div`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: #3B82F6;
  color: white;
  padding: 4px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  z-index: 10;
`;

const PlanContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const PlanHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
    margin-bottom: 12px;
  }
`;

const PlanName = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const PlanPrice = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
  display: flex;
  align-items: baseline;
  gap: 4px;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const PlanBillingCycle = styled.span`
  font-size: 16px;
  color: #6b7280;
  font-weight: 400;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

const PlanDescription = styled.p`
  color: #6b7280;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
  font-weight: 500;
`;

const PlanFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 20px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 6px;
    margin-bottom: 16px;
  }
`;

const PlanFeature = styled.li`
  color: #374151;
  font-size: 13px;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  
  &:before {
    content: "✓";
    color: #10b981;
    font-weight: bold;
    margin-right: 6px;
    font-size: 12px;
  }
  
  &.highlight {
    color: #059669;
    font-weight: 500;
    
    &:before {
      color: #059669;
    }
  }
`;

const PlanActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: auto;
  border-top: 1px solid #f3f4f6;
  padding-top: 16px;
  
  @media (max-width: 768px) {
    flex-direction: row;
    gap: 8px;
    justify-content: space-between;
    padding-top: 12px;
  }
`;

const ActionButton = styled.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: ${props => props.isCurrentPlan ? 'default' : 'pointer'};
  transition: all 0.2s ease;
  border: none;
  flex: 1;
  height: 40px;
  
  &.current {
    background: #6b7280;
    color: white;
    &:hover { background: #6b7280; }
  }
  
  &.upgrade {
    background: rgb(20, 38, 69);
    color: white;
    &:hover { background: rgb(20, 38, 69); }
  }
  
  @media (max-width: 768px) {
    padding: 8px 12px;
    font-size: 12px;
    border-radius: 4px;
    min-height: 36px;
    height: auto;
  }
  
  @media (max-width: 480px) {
    padding: 6px 10px;
    font-size: 11px;
    min-height: 32px;
  }
`;

const LoadingState = styled.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`;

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

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 20px;
    width: 95%;
    max-height: 95vh;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;

const ModalTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #6b7280;
  padding: 4px;
  border-radius: 4px;
  
  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  
  @media (max-width: 768px) {
    flex-direction: row;
    gap: 8px;
    justify-content: space-between;
  }
  
  @media (max-width: 480px) {
    flex-direction: row;
    gap: 6px;
  }
`;

const CancelButton = styled.button`
  padding: 12px 24px;
  border: 1px solid #d1d5db;
  background: white;
  color: #374151;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  flex: 1;
  
  &:hover {
    background: #f9fafb;
  }
  
  @media (max-width: 768px) {
    padding: 10px 16px;
    font-size: 13px;
  }
  
  @media (max-width: 480px) {
    padding: 8px 12px;
    font-size: 12px;
  }
`;

const PayNowButton = styled.button`
  padding: 12px 24px;
  border: none;
  background: rgb(8, 129, 255);
  color: white;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  flex: 1;
  
  &:hover {
    background: rgb(20, 38, 69);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 10px 16px;
    font-size: 13px;
  }
  
  @media (max-width: 480px) {
    padding: 8px 12px;
    font-size: 12px;
  }
`;

const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1001;
  border-radius: 12px;
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #f3f4f6;
  border-top: 4px solid rgb(8, 129, 255);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const LoadingText = styled.div`
  margin-left: 12px;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
`;

const BreadcrumbsWrapper = styled.nav`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const CrumbLink = styled(Link)`
  color: #2563eb;
  text-decoration: none;
  &:hover { text-decoration: underline; }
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
    <CrumbLink to="/dashboard">Dashboard</CrumbLink>
    <CrumbSeparator>&gt;</CrumbSeparator>
    <CrumbCurrent>Upgrade Plan</CrumbCurrent>
  </BreadcrumbsWrapper>
);

const PricingPage = () => {
  const [plans, setPlans] = useState([]);
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const navigate = useNavigate();

  const subscriptionPlanService = new SubscriptionPlanService();
  const userSubscriptionService = new UserSubscriptionService();
  const user = authService.getUser();

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all subscription plans
      const plansResponse = await subscriptionPlanService.getAllSubscriptionPlans({ page: 1, limit: 10 });
      
      if (plansResponse.ok) {
        const activePlans = (plansResponse.data.subscriptionPlans || [])
          .filter(plan => plan.isActive)
          .sort((a, b) => a.price - b.price);
        setPlans(activePlans);
      } else {
        setError('Failed to fetch subscription plans');
        return;
      }

      // Fetch current user subscription if user is authenticated
      if (user?.userId) {
        const subscriptionResponse = await userSubscriptionService.getActiveUserSubscription(user.userId);
        if (subscriptionResponse.ok) {
          setCurrentSubscription(subscriptionResponse.data.data);
        }
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('An error occurred while fetching data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatPrice = (price) => {
    if (price === 0) return 'Free';
    return price.toLocaleString('en-NG', { 
      style: 'currency', 
      currency: 'NGN', 
      minimumFractionDigits: 0 
    });
  };

  const getPlanFeatures = (plan) => {
    const features = [];
    const isProPlan = plan.subscriptionPlanName.toLowerCase().includes('pro') || 
                     plan.subscriptionPlanName.toLowerCase().includes('professional');
    
    if (plan.companyCount > 0) {
      features.push(`${plan.companyCount} company${plan.companyCount > 1 ? 's' : ''}`);
    }
    
    if (isProPlan) {
      features.push('Unlimited daily questions');
    } else if (plan.dailyQuestionCount > 0) {
      features.push(`${plan.dailyQuestionCount} daily questions`);
    }
    
    if (plan.teamMemberCount > 0) {
      features.push(`${plan.teamMemberCount} team member${plan.teamMemberCount > 1 ? 's' : ''}`);
    }
    
    if (plan.maxDocSize > 0) {
      features.push(`${plan.maxDocSize}MB max document size`);
    }
    
    if (isProPlan) {
      features.push('Unlimited question listings');
    } else if (plan.maxQuestionListing > 0) {
      features.push(`${plan.maxQuestionListing} question listings`);
    }
    
    if (plan.supportLevel && plan.supportLevel !== 'None') {
      features.push(`${plan.supportLevel} support`);
    }
    
    if (plan.analyticsLevel && plan.analyticsLevel !== 'None') {
      features.push(`${plan.analyticsLevel} analytics`);
    }
    
    if (plan.isWebScraping) {
      features.push('Web scraping');
    }
    
    if (plan.isAdvanceAi) {
      features.push('Advanced AI');
    }
    
    if (plan.isApiAccess) {
      features.push('API access');
    }
    
    if (plan.isCustomBranding) {
      features.push('Custom branding');
    }
    
    return features;
  };

  const handlePlanSelection = (plan) => {
    setSelectedPlan(plan);
    setShowUpgradeModal(true);
  };

  const handleCloseModal = () => {
    setShowUpgradeModal(false);
    setSelectedPlan(null);
  };

  const handlePayNow = async () => {
    try {
      setPaymentLoading(true);
      
      // Get current user
      const user = authService.getUser();
      if (!user) {
        throw new Error('User not authenticated');
      }

      // Initialize payment
      const paymentService = new PaymentService();
      const result = await paymentService.initializePaystackPayment(
        user.email,
        selectedPlan.price,
        user.userId,
        selectedPlan._id
      );

      if (result.ok && result.data.data && result.data.data.authorization_url) {
        // Redirect to Paystack payment page
        window.location.href = result.data.data.authorization_url;
      } else {
        throw new Error(result.data.message || 'Failed to initialize payment');
      }
    } catch (error) {
      console.error('Payment initialization error:', error);
      alert('Payment initialization failed: ' + error.message);
    } finally {
      setPaymentLoading(false);
    }
  };

  const isCurrentPlan = (plan) => {
    if (!currentSubscription) return false;
    return currentSubscription.subscriptionPlanId._id === plan._id;
  };

  const renderPlanCard = (plan) => {

    const features = getPlanFeatures(plan);
    const currentPlan = isCurrentPlan(plan);
    
    return (
      <PlanCard key={plan._id} isCurrentPlan={currentPlan}>
        {currentPlan && <CurrentPlanBadge>Current Plan</CurrentPlanBadge>}
        <PlanContent>
          <PlanHeader>
            <PlanName>{plan.subscriptionPlanName}</PlanName>
          </PlanHeader>

          <PlanPrice>
            {formatPrice(plan.price)}
            <PlanBillingCycle>/month</PlanBillingCycle>
          </PlanPrice>

          <PlanDescription>
            {plan.subscriptionPlanName} plan with {plan.dailyQuestionCount} daily questions
          </PlanDescription>

          <PlanFeatures>
            {features.map((feature, index) => (
              <PlanFeature key={index} className={index < 2 ? 'highlight' : ''}>
                {feature}
              </PlanFeature>
            ))}
          </PlanFeatures>
        </PlanContent>

        <PlanActions>
          {currentPlan ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '8px 16px', 
              color: '#6b7280', 
              fontSize: '14px', 
              fontWeight: '500',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              background: '#f9fafb'
            }}>
              Current Plan
            </div>
          ) : (
            <ActionButton 
              className="upgrade"
              onClick={() => handlePlanSelection(plan)}
            >
              Upgrade
            </ActionButton>
          )}
        </PlanActions>
      </PlanCard>
    );
  };

  if (loading) {
    return (
      <AdminPageLayout>
        <PageContainer>
          <LoadingState>
            <p>Loading pricing information...</p>
          </LoadingState>
        </PageContainer>
      </AdminPageLayout>
    );
  }

  if (error) {
    return (
      <AdminPageLayout>
        <PageContainer>
          <ErrorState>
            <p>Error: {error}</p>
          </ErrorState>
        </PageContainer>
      </AdminPageLayout>
    );
  }

  return (
    <AdminPageLayout>
      <PageContainer>
        <WelcomeRow>
          <WelcomeSection>
            <WelcomeText>
              <WelcomeTitle>Upgrade Your Plan</WelcomeTitle>
              <WelcomeSubtitle>
                Choose a plan that better suits your business needs. Upgrade anytime to unlock more features.
              </WelcomeSubtitle>
            </WelcomeText>
            <Breadcrumbs />
          </WelcomeSection>
        </WelcomeRow>

        <br />

        <ContentCard>
          {currentSubscription && (() => {
            const currentPlan = plans.find(plan => plan._id === currentSubscription.subscriptionPlanId._id);
            if (currentPlan) {
              return (
                <div style={{ marginBottom: '32px' }}>
                  <h3 style={{ 
                    fontSize: '18px', 
                    fontWeight: '600', 
                    color: '#111827', 
                    marginBottom: '16px' 
                  }}>
                    Your Current Plan
                  </h3>
                  <div style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '32px',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                    border: '2px solid #3B82F6',
                    position: 'relative',
                    width: '100%',
                    minHeight: 'auto'
                  }}>
                    <CurrentPlanBadge>Current Plan</CurrentPlanBadge>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '24px',
                      flexWrap: 'wrap'
                    }}>
                      <div style={{ flex: '1' }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: '8px',
                          marginBottom: '8px'
                        }}>
                          <h3 style={{
                            fontSize: '20px',
                            fontWeight: '700',
                            color: '#111827',
                            margin: '0'
                          }}>
                            {currentPlan.subscriptionPlanName}
                          </h3>
                          <span style={{
                            fontSize: '16px',
                            color: '#6b7280',
                            fontWeight: '400'
                          }}>
                            {formatPrice(currentPlan.price)}/month
                          </span>
                        </div>
                        <p style={{
                          color: '#6b7280',
                          fontSize: '14px',
                          margin: '0'
                        }}>
                          {currentPlan.subscriptionPlanName} plan with {currentPlan.dailyQuestionCount} daily questions
                        </p>
                      </div>
                      
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '8px',
                        flex: '1',
                        maxWidth: '600px'
                      }}>
                        {getPlanFeatures(currentPlan).map((feature, index) => (
                          <div key={index} style={{
                            color: '#374151',
                            fontSize: '13px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}>
                            <span style={{
                              color: '#10b981',
                              fontWeight: 'bold',
                              fontSize: '12px'
                            }}>✓</span>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })()}

          <div>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              color: '#111827', 
              marginBottom: '16px' 
            }}>
              Available Plans
            </h3>
            <PlansGrid>
              {plans.filter(plan => !isCurrentPlan(plan) && plan.price > 0).map(renderPlanCard)}
            </PlansGrid>
          </div>
        </ContentCard>
      </PageContainer>

      {showUpgradeModal && selectedPlan && (
        <Modal onClick={handleCloseModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            {paymentLoading && (
              <LoadingOverlay>
                <LoadingSpinner />
                <LoadingText>Initializing payment...</LoadingText>
              </LoadingOverlay>
            )}
            <ModalHeader>
              <ModalTitle>Upgrade to {selectedPlan.subscriptionPlanName}</ModalTitle>
              <CloseButton onClick={handleCloseModal}>&times;</CloseButton>
            </ModalHeader>

            <div>
              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '8px',
                marginBottom: '16px'
              }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#111827',
                  margin: '0'
                }}>
                  {formatPrice(selectedPlan.price)}
                </h3>
                <span style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  fontWeight: '400'
                }}>
                  /month
                </span>
              </div>

              <p style={{
                color: '#6b7280',
                fontSize: '14px',
                margin: '0 0 20px 0',
                lineHeight: '1.5'
              }}>
                {selectedPlan.subscriptionPlanName} plan with {selectedPlan.dailyQuestionCount} daily questions
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '12px',
                marginBottom: '20px'
              }}>
                {getPlanFeatures(selectedPlan).map((feature, index) => (
                  <div key={index} style={{
                    color: '#374151',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span style={{
                      color: '#10b981',
                      fontWeight: 'bold',
                      fontSize: '14px'
                    }}>✓</span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <ModalActions>
              <CancelButton onClick={handleCloseModal} disabled={paymentLoading}>
                Cancel
              </CancelButton>
              <PayNowButton onClick={handlePayNow} disabled={paymentLoading}>
                {paymentLoading ? 'Processing...' : 'Pay Now'}
              </PayNowButton>
            </ModalActions>
          </ModalContent>
        </Modal>
      )}
    </AdminPageLayout>
  );
};

export default PricingPage; 