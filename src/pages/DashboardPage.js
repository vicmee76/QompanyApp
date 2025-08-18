import React, { useEffect } from 'react';
import styled from 'styled-components';
import authService from '../api/AuthService';
import { useNavigate, useLocation } from 'react-router-dom';
import companyService from '../api/CompanyService';
import { FaComments } from 'react-icons/fa';
import chatService from '../api/ChatService';
import UserSubscriptionService from '../api/UserSubscriptionService';
import { checkAuthAndRedirect } from '../utils/authUtils';
import Modal from '../components/ui/Modal';
import Snackbar from '../components/ui/Snackbar';
import Container from '../components/ui/Container';
// Simple icon components for meta row
const GlobeIcon = () => <span role="img" aria-label="globe">🌍</span>;
const UserIcon = () => <span role="img" aria-label="user">👤</span>;

const CompanyListWrapper = styled.div`
  padding: 8px 0;
  font-family: 'Inter', sans-serif;
  box-sizing: border-box;
  width: 100%;
  
  @media (max-width: 768px) {
    padding: 6px 0;
  }
  
  @media (max-width: 480px) {
    padding: 4px 0;
  }
`;

const UploadButton = styled.button`
  margin-top: 12px;
  background: ${props => props.disabled ? '#9ca3af' : '#3B82F6'};
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: background 0.2s;
  min-height: 32px;
  
  &:hover {
    background: ${props => props.disabled ? '#9ca3af' : '#2563eb'};
  }
  
  @media (max-width: 768px) {
    padding: 6px 14px;
    font-size: 12px;
    min-height: 30px;
  }
  
  @media (max-width: 480px) {
    padding: 5px 12px;
    font-size: 11px;
    min-height: 28px;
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
  
  @media (max-width: 768px) {
    padding: 14px;
    margin-bottom: 24px;
    border-radius: 10px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
    margin-bottom: 20px;
    border-radius: 8px;
  }
  
  @media (max-width: 360px) {
    padding: 10px;
    margin-bottom: 16px;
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
  
  @media (max-width: 600px) {
    font-size: 12px;
    padding: 4px 8px;
  }
  
  @media (max-width: 480px) {
    font-size: 11px;
    padding: 3px 6px;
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
  word-wrap: break-word;
  line-height: 1.3;
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
    line-height: 1.25;
  }
  
  @media (max-width: 360px) {
    font-size: 13px;
  }
`;


const MetaRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  font-size: 13px;
  color: #4B5563;
  margin-top: 10px;
  
  @media (max-width: 768px) {
    gap: 10px;
    font-size: 12px;
    margin-top: 8px;
  }
  
  @media (max-width: 480px) {
    gap: 8px;
    font-size: 11px;
    margin-top: 6px;
  }
  
  @media (max-width: 360px) {
    gap: 6px;
    font-size: 10px;
  }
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

const DocumentLinkGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  
  @media (max-width: 600px) {
    align-self: flex-start;
    margin-bottom: 8px;
  }
  
  @media (max-width: 480px) {
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 6px;
  }
`;

const WelcomeRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    gap: 20px;
    margin-bottom: 20px;
  }
  
  @media (max-width: 480px) {
    gap: 16px;
    margin-bottom: 16px;
  }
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
  
  @media (max-width: 768px) {
    padding: 24px;
    gap: 20px;
  }
  
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    padding: 20px 16px;
  }
  
  @media (max-width: 480px) {
    padding: 18px 12px;
    gap: 14px;
  }
  
  @media (max-width: 360px) {
    padding: 16px 10px;
    gap: 12px;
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
  
  @media (max-width: 768px) {
    font-size: 22px;
    margin-bottom: 6px;
  }
  
  @media (max-width: 480px) {
    font-size: 20px;
    margin-bottom: 4px;
  }
  
  @media (max-width: 360px) {
    font-size: 18px;
  }
`;

const WelcomeSubtitle = styled.p`
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
  line-height: 1.5;
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
    line-height: 1.4;
  }
  
  @media (max-width: 360px) {
    font-size: 13px;
  }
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
  
  &:hover {
    background-color: ${props => props.disabled ? '#9ca3af' : 'rgb(20, 38, 69)'};
  }
  
  @media (max-width: 768px) {
    height: 44px;
    font-size: 15px;
    padding: 0 24px;
  }
  
  @media (max-width: 600px) {
    margin-left: 0;
    width: 100%;
    max-width: 320px;
    height: 42px;
    font-size: 14px;
    padding: 0 20px;
  }
`;


const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 24px;
  box-sizing: border-box;
  width: 100%;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  @media (max-width: 768px) {
    gap: 16px;
  }
  
  @media (max-width: 480px) {
    gap: 12px;
  }
`;

const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  box-sizing: border-box;
  width: 100%;
  
  @media (max-width: 768px) {
    padding: 24px;
    margin-bottom: 20px;
    border-radius: 10px;
  }
  
  @media (max-width: 480px) {
    padding: 20px;
    margin-bottom: 16px;
    border-radius: 8px;
  }
  
  @media (max-width: 360px) {
    padding: 16px;
    margin-bottom: 12px;
  }
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    font-size: 17px;
    margin-bottom: 14px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
    margin-bottom: 12px;
  }
  
  @media (max-width: 360px) {
    font-size: 15px;
    margin-bottom: 10px;
  }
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
  
  @media (max-width: 480px) {
    font-size: 16px;
    margin: 0 0 6px 0;
  }
  
  @media (max-width: 360px) {
    font-size: 15px;
    margin: 0 0 4px 0;
  }
`;

const EmptyStateMessage = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 24px 0;
  line-height: 1.5;
  max-width: 400px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 13px;
    margin-bottom: 20px;
    max-width: 350px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
    margin-bottom: 16px;
    max-width: 300px;
    line-height: 1.4;
  }
  
  @media (max-width: 360px) {
    font-size: 11px;
    margin-bottom: 14px;
    max-width: 250px;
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
  min-height: 48px;
  
  &:hover {
    background: ${props => props.disabled ? '#9ca3af' : 'rgb(20, 38, 69)'};
    transform: ${props => props.disabled ? 'none' : 'translateY(-1px)'};
  }
  
  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 13px;
    min-height: 44px;
  }
  
  @media (max-width: 480px) {
    padding: 8px 16px;
    font-size: 12px;
    min-height: 42px;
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

const EditIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const ChangeDocIcon = styled.button`
  margin-left: 8px;
  background: transparent;
  border: none;
  padding: 4px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  vertical-align: middle;
  flex-shrink: 0;
  
  &:hover {
    background: ${props => props.disabled ? 'transparent' : 'rgba(0, 0, 0, 0.05)'};
    transform: ${props => props.disabled ? 'none' : 'scale(1.1)'};
  }
  
  &:disabled {
    opacity: 0.4;
  }
  
  @media (max-width: 600px) {
    margin-left: 6px;
    padding: 6px;
    min-height: 28px;
    min-width: 28px;
  }
  
  @media (max-width: 480px) {
    margin-left: 4px;
    padding: 4px;
    min-height: 26px;
    min-width: 26px;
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
  
  @media (max-width: 600px) {
    margin-left: 0;
    width: 30px;
    height: 26px;
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    width: 28px;
    height: 24px;
    font-size: 13px;
  }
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
  min-height: 32px;
  
  &:hover {
    background: rgb(20, 38, 69);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 6px 14px;
    font-size: 12px;
    min-height: 30px;
  }
  
  @media (max-width: 480px) {
    padding: 5px 12px;
    font-size: 11px;
    min-height: 28px;
  }
`;

const CancelSubscriptionButton = styled.button`
  background: #ef4444;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 12px;
  min-height: 32px;
  
  &:hover {
    background: #dc2626;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 6px 14px;
    font-size: 12px;
    min-height: 30px;
  }
  
  @media (max-width: 480px) {
    padding: 5px 12px;
    font-size: 11px;
    min-height: 28px;
  }
`;

const SubscriptionBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  margin-top: 12px;
  
  ${props => {
    if (props.status === 'cancelled') {
      return `
        background: #fef2f2;
        color: #dc2626;
        border: 1px solid #fecaca;
      `;
    } else if (props.status === 'active') {
      return `
        background: #f0fdf4;
        color: #16a34a;
        border: 1px solid #bbf7d0;
      `;
    } else {
      return `
        background: #f3f4f6;
        color: #6b7280;
        border: 1px solid #d1d5db;
      `;
    }
  }}
`;

const BadgeIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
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
    display: none; /* Hide in title row on mobile */
  }
`;

const MobileChatActionsRow = styled.div`
  display: none;
  
  @media (max-width: 600px) {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
    padding-left: 0;
  }
  
  @media (max-width: 480px) {
    gap: 6px;
    margin-top: 6px;
  }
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

const SkeletonCompanyCard = styled.div`
  border-radius: 12px;
  border: 1px solid #D1D5DB;
  background: #FFFFFF;
  padding: 16px;
  margin-bottom: 30px;
  
  @media (max-width: 768px) {
    padding: 14px;
    margin-bottom: 24px;
    border-radius: 10px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
    margin-bottom: 20px;
    border-radius: 8px;
  }
`;

const SkeletonTitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`;

const SkeletonCompanyName = styled(SkeletonPulse)`
  height: 20px;
  width: 60%;
`;

const SkeletonChatCount = styled(SkeletonPulse)`
  height: 28px;
  width: 80px;
  border-radius: 8px;
`;

const SkeletonMetaRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 10px;
  
  @media (max-width: 768px) {
    gap: 10px;
  }
  
  @media (max-width: 480px) {
    gap: 8px;
  }
`;

const SkeletonMetaItem = styled(SkeletonPulse)`
  height: 16px;
  width: 80px;
`;

const SkeletonActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
`;

const SkeletonUploadButton = styled(SkeletonPulse)`
  height: 32px;
  width: 150px;
  border-radius: 6px;
`;

const SkeletonAccountInfo = styled.div`
  margin-bottom: 16px;
`;

const SkeletonLabel = styled(SkeletonPulse)`
  height: 12px;
  width: 80px;
  margin-bottom: 4px;
`;

const SkeletonValue = styled(SkeletonPulse)`
  height: 16px;
  width: 100%;
`;

const SkeletonSubscriptionInfo = styled.div`
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
`;

const SkeletonSubscriptionButton = styled(SkeletonPulse)`
  height: 32px;
  width: 120px;
  border-radius: 6px;
  margin-top: 12px;
`;

const CompanySkeleton = () => (
  <SkeletonCompanyCard>
    <SkeletonTitleRow>
      <SkeletonCompanyName />
      <SkeletonChatCount />
    </SkeletonTitleRow>
    
    <SkeletonMetaRow>
      <SkeletonMetaItem />
      <SkeletonMetaItem />
      <SkeletonMetaItem />
    </SkeletonMetaRow>
    
    <SkeletonActionRow>
      <SkeletonUploadButton />
    </SkeletonActionRow>
  </SkeletonCompanyCard>
);

const AccountInfoSkeleton = () => (
  <>
    <SkeletonAccountInfo>
      <SkeletonLabel />
      <SkeletonValue />
    </SkeletonAccountInfo>
    
    <SkeletonAccountInfo>
      <SkeletonLabel />
      <SkeletonValue />
    </SkeletonAccountInfo>
    
    <SkeletonAccountInfo>
      <SkeletonLabel />
      <SkeletonValue />
    </SkeletonAccountInfo>
    
    <SkeletonAccountInfo>
      <SkeletonLabel />
      <SkeletonValue />
    </SkeletonAccountInfo>
    
    <SkeletonSubscriptionInfo>
      <SkeletonLabel />
      <SkeletonValue />
      <SkeletonSubscriptionButton />
    </SkeletonSubscriptionInfo>
  </>
);

const PageContainer = styled.div`
  padding-top: 30px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
  
  @media (max-width: 768px) {
    padding-top: 24px;
  }
  
  @media (max-width: 480px) {
    padding-top: 20px;
  }
`;

const DashboardPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    document.title = 'Qompany - Dashboard';
  }, []);

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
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
  const [cancellingSubscription, setCancellingSubscription] = React.useState(false);
  const [showCancelModal, setShowCancelModal] = React.useState(false);
  const [snackbar, setSnackbar] = React.useState({ show: false, message: '', type: 'info' });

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

  // Helper function to check if user has a free plan
  const isFreePlan = () => {
    if (!userSubscription || !userSubscription.subscriptionPlanId) {
      return false;
    }
    
    const planName = userSubscription.subscriptionPlanId.subscriptionPlanName?.toLowerCase() || '';
    const planPrice = userSubscription.subscriptionPlanId.price || 0;
    
    // Check if plan is free by name or price
    return planName.includes('free') || planPrice === 0;
  };

  const handleUploadKB = (companyId) => {
    navigate(`/upload-knowledge-base/${companyId}`);
  };

  const handleUpgradeSubscription = () => {
    navigate('/upgrade-plan');
  };

  const handleCancelSubscription = () => {
    if (!userSubscription || !user?.userId) return;
    setShowCancelModal(true);
  };

  const confirmCancelSubscription = async () => {
    setCancellingSubscription(true);
    try {
      const userSubscriptionService = new UserSubscriptionService();
      const response = await userSubscriptionService.cancelUserSubscription(user?.userId); 
      
      if (response.ok) {
        // Update subscription to cancelled
        setUserSubscription(prev => prev ? { ...prev, isCancelled: true } : null);
        setShowCancelModal(false);
        setSnackbar({ 
          show: true, 
          message: 'Your subscription has been cancelled successfully. We will send you an email with the details.', 
          type: 'success' 
        });
      } else {
        setSnackbar({ 
          show: true, 
          message: 'Failed to cancel subscription. Please try again or contact support.', 
          type: 'error' 
        });
      }
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      setSnackbar({ 
        show: true, 
        message: 'An error occurred while cancelling your subscription. Please try again.', 
        type: 'error' 
      });
    } finally {
      setCancellingSubscription(false);
    }
  };

  const handleCancelModalClose = () => {
    if (!cancellingSubscription) {
      setShowCancelModal(false);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar(prev => ({ ...prev, show: false }));
  };

  return (
    <PageContainer>
      <Container>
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
                <>
                  <CompanySkeleton />
                  <CompanySkeleton />
                  <CompanySkeleton />
                </>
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
                      {/* Document Link with Icon and Edit Button */}
                      {typeof company.docPaths === 'string' && company.docPaths.trim() !== '' && (
                        <DocumentLinkGroup>
                          {company.docPaths.toLowerCase().endsWith('.pdf') ? <PdfIcon /> : (company.docPaths.toLowerCase().endsWith('.doc') || company.docPaths.toLowerCase().endsWith('.docx')) ? <DocIcon /> : null}
                          <DocLink href={company.docPaths} target="_blank" rel="noopener noreferrer">
                            {company.companyName + ' Knowledge Base'}
                          </DocLink>
                          <ChangeDocIcon 
                            onClick={() => handleUploadKB(company._id)}
                            disabled={!userSubscription}
                            title={!userSubscription ? 'Active subscription required to change documents' : 'Change Document'}
                          >
                            <EditIcon size={18} color={!userSubscription ? '#9ca3af' : 'rgb(20, 38, 69)'} />
                          </ChangeDocIcon>
                        </DocumentLinkGroup>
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
                    </ActionRow>
                    
                    {/* Mobile Chat Actions - shown below DocumentLinkGroup on mobile */}
                    <MobileChatActionsRow>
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
                    </MobileChatActionsRow>
                   
                  </CompanyCard>
                ))
              )}
            </CompanyListWrapper>
          </ContentCard>

          <ContentCard>
            <CardTitle>Account Information</CardTitle>
            {loadingSubscription ? (
              <AccountInfoSkeleton />
            ) : (
              <>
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
{/*                 
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                    User ID
                  </div>
                  <div style={{ fontSize: '12px', fontFamily: 'monospace', color: '#6b7280' }}>
                    {user?.userId || 'Not available'}
                  </div>
                </div> */}
                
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
                  {subscriptionError ? (
                    <div style={{ fontSize: '14px', color: '#ef4444' }}>{subscriptionError}</div>
                  ) : userSubscription ? (
                    <div>
                      {userSubscription.subscriptionPlanId && (
                        <div style={{ fontSize: '12px', fontWeight: '500', color: '#111827', marginBottom: '4px' }}>
                           {userSubscription.subscriptionPlanId.subscriptionPlanName || 'N/A'}
                        </div>
                      )}
                      {userSubscription.isCancelled ? (
                        <div style={{ fontSize: '12px', fontWeight: '500', color: '#dc2626', marginBottom: '4px' }}>
                          Ends: {new Date(userSubscription.subscriptionEndDate).toLocaleDateString()}
                        </div>
                      ) : userSubscription.createdAt && (
                        <div style={{ fontSize: '12px', fontWeight: '500', color: '#111827', marginBottom: '4px' }}>
                          Ends: {new Date(userSubscription.subscriptionEndDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>No active subscription</div>
                  )}
                  
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    {userSubscription && userSubscription.isCancelled ? (
                      <SubscriptionBadge status="cancelled">
                        <BadgeIcon>⚠️</BadgeIcon>
                        Subscription Cancelled
                      </SubscriptionBadge>
                    ) : userSubscription && !userSubscription.isCancelled && !isFreePlan() ? (
                      <CancelSubscriptionButton 
                        onClick={handleCancelSubscription}
                        disabled={cancellingSubscription}
                      >
                        {cancellingSubscription ? 'Cancelling...' : 'Cancel Subscription'}
                      </CancelSubscriptionButton>
                    ) : (
                      <UpgradeSubscriptionButton 
                        onClick={handleUpgradeSubscription}
                        disabled={loadingSubscription}
                      >
                        {loadingSubscription ? 'Loading...' : 
                         !userSubscription ? 'Get Subscription' :
                         isFreePlan() ? 'Upgrade Subscription' : 'Upgrade Subscription'}
                      </UpgradeSubscriptionButton>
                    )}
                  </div>
                </div>
              </>
            )}
          </ContentCard>
        </ContentGrid>

      {/* Cancel Subscription Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={handleCancelModalClose}
        title="Cancel Subscription"
        description="Are you sure you want to cancel your subscription?"
        onConfirm={confirmCancelSubscription}
        onCancel={handleCancelModalClose}
        confirmText="Yes, Cancel"
        cancelText="Keep Subscription"
        isLoading={cancellingSubscription}
        showCloseButton={!cancellingSubscription}
      >
        <div style={{ margin: '16px 0' }}>
          <p style={{ 
            color: '#ef4444', 
            fontSize: '14px', 
            lineHeight: '1.5',
            margin: '0 0 12px 0',
            fontWeight: '500'
          }}>
            ⚠️ This action cannot be undone
          </p>
          <p style={{ 
            color: '#6b7280', 
            fontSize: '14px', 
            lineHeight: '1.5',
            margin: '0'
          }}>
            You will lose access to premium features at the end of your current billing period.
          </p>
        </div>
        
      </Modal>

      {/* Snackbar for notifications */}
      <Snackbar
        message={snackbar.message}
        type={snackbar.type}
        isVisible={snackbar.show}
        onClose={handleSnackbarClose}
        autoHideDuration={5000}
      />
      </Container>
    </PageContainer>
  );
};

export default DashboardPage; 