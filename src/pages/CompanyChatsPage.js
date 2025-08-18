import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import chatService from '../api/ChatService';
import companyService from '../api/CompanyService';
import UserSubscriptionService from '../api/UserSubscriptionService';
import './CompanyChatsPage.css';
import styled from 'styled-components';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import authService from '../api/AuthService';
import { checkAuthAndRedirect } from '../utils/authUtils';

// Custom wide container for Company Chats page
const CompanyChatsContainer = styled.div`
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

// Custom Company Chats Layout that bypasses Container width constraint
const CompanyChatsLayout = styled.div`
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

const PAGE_SIZE = 10;

const WelcomeRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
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
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
`;

const WelcomeSubtitle = styled.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
`;

const ChatsHeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  @media (max-width: 480px) {
    gap: 8px;
  }
`;

const SubscriptionInfo = styled.div`
  background: rgb(20, 38, 69);
  color: lightgray;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #e9ecef;
  font-size: 15px;
  min-width: fit-content;
  
  @media (max-width: 768px) {
    font-size: 14px;
    padding: 6px 10px;
  }
  
  @media (max-width: 480px) {
    font-size: 13px;
    padding: 5px 8px;
  }
`;

const TotalChatsInfo = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: rgb(50, 51, 52);
  letter-spacing: 0.2px;
  white-space: nowrap;
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
  }
`;



const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 24px;
  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 992px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const CardEmpty = styled.div`
  grid-column: 1/-1;
  text-align: center;
  color: #888;
  font-size: 17px;
  padding: 32px;
  background: #f8fafc;
  border-radius: 20px;
`;

const ChatCardWrapper = styled.div`
  padding: 24px;
  border-radius: 20px;
  border: 1px solid rgb(141, 195, 253);
  background: #fff;
  box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  font-family: 'Satoshi', sans-serif;
  display: flex;
  flex-direction: column;
  min-height: 220px;
  justify-content: space-between;
  &:hover {
    cursor: pointer;
    box-shadow: 0 8px 32px rgba(8, 129, 255, 0.18), 0 2px 12px rgba(0,0,0,0.07);
    transform: translateY(-8px) scale(1.035);
  }
`;

const CardCategory = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #0881ff;
  letter-spacing: 1px;
  text-transform: uppercase;
  opacity: 0.6;
  margin-bottom: 10px;
`;
const CardTitle = styled.div`
  font-size: 14px;
  color: #222;
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const CardFooterLabel = styled.div`
  font-size: 12px;
  opacity: 0.7;
`;
const CardFooterValue = styled.div`
  font-size: 14px;
`;
const CardButton = styled.button`
  background-color:rgb(20, 38, 69);;
  color: #fff;
  border: none;
  border-radius: 8px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 8px;
  cursor: pointer;
`;

const PaginationRow = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 32px;
  gap: 12px;
`;
const PaginationButton = styled.button`
  padding: 8px 24px;
  border-radius: 24px;
  border: none;
  background: #0881ff;
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  box-shadow: 0 2px 8px rgba(8, 129, 255, 0.08);
  transition: background 0.2s, box-shadow 0.2s, color 0.2s;
  margin: 0 4px;
  outline: none;
  &:hover:not(:disabled) {
    background: #005ecb;
    color: #fff;
    box-shadow: 0 4px 16px rgba(8, 129, 255, 0.15);
    cursor: pointer;
  }
  &:disabled {
    background: #e5e7eb;
    color: #aaa;
    cursor: not-allowed;
    box-shadow: none;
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
    <CrumbCurrent>Company Questions</CrumbCurrent>
  </BreadcrumbsWrapper>
);

// Heading section component
const HeadingSection = ({ companyName }) => (
  <WelcomeRow>
    <WelcomeSection>
      <WelcomeText>
        <WelcomeTitle>{companyName ? `${companyName} Questions` : 'Loading...'}</WelcomeTitle>
        <WelcomeSubtitle>See what users are asking about your company. Questions are ordered by latest.</WelcomeSubtitle>
      </WelcomeText>
      <Breadcrumbs />
    </WelcomeSection>
  </WelcomeRow>
);

// Add color palette for card backgrounds
const CARD_COLORS = [
  '#F8FAFC', // light blue-gray
  '#FDF6F0', // light orange
  '#F0F7FD', // light blue
  '#F6F8F0', // light green
];

// Add styled components for filter bar
const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
  align-items: center;
  @media (max-width: 600px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 10px;
    justify-items: stretch;
  }
`;
const FilterButton = styled.button`
  padding: 7px 18px;
  border-radius: 20px;
  border: none;
  background: ${({ active }) => (active ? '#0881ff' : '#f3f4f6')};
  color: ${({ active }) => (active ? '#fff' : '#222')};
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.18s, color 0.18s;
  &:hover {
    background: #005ecb;
    color: #fff;
  }
`;

// Add styled component for filter card
const FilterCard = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(8, 129, 255, 0.07);
  padding: 24px 20px 18px 20px;
  margin-bottom: 32px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;
const FilterCardTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #222;
  margin-bottom: 14px;
`;

const FilterCardTitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
  margin-bottom: 14px;
`;
const ArrowIcon = styled.span`
  margin-left: 8px;
  font-size: 16px;
  transition: transform 0.2s;
  display: flex;
  align-items: center;
  ${({ open }) => open ? 'transform: rotate(0deg);' : 'transform: rotate(-90deg);'}
`;

// Modal styles
const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.25);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const ModalContent = styled.div`
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(8, 129, 255, 0.18), 0 2px 12px rgba(0,0,0,0.07);
  padding: 36px 32px 28px 32px;
  min-width: 320px;
  width: 70%;
  max-width: 95vw;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  display: grid;
  grid-template-columns: 70% 30%;
  gap: 40px;
  @media (max-width: 600px) {
    width: 98vw;
    min-width: 0;
    padding: 20px 8px 16px 8px;
    display: block;
    grid-template-columns: none;
    gap: 0;
  }
`;
const ModalClose = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 22px;
  color: #888;
  cursor: pointer;
  &:hover { color: #111; }
`;
const ModalTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 18px;
`;
const ModalField = styled.div`
  margin-bottom: 12px;
`;
const ModalLabel = styled.div`
  font-size: 14px;
  color: #2563eb;
  margin-bottom: 2px;
`;
const ModalValue = styled.div`
  font-size: 15px;
  color: #222;
  word-break: break-word;
  margin-bottom: 10px;
  line-height: 2;
`;

// Add styled date input for custom range
const DateInput = styled.input`
  padding: 7px 12px;
  border-radius: 8px;
  border: 1.5px solid #e5e7eb;
  background: #f8fafc;
  font-size: 14px;
  color: #222;
  outline: none;
  margin: 0 4px;
  transition: border 0.18s, box-shadow 0.18s;
  &:focus {
    border: 1.5px solid #0881ff;
    box-shadow: 0 0 0 2px rgba(8, 129, 255, 0.08);
  }
`;

// Chat card component
const ChatCard = ({ chat, idx, onClick }) => {
  let responseTime = null;
  if (chat.sentAt && chat.receivedAt) {
    const sent = new Date(chat.sentAt).getTime();
    const received = new Date(chat.receivedAt).getTime();
    const diffMs = received - sent;
    if (!isNaN(diffMs) && diffMs >= 0) {
      responseTime = diffMs < 1000
        ? `${diffMs} ms`
        : `${(diffMs / 1000).toFixed(2)} s`;
    }
  }
  const bgColor = CARD_COLORS[idx % CARD_COLORS.length];
  return (
    <ChatCardWrapper style={{ background: bgColor }} onClick={() => onClick(chat)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <CardCategory>QUESTION</CardCategory>
        {responseTime && (
          <div style={{ fontSize: '12px', color: '#0881ff', minWidth: 80, textAlign: 'right' }}>
            {responseTime}
          </div>
        )}
      </div>
      <CardTitle>{chat.chatMessage}</CardTitle>
      <CardFooter>
        <div>
          <CardFooterLabel>Time</CardFooterLabel>
          <CardFooterValue>{chat.createdAt ? new Date(chat.createdAt).toLocaleString() : 'N/A'}</CardFooterValue>
        </div>
        <CardButton title="View details" tabIndex={-1} type="button">
          <svg width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M7.5 5l5 5-5 5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </CardButton>
      </CardFooter>
    </ChatCardWrapper>
  );
};

// Card grid component
const ChatsCardGrid = ({ chats, onCardClick }) => (
  <CardGrid>
    {chats.length === 0 ? (
      <CardEmpty>No questions found for this company.</CardEmpty>
    ) : (
      chats.map((chat, idx) => <ChatCard key={chat._id || idx} chat={chat} idx={idx} onClick={onCardClick} />)
    )}
  </CardGrid>
);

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

const SkeletonChatCard = styled.div`
  padding: 24px;
  border-radius: 20px;
  border: 1px solid rgb(141, 195, 253);
  background: #fff;
  box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  display: flex;
  flex-direction: column;
  min-height: 220px;
  justify-content: space-between;
`;

const SkeletonCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

const SkeletonCategory = styled(SkeletonPulse)`
  height: 12px;
  width: 60px;
  border-radius: 2px;
`;

const SkeletonResponseTime = styled(SkeletonPulse)`
  height: 12px;
  width: 50px;
  border-radius: 2px;
`;

const SkeletonTitle = styled(SkeletonPulse)`
  height: 16px;
  width: 100%;
  margin-bottom: 16px;
`;

const SkeletonCardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const SkeletonFooterInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const SkeletonFooterLabel = styled(SkeletonPulse)`
  height: 10px;
  width: 40px;
`;

const SkeletonFooterValue = styled(SkeletonPulse)`
  height: 14px;
  width: 80px;
`;

const SkeletonButton = styled(SkeletonPulse)`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  margin-left: 8px;
`;

const SkeletonFilterCard = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(8, 129, 255, 0.07);
  padding: 24px 20px 18px 20px;
  margin-bottom: 32px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const SkeletonFilterTitle = styled(SkeletonPulse)`
  height: 20px;
  width: 120px;
  margin-bottom: 14px;
`;

const SkeletonFilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
  align-items: center;
`;

const SkeletonFilterButton = styled(SkeletonPulse)`
  height: 32px;
  width: 80px;
  border-radius: 20px;
`;

const SkeletonHeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
`;

const SkeletonSubscriptionInfo = styled(SkeletonPulse)`
  height: 40px;
  width: 200px;
  border-radius: 6px;
`;

const SkeletonTotalChatsInfo = styled(SkeletonPulse)`
  height: 20px;
  width: 120px;
`;

const ChatCardSkeleton = () => (
  <SkeletonChatCard>
    <SkeletonCardHeader>
      <SkeletonCategory />
      <SkeletonResponseTime />
    </SkeletonCardHeader>
    
    <SkeletonTitle />
    <SkeletonTitle style={{ width: '80%' }} />
    <SkeletonTitle style={{ width: '60%' }} />
    
    <SkeletonCardFooter>
      <SkeletonFooterInfo>
        <SkeletonFooterLabel />
        <SkeletonFooterValue />
      </SkeletonFooterInfo>
      <SkeletonButton />
    </SkeletonCardFooter>
  </SkeletonChatCard>
);

const FilterSkeleton = () => (
  <SkeletonFilterCard>
    <SkeletonFilterTitle />
    <SkeletonFilterBar>
      <SkeletonFilterButton />
      <SkeletonFilterButton />
      <SkeletonFilterButton />
      <SkeletonFilterButton />
      <SkeletonFilterButton />
      <SkeletonFilterButton />
    </SkeletonFilterBar>
  </SkeletonFilterCard>
);

const HeaderSkeleton = () => (
  <SkeletonHeaderSection>
    <SkeletonSubscriptionInfo />
    <SkeletonTotalChatsInfo />
  </SkeletonHeaderSection>
);

// Helper to format text as HTML (basic)
function formatTextToHtml(text) {
  if (!text) return '';
  // Simple formatting: convert line breaks to <br>
  return text.replace(/\n/g, '<br>');
}

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Last 5 mins', value: '5m' },
  { label: 'Last 30 mins', value: '30m' },
  { label: 'Last 1 hour', value: '1h' },
  { label: 'Last 12 hours', value: '12h' },
  { label: 'Last 1 day', value: '1d' },
  { label: 'Last 4 days', value: '4d' },
  { label: 'Last 1 week', value: '1w' },
  { label: 'Last 1 month', value: '1mo' },
  { label: 'Last 3 months', value: '3mo' },
  { label: 'Last 6 months', value: '6mo' },
  { label: 'Custom', value: 'custom' },
];

const CompanyChatsPage = () => {
  const { companyId } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [chats, setChats] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [companyName, setCompanyName] = useState('');
  const [modalChat, setModalChat] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('');
  const [customRange, setCustomRange] = useState({ from: '', to: '' });
  const [filterOpen, setFilterOpen] = useState(false);
  const [userSubscription, setUserSubscription] = useState(null);
  const [loadingSubscription, setLoadingSubscription] = useState(true);

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  // Fetch user subscription
  useEffect(() => {
    const fetchUserSubscription = async () => {
      const user = authService.getUser();
      if (!user?.userId) {
        setLoadingSubscription(false);
        return;
      }

      try {
        const userSubscriptionService = new UserSubscriptionService();
        const response = await userSubscriptionService.getActiveUserSubscription(user.userId);

        if (response.ok && response.data.data) {
          const subscription = response.data.data;
          setUserSubscription(subscription);
        }
      } catch (err) {
        console.error('Error fetching user subscription:', err);
      } finally {
        setLoadingSubscription(false);
      }
    };

    fetchUserSubscription();
  }, []);
  // Function to get max question listing from subscription
  const getMaxQuestionListing = () => {
    return userSubscription?.subscriptionPlanId?.maxQuestionListing;
  };

  useEffect(() => {
    const fetchCompany = async () => {
      if (!companyId) return;
      try {
        const res = await companyService.getCompanyById(companyId);
        if (res.ok) {
          setCompanyName(res.data.companyName);
        }
         else {
          setCompanyName('Company');
        }
      } catch {
        setCompanyName('Company');
      }
    };
    fetchCompany();
  }, [companyId]);

  // Fetch chats when companyId, page, selectedFilter, or customRange changes
  useEffect(() => {
    const fetchChats = async () => {
      setLoading(true);
      setError('');

      let pageSize = PAGE_SIZE >= getMaxQuestionListing() ?  getMaxQuestionListing() : PAGE_SIZE;

      let options = { page: page, limit: pageSize };
      if (selectedFilter) {
        options.dateFilter = selectedFilter;
        if (selectedFilter === 'custom') {
          if (customRange.from) options.startDate = customRange.from;
          if (customRange.to) options.endDate = customRange.to;
        }
      }
      try {
        const res = await chatService.getCompanyChats(companyId, options);
      
        if (res.ok) {
          setChats(res.data?.chats || res.data || []);
          setTotal(res.data?.total || res.data?.count || (res.data?.chats ? res.data.chats.length : (res.data?.length || 0)));
        } else {
          setError(res.message || 'Failed to fetch chats.');
        }
      } catch (err) {
        setError('Network error.');
      } finally {
        setLoading(false);
      }
    };
    if (companyId) fetchChats();
  }, [companyId, page, selectedFilter, customRange]);

  

  const pageSize = PAGE_SIZE >= getMaxQuestionListing() ?  getMaxQuestionListing() : PAGE_SIZE;

  const totalPages = Math.max(1, Math.ceil(getMaxQuestionListing() / pageSize));

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => (p < totalPages ? p + 1 : p));

  // When filter changes, reset to page 1
  const handleFilterChange = (value) => {
    setSelectedFilter(value);
    setPage(1);
  };

 

  return (
    <CompanyChatsLayout isAdmin={authService.getUserRole() === 'admin'}>
      <CompanyChatsContainer>
        <HeadingSection companyName={companyName} />
        {loading ? (
          <FilterSkeleton />
        ) : (
          <FilterCard>
            <FilterCardTitleRow onClick={() => setFilterOpen(o => !o)}>
              <FilterCardTitle style={{ marginBottom: 0 }}>Filter Options</FilterCardTitle>
              <ArrowIcon open={filterOpen}>
                {filterOpen ? <FaChevronDown /> : <FaChevronUp />}
              </ArrowIcon>
            </FilterCardTitleRow>
            <br></br>
            {filterOpen && (
              <FilterBar>
                {FILTERS.map(f => (
                  <FilterButton
                    key={f.value}
                    active={selectedFilter === f.value}
                    onClick={() => handleFilterChange(f.value)}
                  >
                    {f.label}
                  </FilterButton>
                ))}
                {/* For custom range, show date pickers if selected */}
                {selectedFilter === 'custom' && (
                  <>
                    <DateInput
                      type="date"
                      value={customRange.from}
                      onChange={e => setCustomRange(r => ({ ...r, from: e.target.value }))}
                      style={{ marginLeft: 12, marginRight: 6 }}
                    />
                    <span style={{ fontWeight: 500, color: '#222' }}>to</span>
                    <DateInput
                      type="date"
                      value={customRange.to}
                      onChange={e => setCustomRange(r => ({ ...r, to: e.target.value }))}
                      style={{ marginLeft: 6 }}
                    />
                  </>
                )}
              </FilterBar>
            )}
          </FilterCard>
        )}
          <div className="container" style={{  margin: '0 auto', padding: 24 }}>
        {loading ? (
          <HeaderSkeleton />
        ) : (
          <ChatsHeaderSection>
            {userSubscription && (
              <SubscriptionInfo>
                <span style={{ fontWeight: '600', color: 'white' }}>
                  {userSubscription.subscriptionPlanId?.subscriptionPlanName} Plan
                </span>
                {' • '}
                Max Questions listing: {getMaxQuestionListing()}
              </SubscriptionInfo>
            )}
            <TotalChatsInfo>
              Total Chats: {total}
            </TotalChatsInfo>
          </ChatsHeaderSection>
        )}

      <br></br>
      
      {loading ? (
        <CardGrid>
          <ChatCardSkeleton />
          <ChatCardSkeleton />
          <ChatCardSkeleton />
          <ChatCardSkeleton />
          <ChatCardSkeleton />
          <ChatCardSkeleton />
        </CardGrid>
      ) : (
        <>
          {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
          {!error && <ChatsCardGrid chats={chats} onCardClick={setModalChat} />}
        </>
      )}
      <PaginationRow>
        <PaginationButton onClick={handlePrev} disabled={page === 1}>Previous</PaginationButton>
        <span style={{ fontSize: 15, fontWeight: 500 }}>Page {page} of {totalPages}</span>
        <PaginationButton onClick={handleNext} disabled={page === totalPages || chats.length < PAGE_SIZE}>Next</PaginationButton>
      </PaginationRow>
    </div>
      {modalChat && (
        <ModalOverlay onClick={() => setModalChat(null)}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <div style={{ gridColumn: '1/2' }}>
              <ModalTitle>Chat Details</ModalTitle>
              <ModalField>
                <ModalLabel>Question</ModalLabel>
                <ModalValue>{modalChat.chatMessage}</ModalValue>
              </ModalField>
              {modalChat.response && (
                <ModalField>
                  <ModalLabel>Response</ModalLabel>
                  <ModalValue as="div" style={{ padding: 0 }}>
                    <span
                      style={{ display: 'block', fontSize: 14, color: '#222' }}
                      dangerouslySetInnerHTML={{ __html: formatTextToHtml(modalChat.response) }}
                    />
                  </ModalValue>
                </ModalField>
              )}
            </div>
            <div className="modal-meta-col">
              <ModalTitle style={{ fontSize: 14, color: 'rgb(50, 51, 52)' }}> Logs</ModalTitle>
              <ModalField>
                <ModalLabel>Sent At</ModalLabel>
                <ModalValue>{modalChat.sentAt ? new Date(modalChat.sentAt).toLocaleString() : 'N/A'}</ModalValue>
              </ModalField>
              <ModalField>
                <ModalLabel>Received At</ModalLabel>
                <ModalValue>{modalChat.receivedAt ? new Date(modalChat.receivedAt).toLocaleString() : 'N/A'}</ModalValue>
              </ModalField>
              <ModalField>
                <ModalLabel>Response Time</ModalLabel>
                <ModalValue>{modalChat.sentAt && modalChat.receivedAt ? ((new Date(modalChat.receivedAt) - new Date(modalChat.sentAt)) < 1000 ? `${new Date(modalChat.receivedAt) - new Date(modalChat.sentAt)} ms` : `${((new Date(modalChat.receivedAt) - new Date(modalChat.sentAt))/1000).toFixed(2)} s`) : 'N/A'}</ModalValue>
              </ModalField>
              <ModalField>
                <ModalLabel>Session ID</ModalLabel>
                <ModalValue>{modalChat.sessionId || 'N/A'}</ModalValue>
              </ModalField>
              <ModalField>
                <ModalLabel>Chat ID</ModalLabel>
                <ModalValue>{modalChat._id || 'N/A'}</ModalValue>
              </ModalField>
            </div>
            <ModalClose onClick={() => setModalChat(null)} title="Close">&times;</ModalClose>
          </ModalContent>
        </ModalOverlay>
      )}
    </CompanyChatsContainer>
    </CompanyChatsLayout>
  );
};

export default CompanyChatsPage; 

// Responsive style for the right column in the modal
const modalMetaColStyle = `
  .modal-meta-col {
    grid-column: 2/3;
    align-self: flex-start;
    padding-left: 24px;
    border-left: 1.5px solid #f0f0f0;
  }
  @media (max-width: 600px) {
    .modal-meta-col {
      grid-column: auto;
      padding-left: 0;
      border-left: none;
      margin-top: 24px;
    }
  }
`;

// Inject the style into the document
if (typeof document !== 'undefined' && !document.getElementById('modal-meta-col-style')) {
  const style = document.createElement('style');
  style.id = 'modal-meta-col-style';
  style.innerHTML = modalMetaColStyle;
  document.head.appendChild(style);
} 