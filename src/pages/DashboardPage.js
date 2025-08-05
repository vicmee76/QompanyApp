import React, { useEffect } from 'react';
import styled from 'styled-components';
import authService from '../api/AuthService';
import { useNavigate, useLocation } from 'react-router-dom';
import companyService from '../api/CompanyService';
import { FaComments } from 'react-icons/fa';
import chatService from '../api/ChatService';
import UserSubscriptionService from '../api/UserSubscriptionService';
import UserPageLayout from '../components/layout/UserPageLayout';
// Simple icon components for meta row
const GlobeIcon = () => <span role="img" aria-label="globe">🌍</span>;
const UserIcon = () => <span role="img" aria-label="user">👤</span>;

const CompanyListWrapper = styled.div`
  padding: 16px;
  font-family: 'Inter', sans-serif;
`;

const UploadButton = styled.button`
  margin-top: 8px;
  background: ${props => props.disabled ? '#9ca3af' : '#3B82F6'};
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 500;
  height: 28px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: background 0.2s;
  &:hover {
    background: ${props => props.disabled ? '#9ca3af' : '#2563eb'};
  }
`;

const WebsiteLink = styled.a`
  color: #2563eb;
  text-decoration: underline;
  font-size: 13px;
  margin-left: 6px;
  &:hover {
    color: #1d4ed8;
  }
`;

// Dynamic border color: gray if docPaths is null, green if not
const getBorderColor = (docPaths) => (docPaths == null ? '#D1D5DB' : 'rgb(8, 129, 255);');

const CompanyCard = styled.div`
  border-radius: 12px;
  border: 1px solid ${({ docPaths }) => getBorderColor(docPaths)};
  background: #FFFFFF;
  padding: 16px;
  margin-bottom: 30px;
  transition: box-shadow 0.2s, background 0.2s, border-color 0.2s;
  position: relative;
  &:hover {
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    background: #F1F9FF;
  }
`;

const ChatCount = styled.div`
  background: ${props => props.disabled ? '#9ca3af' : 'rgb(20, 38, 69)'};
  color: #fff;
  font-size: 13px;
  border-radius: 8px;
  padding: 2px 10px;
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: background 0.2s;
  &:hover {
    background: ${props => props.disabled ? '#9ca3af' : '#065f46'};
    text-decoration: ${props => props.disabled ? 'none' : 'underline'};
  }
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CompanyName = styled.span`
  font-weight: bold;
  font-size: 16px;
  color: #111827;
`;


const MetaRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  font-size: 13px;
  color: #4B5563;
  margin-top: 10px;
`;

const IconText = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const ActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
`;

const WelcomeRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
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
`;

const WelcomeText = styled.div`
  flex: 1;
`;

const WelcomeTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
`;

const WelcomeSubtitle = styled.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
`;

const CreateCompanyButton = styled.button`
  height: 48px;
  padding: 0 32px;
  border-radius: 8px;
  background-color: ${props => props.disabled ? '#9ca3af' : 'rgb(8, 129, 255)'};
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  border: none;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  box-shadow: ${props => props.disabled ? 'none' : '0 2px 8px rgba(8, 129, 255, 0.08)'};
  transition: background 0.2s;
  margin-left: 32px;
  @media (max-width: 600px) {
    margin-left: 0;
    width: 100%;
    max-width: 320px;
  }
  &:hover {
    background-color: ${props => props.disabled ? '#9ca3af' : 'rgb(20, 38, 69)'};
  }
`;


const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 24px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
`;

const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
  background: #f9fafb;
  border-radius: 12px;
  border: 2px dashed #d1d5db;
  margin: 16px 0;
  
  @media (max-width: 768px) {
    padding: 32px 16px;
  }
`;

const EmptyStateIcon = styled.div`
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    svg {
      width: 48px;
      height: 48px;
    }
  }
`;

const EmptyStateTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 8px 0;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const EmptyStateMessage = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 24px 0;
  line-height: 1.5;
  max-width: 400px;
  
  @media (max-width: 768px) {
    font-size: 13px;
    margin-bottom: 20px;
  }
`;

const EmptyStateButton = styled.button`
  background: ${props => props.disabled ? '#9ca3af' : 'rgb(8, 129, 255)'};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  box-shadow: ${props => props.disabled ? 'none' : '0 2px 4px rgba(8, 129, 255, 0.1)'};
  
  &:hover {
    background: ${props => props.disabled ? '#9ca3af' : 'rgb(20, 38, 69)'};
    transform: ${props => props.disabled ? 'none' : 'translateY(-1px)'};
  }
  
  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 13px;
  }
`;



const DocLink = styled.a`
  color: #2563eb;
  font-size: 13px;
  text-decoration: underline;
  &:hover { color: #1d4ed8; }
`;

const PdfIcon = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" style={{ verticalAlign: 'middle', marginRight: 4 }}>
    <rect x="3" y="3" width="14" height="14" rx="2" fill="#F87171"/>
    <text x="6" y="13" fontSize="8" fill="#fff">PDF</text>
  </svg>
);
const DocIcon = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" style={{ verticalAlign: 'middle', marginRight: 4 }}>
    <rect x="3" y="3" width="14" height="14" rx="2" fill="#60A5FA"/>
    <text x="6" y="13" fontSize="8" fill="#fff">DOC</text>
  </svg>
);

const ChangeDocButton = styled.button`
  margin-top: 6px;
  margin-left: 10px;
  background: ${props => props.disabled ? '#9ca3af' : 'rgb(8, 129, 255)'};
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 3px 10px;
  font-size: 13px;
  height: 24px;
  font-weight: 500;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: background 0.2s;
  &:hover {
    background: ${props => props.disabled ? '#9ca3af' : 'rgb(20, 38, 69)'};
  }
`;

const ChatIconButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgb(20, 38, 69);
  color: #fff;
  border: none;
  border-radius: 6px;
  margin-left: 10px;
  width: 32px;
  height: 28px;
  font-size: 16px;
  cursor: pointer;
  position: relative;
  transition: background 0.2s;
  &:hover {
    background: rgb(8, 129, 255);
  }
  text-decoration: none;
`;

const UpgradeSubscriptionButton = styled.button`
  background: rgb(8, 129, 255);
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 12px;
  &:hover {
    background: rgb(20, 38, 69);
  }
`;

const Tooltip = styled.div`
  visibility: hidden;
  opacity: 0;
  width: 400px;
  background: rgb(159, 173, 195);
  color: #fff;
  text-align: left;
  border-radius: 6px;
  padding: 8px 12px;
  position: absolute;
  z-index: 10;
  left: 110%;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  pointer-events: none;
  transition: opacity 0.2s;

  ${ChatIconButton}:hover & {
    visibility: visible;
    opacity: 1;
  }
`;

const ChatActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    margin-top: 8px;
  }
`;

// Custom wide container for Dashboard
const DashboardContainer = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 24px;
  
  @media (max-width: 640px) {
    padding: 0 16px;
  }
  
  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

// Custom Dashboard Layout that bypasses Container width constraint
const DashboardLayout = styled.div`
  padding-top: 30px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
  margin-left: ${props => props.isAdmin ? '130px' : '0'};
  transition: margin-left 0.3s ease;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const DashboardPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    document.title = 'Qompany - Dashboard';
  }, []);

  const user = authService.getUser();
  const userDisplayName = authService.getUserDisplayName();
  const userRole = authService.getUserRole();

  const [companies, setCompanies] = React.useState([]);
  const [loadingCompanies, setLoadingCompanies] = React.useState(true);
  const [companiesError, setCompaniesError] = React.useState('');
  const [chatCounts, setChatCounts] = React.useState({});
  const [userSubscription, setUserSubscription] = React.useState(null);
  const [loadingSubscription, setLoadingSubscription] = React.useState(true);
  const [subscriptionError, setSubscriptionError] = React.useState('');

  useEffect(() => {
    const fetchCompanies = async () => {
      if (!user?.userId) return;
      setLoadingCompanies(true);
      setCompaniesError('');
      try {
        const response = await companyService.getCompaniesByUserId(user.userId);
        if (response.ok) {
          setCompanies(response.data.data || []);
        } else {
          setCompaniesError('No companies found. Please create a company.');
        }
      } catch (err) {
        setCompaniesError('Network error. Please try again.');
      } finally {
        setLoadingCompanies(false);
      }
    };
    fetchCompanies();
  }, [user?.userId]);

  // Fetch user subscription
  useEffect(() => {
    const fetchUserSubscription = async () => {
      if (!user?.userId) return;
      setLoadingSubscription(true);
      setSubscriptionError('');
      try {
        const userSubscriptionService = new UserSubscriptionService();
        const response = await userSubscriptionService.getActiveUserSubscription(user.userId);

        if (response.ok) {
          setUserSubscription(response.data.data);
        } else {
          setSubscriptionError('No active subscription found.');
        }
      } catch (err) {
        setSubscriptionError('Network error. Please try again.');
      } finally {
        setLoadingSubscription(false);
      }
    };
    fetchUserSubscription();
  }, [user?.userId]);

  // Handle navigation state from pricing page
  useEffect(() => {
    if (location.state?.action === 'upgrade' && location.state?.selectedPlanId) {
      // Here you can handle the upgrade flow
      // For now, we'll just clear the state and show a message
      console.log('Upgrade requested for plan:', location.state.selectedPlanId);
      // Clear the navigation state
      navigate(location.pathname, { replace: true });
    }
  }, [location.state, navigate, location.pathname]);

  // Fetch chat counts after companies are loaded
  React.useEffect(() => {
    if (!companies || companies.length === 0) return;
    let isMounted = true;
    const fetchCounts = async () => {
      const counts = {};
      await Promise.all(companies.map(async (company) => {
        if (!company._id) return;
        try {
          const res = await chatService.countChatsByCompanyId(company._id);

          console.log(company._id, res);
          
          // Check if response is successful and count is a valid number
          if (res.ok && typeof res.data.count === 'number') {
            // If count is 0, show '-' instead of '0'
            counts[company._id] = res.data.count === 0 ? '0' : res.data.count.toString();
          } else {
            counts[company._id] = '0';
          }
        } catch {
          counts[company._id] = '0';
        }
      }));
      if (isMounted) setChatCounts(counts);
    };
    fetchCounts();
    return () => { isMounted = false; };
  }, [companies]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const isCreateCompanyDisabled = () => {
    // If no subscription, disable
    if (!userSubscription) return true;
    
    // Get company count from subscription
    const subscriptionCompanyCount = userSubscription.subscriptionPlanId?.companyCount || 0;
    
    // Get current number of companies
    const currentCompanyCount = companies.length;
    
    // Disable if current companies >= subscription limit
    return currentCompanyCount >= subscriptionCompanyCount;
  };

  const getCreateCompanyTooltip = () => {
    if (!userSubscription) {
      return 'Active subscription required to create companies';
    }
    
    const subscriptionCompanyCount = userSubscription.subscriptionPlanId?.companyCount || 0;
    const currentCompanyCount = companies.length;
    
    if (currentCompanyCount >= subscriptionCompanyCount) {
      return `You have reached the maximum number of companies (${subscriptionCompanyCount}) for your current plan. Upgrade to create more companies.`;
    }
    
    return '';
  };

  const handleUploadKB = (companyId) => {
    navigate(`/upload-knowledge-base/${companyId}`);
  };

  const handleUpgradeSubscription = () => {
    navigate('/upgrade-plan');
  };

  return (
    <DashboardLayout isAdmin={userRole === 'admin'}>
      <DashboardContainer>
        <WelcomeRow>
          <WelcomeSection>
            <WelcomeText>
              <WelcomeTitle>
                {getGreeting()}, {userDisplayName}! 👋
              </WelcomeTitle>
              <WelcomeSubtitle>
                Welcome to your Qompany dashboard. Here's what's happening with your account.
              </WelcomeSubtitle>
            </WelcomeText>
            <CreateCompanyButton 
              onClick={() => navigate('/create-company')}
              disabled={isCreateCompanyDisabled()}
              title={getCreateCompanyTooltip()}
            >
              + Create Company
            </CreateCompanyButton>
          </WelcomeSection>
        </WelcomeRow>
        
        <ContentGrid>
          <ContentCard>
            <CardTitle>My Companies</CardTitle>
            <CompanyListWrapper>
              {loadingCompanies ? (
                <div>Loading companies...</div>
              ) : companiesError || companies.length === 0 ? 
               (
                <EmptyStateContainer>
                  <EmptyStateIcon>
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                      <circle cx="32" cy="32" r="32" fill="#F3F4F6"/>
                      <path d="M32 16C23.2 16 16 23.2 16 32C16 40.8 23.2 48 32 48C40.8 48 48 40.8 48 32C48 23.2 40.8 16 32 16ZM34 42H30V38H34V42ZM34 34H30V22H34V34Z" fill="#9CA3AF"/>
                    </svg>
                  </EmptyStateIcon>
                  <EmptyStateTitle>No Companies Yet</EmptyStateTitle>
                  <EmptyStateMessage>
                    Get started by creating a company to upload knowledge base and start chatting with AI.
                  </EmptyStateMessage>
                  <EmptyStateButton 
                    onClick={() => navigate('/create-company')}
                    disabled={isCreateCompanyDisabled()}
                    title={getCreateCompanyTooltip()}
                  >
                    + Create Company
                  </EmptyStateButton>
                </EmptyStateContainer>
              ) : (
                companies.map((company, idx) => (
                  <CompanyCard key={company._id || idx} docPaths={company.docPaths}>
                    <TitleRow>
                      <div>
                        <CompanyName>{company.companyName || company.name || 'Unnamed Company'}</CompanyName>
                      </div>
                      <ChatActionsRow>
                        <ChatCount 
                          onClick={() => !userSubscription ? null : navigate(`/company-chats/${company._id}`)}
                          disabled={!userSubscription}
                          title={!userSubscription ? 'Active subscription required to view chats' : ''}
                        >
                          {chatCounts[company._id] === undefined ? '...' : chatCounts[company._id]} Questions
                        </ChatCount>
                        {company.chatUrl && typeof company.docPaths === 'string' && company.docPaths.trim() !== '' && (
                          <ChatIconButton href={company.chatUrl} target="_blank" rel="noopener noreferrer">
                            <FaComments />
                            <Tooltip>
                              Open a chat with your company AI assistant. Ask questions and get instant answers about this company.
                              <br></br>
                              You can add this on your website, so that your customers can chat with your AI assistant.
                            </Tooltip>
                          </ChatIconButton>
                        )}
                      </ChatActionsRow>
                    </TitleRow>
                    
                    <MetaRow>
                     
                      <IconText><UserIcon />{company.ownerName || company.owner || userDisplayName || 'N/A'}</IconText>
                      <IconText><GlobeIcon />{company.country || 'N/A'}</IconText>

                      {company.websiteUrl && (
                         <IconText>
                          <WebsiteLink href={company.websiteUrl.startsWith('http') ? company.websiteUrl : `https://${company.websiteUrl}`} target="_blank" rel="noopener noreferrer">
                            {company.websiteUrl.replace(/^https?:\/\//, '')}
                          </WebsiteLink>
                          </IconText>
                        )}
                    
                    </MetaRow>
                    <br></br>
                    {/* Unified action/document row */}
                    <ActionRow>
                      {/* Document Link with Icon */}
                      {typeof company.docPaths === 'string' && company.docPaths.trim() !== '' && (
                        <>
                          {company.docPaths.toLowerCase().endsWith('.pdf') ? <PdfIcon /> : (company.docPaths.toLowerCase().endsWith('.doc') || company.docPaths.toLowerCase().endsWith('.docx')) ? <DocIcon /> : null}
                          <DocLink href={company.docPaths} target="_blank" rel="noopener noreferrer">
                            {company.companyName + ' Knowledge Base'}
                          </DocLink>
                        </>
                      )}
                      {/* Upload Button (if no doc) */}
                      {company.docPaths == null && (
                        <UploadButton 
                          onClick={() => handleUploadKB(company._id)}
                          disabled={!userSubscription}
                          title={!userSubscription ? 'Active subscription required to upload knowledge base' : ''}
                        >
                          Upload Knowledge Base
                        </UploadButton>
                      )}
                      {/* Change Document Button (if doc exists) */}
                      {typeof company.docPaths === 'string' && company.docPaths.trim() !== '' && (
                        <ChangeDocButton 
                          onClick={() => handleUploadKB(company._id)}
                          disabled={!userSubscription}
                          title={!userSubscription ? 'Active subscription required to change documents' : ''}
                        >
                          Change Document
                        </ChangeDocButton>
                      )}
                      {/* Chat Icon Button (if doc and chatUrl exist) */}
                     
                    </ActionRow>
                   
                  </CompanyCard>
                ))
              )}
            </CompanyListWrapper>
          </ContentCard>

          <ContentCard>
            <CardTitle>Account Information</CardTitle>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                Full Name
              </div>
              <div style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                {user?.fullname || 'Not provided'}
              </div>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                Email Address
              </div>
              <div style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                {user?.email || 'Not provided'}
              </div>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                User ID
              </div>
              <div style={{ fontSize: '12px', fontFamily: 'monospace', color: '#6b7280' }}>
                {user?.userId || 'Not available'}
              </div>
            </div>
            
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                Role
              </div>
              <div style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
              </div>
            </div>
            
            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                Subscription Status 
              </div>
              {loadingSubscription ? (
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Loading...</div>
              ) : subscriptionError ? (
                <div style={{ fontSize: '14px', color: '#ef4444' }}>{subscriptionError}</div>
              ) : userSubscription ? (
                <div>
                  {userSubscription.subscriptionPlanId && (
                    <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', color: '#111827', marginBottom: '4px' }}>
                       {userSubscription.subscriptionPlanId.subscriptionPlanName || 'N/A'}
                    </div>
                  )}
                 
                  {userSubscription.createdAt && (
                    <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', color: '#111827', marginBottom: '4px' }}>
                      Ends: {new Date(userSubscription.subscriptionEndDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ fontSize: '14px', color: '#6b7280' }}>No active subscription</div>
              )}
              
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <UpgradeSubscriptionButton onClick={handleUpgradeSubscription}>
                  {userSubscription ? 'Upgrade Subscription' : 'Get Subscription'}
                </UpgradeSubscriptionButton>
                
              </div>
            </div>
          </ContentCard>
        </ContentGrid>

      </DashboardContainer>
    </DashboardLayout>
  );
};

export default DashboardPage; 