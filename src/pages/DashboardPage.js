import React, { useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/layout/Header';
import authService from '../api/AuthService';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import companyService from '../api/CompanyService';
// Simple icon components for meta row
const BuildingIcon = () => <span role="img" aria-label="building">🏢</span>;
const GlobeIcon = () => <span role="img" aria-label="globe">🌍</span>;
const UserIcon = () => <span role="img" aria-label="user">👤</span>;
const LayersIcon = () => <span role="img" aria-label="layers">🗂️</span>;
const LinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" style={{ marginLeft: 2, verticalAlign: 'middle' }}>
    <path d="M7.5 12.5L12.5 7.5" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M11.25 6.25H14.5C15.1904 6.25 15.75 6.80964 15.75 7.5V14.5C15.75 15.1904 15.1904 15.75 14.5 15.75H7.5C6.80964 15.75 6.25 15.1904 6.25 14.5V11.25" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const CompanyListWrapper = styled.div`
  padding: 16px;
  font-family: 'Inter', sans-serif;
`;

const UploadButton = styled.button`
  margin-top: 8px;
  background: #3B82F6;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 500;
  height: 28px;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #2563eb;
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

const ChatUrl = styled.a`
  color: #059669;
  text-decoration: underline;
  font-size: 13px;
  margin-left: 6px;
  &:hover {
    color: #047857;
  }
`;

// Dynamic border color: gray if docPaths is null, green if not
const getBorderColor = (docPaths) => (docPaths == null ? '#D1D5DB' : '#10B981');

const CompanyCard = styled.div`
  border-radius: 12px;
  border: 2px solid ${({ docPaths }) => getBorderColor(docPaths)};
  background: #FFFFFF;
  padding: 16px;
  margin-bottom: 16px;
  transition: box-shadow 0.2s, background 0.2s, border-color 0.2s;
  &:hover {
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    background: #F1F9FF;
  }
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CompanyId = styled.span`
  font-size: 12px;
  color: #6B7280;
  margin-right: 8px;
`;

const CompanyName = styled.span`
  font-weight: bold;
  font-size: 16px;
  color: #111827;
`;

const StatusBadge = styled.span`
  display: inline-block;
  border-radius: 999px;
  padding: 2px 12px;
  font-size: 12px;
  font-weight: 500;
  background: ${({ isActive }) => isActive ? '#E5F9F1' : '#F3F4F6'};
  color: ${({ isActive }) => isActive ? '#10B981' : '#6B7280'};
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

const DashboardContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  max-width: 1440px;
  margin: 0 auto;
`;

const MainContent = styled.main`
  flex: 1;
  padding: 24px;
  width: 100%;
  margin: 0 auto;
`;

const WelcomeRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
`;

const WelcomeSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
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
  background-color: rgb(8, 129, 255);
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  border: none;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(8, 129, 255, 0.08);
  transition: background 0.2s;
  margin-left: 32px;
  @media (max-width: 600px) {
    margin-left: 0;
    width: 100%;
    max-width: 320px;
  }
  &:hover {
    background-color: rgb(20, 38, 69);
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 24px;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-left: 4px solid ${props => props.color || '#3b82f6'};
`;

const StatTitle = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 4px;
`;

const StatChange = styled.div`
  font-size: 14px;
  color: ${props => props.positive ? '#10b981' : '#ef4444'};
  display: flex;
  align-items: center;
  gap: 4px;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
  
  &:last-child {
    border-bottom: none;
  }
`;

const ActivityIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${props => props.color || '#e5e7eb'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityTitle = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin-bottom: 2px;
`;

const ActivityTime = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

const DocTable = styled.table`
  width: 100%;
  margin-top: 10px;
  border-collapse: collapse;
  background: #F9FAFB;
`;

const DocRow = styled.tr`
  border-bottom: 1px solid #E5E7EB;
`;

const DocCell = styled.td`
  padding: 6px 8px;
  font-size: 13px;
  color: #374151;
`;

const DocLink = styled.a`
  color: #2563eb;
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
  background: #F3F4F6;
  color: #2563eb;
  border: none;
  border-radius: 6px;
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #E0E7EF;
    color: #1d4ed8;
  }
`;

const DashboardPage = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = 'Qompany - Dashboard';
  }, []);

  const user = authService.getUser();
  const userDisplayName = authService.getUserDisplayName();
  const userRole = authService.getUserRole();

  const [companies, setCompanies] = React.useState([]);
  const [loadingCompanies, setLoadingCompanies] = React.useState(true);
  const [companiesError, setCompaniesError] = React.useState('');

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
          setCompaniesError('Failed to fetch companies.');
        }
      } catch (err) {
        setCompaniesError('Network error. Please try again.');
      } finally {
        setLoadingCompanies(false);
      }
    };
    fetchCompanies();
  }, [user?.userId]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const handleUploadKB = (companyId) => {
    navigate(`/upload-knowledge-base/${companyId}`);
  };

  return (
    <DashboardContainer>
      <Header />
      <MainContent>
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
            <CreateCompanyButton onClick={() => navigate('/create-company')}>
              + Create Company
            </CreateCompanyButton>
          </WelcomeSection>
        </WelcomeRow>
        {/* ...rest of dashboard content... */}
        <ContentGrid>
          <ContentCard>
            <CardTitle>My Companies</CardTitle>
            <CompanyListWrapper>
              {loadingCompanies ? (
                <div>Loading companies...</div>
              ) : companiesError ? (
                <div style={{ color: 'red' }}>{companiesError}</div>
              ) : companies.length === 0 ? (
                <div>You have no companies yet.</div>
              ) : (
                companies.map((company, idx) => (
                  <CompanyCard key={company._id || idx} docPaths={company.docPaths}>
                    <TitleRow>
                      <div>
                        <CompanyName>{company.companyName || company.name || 'Unnamed Company'}</CompanyName>
                      </div>
                      <StatusBadge isActive={company.isActive}>
                        {company.isActive ? 'Active' : 'Not Active'}
                      </StatusBadge>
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
                    
                      {company.chatUrl && (
                        <ChatUrl href={company.chatUrl} target="_blank" rel="noopener noreferrer">Chat</ChatUrl>
                      )}
                    </MetaRow>
                    <br></br>
                    {company.docPaths == null && (
                      <UploadButton onClick={() => handleUploadKB(company._id)}>
                        Upload Knowledge Base
                      </UploadButton>
                    )}
                    {/* Document Table */}
                    {(() => {
                      try {
                        if (typeof company.docPaths === 'string' && company.docPaths.trim() !== '') {
                          const isPdf = company.docPaths.toLowerCase().endsWith('.pdf');
                          const isDoc = company.docPaths.toLowerCase().endsWith('.doc') || company.docPaths.toLowerCase().endsWith('.docx');
                          return (
                            <DocTable>
                              <tbody>
                                <DocRow>
                                  <DocCell style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <div>
                                      {isPdf ? <PdfIcon /> : isDoc ? <DocIcon /> : null}
                                      <DocLink href={company.docPaths} target="_blank" rel="noopener noreferrer">
                                        {company.companyName + ' Knowledge Base'}
                                      </DocLink>
                                    </div>
                                    <ChangeDocButton onClick={() => handleUploadKB(company._id)}>
                                      Change Document
                                    </ChangeDocButton>
                                  </DocCell>
                                </DocRow>
                              </tbody>
                            </DocTable>
                          );
                        }
                        return null;
                      } catch (err) {
                        return <div style={{ color: 'red', fontSize: 12 }}>Error loading document link</div>;
                      }
                    })()}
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
          </ContentCard>
        </ContentGrid>
      </MainContent>
      <Footer />
    </DashboardContainer>
  );
};

export default DashboardPage; 