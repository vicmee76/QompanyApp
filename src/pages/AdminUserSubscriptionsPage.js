import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';
import UserSubscriptionService from '../api/UserSubscriptionService';
import SubscriptionPlanService from '../api/SubscriptionPlanService';
import userService from '../api/UserService';

const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`;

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
    <CrumbCurrent>User Subscriptions</CrumbCurrent>
  </BreadcrumbsWrapper>
);



// Table Styles
const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    display: block;
    border: none;
    margin-top: 16px;
    
    thead {
      display: none;
    }
    
    tbody {
      display: block;
    }
    
    tr {
      display: block;
      margin-bottom: 16px;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      background: white;
    }
  }
`;

const TableHeader = styled.th`
  padding: 16px;
  text-align: left;
  background: #f9fafb;
  border-bottom: 2px solid #e5e7eb;
  border-right: 1px solid #e5e7eb;
  font-weight: 600;
  color: #374151;
  font-size: 14px;
  font-family: 'Satoshi-Light', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  
  &:last-child {
    border-right: none;
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const TableRow = styled.tr`
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #f8fafc;
  }
  
  &:last-child td {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    &:hover {
      background-color: white;
    }
  }
`;

const TableCell = styled.td`
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
  border-right: 1px solid #e5e7eb;
  color: #374151;
  font-size: 12px;
  font-weight: 300;
  font-family: 'Satoshi-Light', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  
  &:last-child {
    border-right: none;
  }
  
  @media (max-width: 768px) {
    display: block;
    border: none;
    padding: 12px 16px;
    position: relative;
    
    &:before {
      content: attr(data-label);
      font-weight: 600;
      color: #374151;
      display: block;
      margin-bottom: 4px;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    &:last-child {
      border-bottom: none;
    }
  }
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  
  &.active {
    background: #dcfce7;
    color: #166534;
  }
  
  &.expired {
    background: #fef2f2;
    color: #dc2626;
  }
  
  &.expiring-soon {
    background: #fef3c7;
    color: #d97706;
  }
  
  &.cancelled {
    background: #f3f4f6;
    color: #6b7280;
  }
`;

const PaymentStatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  
  &.successful {
    background: #dcfce7;
    color: #166534;
  }
  
  &.success {
    background: #dcfce7;
    color: #166534;
  }
  
  &.failed {
    background: #fef2f2;
    color: #dc2626;
  }
  
  &.pending {
    background: #fef3c7;
    color: #d97706;
  }
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #f3f4f6;
  border-top: 4px solid #2563eb;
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

const PaginationControls = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  flex-wrap: wrap;
  gap: 20px;
  padding: 16px 0;
  border-top: 1px solid #e9ecef;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
`;

const PaginationLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 14px;
  color: #6c757d;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 12px;
    text-align: center;
  }
`;

const PaginationRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

const PaginationButton = styled.button`
  padding: 8px 12px;
  border: 1px solid #dee2e6;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  min-width: 40px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  
  &:hover:not(:disabled) {
    background: #f8f9fa;
    border-color: #adb5bd;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`;

const PageInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #6c757d;
`;

const PageNumber = styled.span`
  font-weight: 600;
  color: #495057;
`;

const ItemsPerPageSelect = styled.select`
  padding: 6px 10px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  background: white;
  font-size: 14px;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const FilterSection = styled.div`
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 16px;
    margin-bottom: 16px;
  }
`;

const FilterTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #495057;
  
  @media (max-width: 768px) {
    font-size: 14px;
    margin-bottom: 12px;
  }
`;

const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FilterLabel = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #6c757d;
  
  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const FilterInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
  
  &::placeholder {
    color: #adb5bd;
  }
`;

const FilterSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`;

const FilterActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #e9ecef;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const FilterButton = styled.button`
  padding: 8px 16px;
  border: 1px solid #007bff;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`;

const ClearButton = styled(FilterButton)`
  background: white;
  color: #6c757d;
  border-color: #6c757d;
  
  &:hover {
    background: #f8f9fa;
    border-color: #5a6268;
  }
`;

const ApplyButton = styled(FilterButton)`
  background: #007bff;
  color: white;
  
  &:hover {
    background: #0056b3;
    border-color: #0056b3;
  }
`;

const ActiveFilters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
  padding: 8px 12px;
  background: #f8f9fa;
  border-radius: 6px;
  border: 1px solid #e9ecef;
`;

const FilterChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  background: #e3f2fd;
  color: #1976d2;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;

const RemoveFilterButton = styled.button`
  background: none;
  border: none;
  color: #1976d2;
  cursor: pointer;
  font-size: 14px;
  padding: 0;
  display: flex;
  align-items: center;
  
  &:hover {
    color: #1565c0;
  }
`;

const ViewDetailsButton = styled.button`
  padding: 6px 12px;
  background: transparent;
  color: #007bff;
  border: 1px solid #007bff;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #007bff;
    color: white;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  
  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 8px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
`;

const ModalHeader = styled.div`
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #374151;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  
  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;

const ModalBody = styled.div`
  padding: 24px;
`;

const ModalSection = styled.div`
  margin-bottom: 24px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SectionTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  padding-bottom: 8px;
  border-bottom: 2px solid #e5e7eb;
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
  width: 100%;
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
`;

const TwoItemGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const GridItem = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-radius: 8px;
`;

const GridItemTitle = styled.h4`
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const GridItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const GridDetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid #f1f5f9;
  
  &:last-child {
    border-bottom: none;
  }
`;

const GridDetailLabel = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
`;

const GridDetailValue = styled.span`
  font-size: 13px;
  color: #374151;
  font-weight: 400;
  text-align: right;
  max-width: 60%;
  word-break: break-word;
`;

const DetailLabel = styled.span`
  font-weight: 600;
  color: #374151;
  font-size: 14px;
  min-width: 120px;
`;

const DetailValue = styled.span`
  color: #6b7280;
  font-size: 14px;
  text-align: right;
  
  @media (max-width: 768px) {
    text-align: left;
  }
`;

const StatusBadgeModal = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  
  &.active {
    background: #d1fae5;
    color: #065f46;
  }
  
  &.expired {
    background: #fee2e2;
    color: #991b1b;
  }
  
  &.expiring-soon {
    background: #fef3c7;
    color: #92400e;
  }
  
  &.cancelled {
    background: #f3f4f6;
    color: #374151;
  }
  
  &.successful {
    background: #d1fae5;
    color: #065f46;
  }
  
  &.success {
    background: #d1fae5;
    color: #065f46;
  }
  
  &.failed {
    background: #fee2e2;
    color: #991b1b;
  }
  
  &.pending {
    background: #fef3c7;
    color: #92400e;
  }
`;

// Skeleton Loading Components
const SkeletonPulse = styled.div`
  @keyframes pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
    100% {
      opacity: 1;
    }
  }
  animation: pulse 1.5s ease-in-out infinite;
`;

const SkeletonTable = styled.div`
  width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: white;
`;

const SkeletonTableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr 1fr 1fr 1fr 1fr;
  gap: 16px;
  padding: 16px;
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const SkeletonHeaderCell = styled.div`
  height: 20px;
  background: #e5e7eb;
  border-radius: 4px;
`;

const SkeletonTableBody = styled.div`
  display: flex;
  flex-direction: column;
`;

const SkeletonTableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr 1fr 1fr 1fr 1fr;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid #f3f4f6;
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    margin-bottom: 16px;
  }
`;

const SkeletonCell = styled.div`
  height: 16px;
  background: #f3f4f6;
  border-radius: 4px;
  
  @media (max-width: 768px) {
    height: 14px;
  }
`;

const SkeletonBadge = styled.div`
  width: 80px;
  height: 24px;
  background: #f3f4f6;
  border-radius: 12px;
`;

const SkeletonButton = styled.div`
  width: 100px;
  height: 32px;
  background: #f3f4f6;
  border-radius: 4px;
`;

const TableSkeleton = () => (
  <SkeletonTable>
    <SkeletonTableHeader>
      <SkeletonHeaderCell />
      <SkeletonHeaderCell />
      <SkeletonHeaderCell />
      <SkeletonHeaderCell />
      <SkeletonHeaderCell />
      <SkeletonHeaderCell />
      <SkeletonHeaderCell />
      <SkeletonHeaderCell />
    </SkeletonTableHeader>
    <SkeletonTableBody>
      {Array.from({ length: 6 }, (_, index) => (
        <SkeletonTableRow key={index}>
          <SkeletonCell />
          <SkeletonCell />
          <SkeletonBadge />
          <SkeletonCell />
          <SkeletonCell />
          <SkeletonCell />
          <SkeletonBadge />
          <SkeletonButton />
        </SkeletonTableRow>
      ))}
    </SkeletonTableBody>
  </SkeletonTable>
);

const AdminUserSubscriptionsPage = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [users, setUsers] = useState({});
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    plan: '',
    startDate: '',
    endDate: ''
  });
  const [availablePlans, setAvailablePlans] = useState([]);
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  useEffect(() => {
    fetchSubscriptions();
    fetchSubscriptionPlans();
  }, []);

  const fetchSubscriptionPlans = async () => {
    try {
      const subscriptionPlanService = new SubscriptionPlanService();
      const result = await subscriptionPlanService.getAllSubscriptionPlans();

      console.log(result);
      
      if (result.ok && result.data) {
        const plans = result.data.subscriptionPlans.map(plan => ({
          id: plan._id,
          name: plan.subscriptionPlanName
        }));
        setAvailablePlans(plans);
      }
    } catch (error) {
      console.error('Error fetching subscription plans:', error);
    }
  };

  const fetchSubscriptions = async (page = 1, limit = 10, filterParams = {}) => {
    try {
      setLoading(true);
      setError(null);

      const userSubscriptionService = new UserSubscriptionService();
      
      // Map filter parameters to API parameters
      const apiParams = {
        page: page,
        limit: limit,
        ...(filterParams.status && { subscriptionStatus: filterParams.status }),
        ...(filterParams.search && { search: filterParams.search }),
        ...(filterParams.plan && { plan: filterParams.plan }),
        ...(filterParams.startDate && { startDate: filterParams.startDate }),
        ...(filterParams.endDate && { endDate: filterParams.endDate })
      };
      
      const result = await userSubscriptionService.getAllUserSubscriptions(apiParams);

      if (result.ok && result.data.data) {
        const subscriptionsData = result.data.data.userSubscriptions || result.data.data;
        setSubscriptions(subscriptionsData);

        // Update pagination state
        setPagination({
          page: result.data.data.page || page,
          limit: result.data.data.limit || limit,
          total: result.data.data.total || 0,
          totalPages: result.data.data.totalPages || 0
        });

        // Since the API now returns user details embedded in the subscription,
        // we don't need to fetch user details separately
        const userDetails = {};
        subscriptionsData.forEach(subscription => {
          if (subscription.userId && typeof subscription.userId === 'object') {
            userDetails[subscription.userId._id] = subscription.userId;
          }
        });
        
        setUsers(userDetails);
      } else {
        setError(result.data?.message || 'Failed to fetch subscriptions');
      }
    } catch (err) {
      console.error('Error fetching subscriptions:', err);
      setError('An error occurred while fetching subscriptions');
    } finally {
      setLoading(false);
    }
  };

  const getSubscriptionStatus = (subscription) => {
    const now = new Date();
    const endDate = new Date(subscription.subscriptionEndDate);
    const daysUntilExpiry = Math.ceil((endDate - now) / (1000 * 60 * 60 * 24));

    // Check if subscription is cancelled first
    if (subscription.isCancelled === true) {
      return 'cancelled';
    }
    
    // Check if subscription has expired
    if (endDate < now) {
      return 'expired';
    }
    
    // Check if subscription is expiring soon (7 days or less)
    if (daysUntilExpiry <= 7 && daysUntilExpiry > 0) {
      return 'expiring-soon';
    }
    
    // If not cancelled, not expired, and not expiring soon, it's active
    return 'active';
  };



  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPrice = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'NGN'
    }).format(amount);
  };

  const getStatusBadge = (subscription) => {
    const status = getSubscriptionStatus(subscription);
    const statusText = {
      'active': 'Active',
      'expired': 'Expired',
      'expiring-soon': 'Expiring Soon',
      'cancelled': 'Cancelled'
    };
    
    return (
      <StatusBadge className={status}>
        {statusText[status]}
      </StatusBadge>
    );
  };



  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchSubscriptions(newPage, pagination.limit);
    }
  };

  const handleItemsPerPageChange = (newLimit) => {
    setPagination(prev => ({ 
      ...prev, 
      page: 1, // Reset to first page when changing items per page
      limit: parseInt(newLimit)
    }));
    fetchSubscriptions(1, parseInt(newLimit), filters);
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page when filtering
    
    // For search input, add a small delay to avoid too many API calls
    if (filterType === 'search') {
      clearTimeout(window.searchTimeout);
      window.searchTimeout = setTimeout(() => {
        fetchSubscriptions(1, pagination.limit, newFilters);
      }, 500);
    } else {
      fetchSubscriptions(1, pagination.limit, newFilters);
    }
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      search: '',
      status: '',
      plan: '',
      startDate: '',
      endDate: ''
    };
    setFilters(clearedFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchSubscriptions(1, pagination.limit, clearedFilters);
  };

  const handleRemoveFilter = (filterType) => {
    const newFilters = { ...filters, [filterType]: '' };
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchSubscriptions(1, pagination.limit, newFilters);
  };

  const hasActiveFilters = () => {
    return filters.search || filters.status || filters.plan || filters.startDate || filters.endDate;
  };

  const getFilterDisplayValue = (filterType, value) => {
    const displayValues = {
      status: {
        'active': 'Active',
        'expired': 'Expired',
        'expiring-soon': 'Expiring Soon',
        'cancelled': 'Cancelled'
      },
      plan: {
        'FREE': 'Free',
        'BASIC': 'Basic',
        'PRO': 'Pro',
        'ENTERPRISE': 'Enterprise'
      }
    };
    
    return displayValues[filterType]?.[value] || value;
  };

  const handleViewDetails = (subscription) => {
    setSelectedSubscription(subscription);
    setShowDetailsModal(true);
  };

  const handleCloseModal = () => {
    setSelectedSubscription(null);
    setShowDetailsModal(false);
  };



  return (
    <AdminPageLayout>
      <WelcomeRow>
        <WelcomeSection>
          <WelcomeText>
            <WelcomeTitle>User Subscriptions Management</WelcomeTitle>
            <WelcomeSubtitle>View and manage all user subscriptions in the system</WelcomeSubtitle>
          </WelcomeText>
          <Breadcrumbs />
        </WelcomeSection>
      </WelcomeRow>
     
      <ContentCard>

        {/* Filter Section */}
        <FilterSection>
          <FilterTitle>Filter Subscriptions</FilterTitle>
          <FilterGrid>
            <FilterGroup>
              <FilterLabel>Search User</FilterLabel>
              <FilterInput
                type="text"
                placeholder="Search by name or email..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </FilterGroup>
            
            <FilterGroup>
              <FilterLabel>Subscription Status</FilterLabel>
              <FilterSelect
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="">All Statuses</option>
                <option value="active">Active</option>
                <option value="expired">Expired</option>
                <option value="expiring-soon">Expiring Soon</option>
                <option value="cancelled">Cancelled</option>
              </FilterSelect>
            </FilterGroup>
            
            <FilterGroup>
              <FilterLabel>Subscription Plan</FilterLabel>
              <FilterSelect
                value={filters.plan}
                onChange={(e) => handleFilterChange('plan', e.target.value)}
              >
                <option value="">All Plans</option>
                {availablePlans.map((plan) => (
                  <option key={plan.id} value={plan.name}>
                    {plan.name}
                  </option>
                ))}
              </FilterSelect>
            </FilterGroup>
            
            <FilterGroup>
              <FilterLabel>Start Date</FilterLabel>
              <FilterInput
                type="date"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                placeholder="Start Date"
              />
            </FilterGroup>
            
            <FilterGroup>
              <FilterLabel>End Date</FilterLabel>
              <FilterInput
                type="date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                placeholder="End Date"
              />
            </FilterGroup>
          </FilterGrid>
          
          <FilterActions>
            <ClearButton onClick={handleClearFilters}>
              Clear Filters
            </ClearButton>
          </FilterActions>
          
          {/* Active Filters Display */}
          {hasActiveFilters() && (
            <ActiveFilters>
              {filters.search && (
                <FilterChip>
                  Search: "{filters.search}"
                  <RemoveFilterButton onClick={() => handleRemoveFilter('search')}>
                    ×
                  </RemoveFilterButton>
                </FilterChip>
              )}
              {filters.status && (
                <FilterChip>
                  Status: {getFilterDisplayValue('status', filters.status)}
                  <RemoveFilterButton onClick={() => handleRemoveFilter('status')}>
                    ×
                  </RemoveFilterButton>
                </FilterChip>
              )}
              {filters.plan && (
                <FilterChip>
                  Plan: {getFilterDisplayValue('plan', filters.plan)}
                  <RemoveFilterButton onClick={() => handleRemoveFilter('plan')}>
                    ×
                  </RemoveFilterButton>
                </FilterChip>
              )}
              {filters.startDate && (
                <FilterChip>
                  Start Date: {filters.startDate}
                  <RemoveFilterButton onClick={() => handleRemoveFilter('startDate')}>
                    ×
                  </RemoveFilterButton>
                </FilterChip>
              )}
              {filters.endDate && (
                <FilterChip>
                  End Date: {filters.endDate}
                  <RemoveFilterButton onClick={() => handleRemoveFilter('endDate')}>
                    ×
                  </RemoveFilterButton>
                </FilterChip>
              )}
            </ActiveFilters>
          )}
        </FilterSection>

        {loading ? (
          <TableSkeleton />
        ) : error ? (
          <ErrorState>
            <h3>Error Loading Subscriptions</h3>
            <p>{error}</p>
          </ErrorState>
        ) : subscriptions.length === 0 ? (
          <EmptyState>
            <EmptyStateIcon>📋</EmptyStateIcon>
            <EmptyStateTitle>No Subscriptions Found</EmptyStateTitle>
            <EmptyStateMessage>
              No user subscriptions found in the system.
            </EmptyStateMessage>
          </EmptyState>
                 ) : (
           <>
             <Table>
               <thead>
                 <tr>
                   <TableHeader>User</TableHeader>
                   <TableHeader>Plan</TableHeader>
                   <TableHeader>Status</TableHeader>
                   <TableHeader>Subscription Duration</TableHeader>
                   <TableHeader>Created At</TableHeader>
                   <TableHeader>Amount</TableHeader>
                   <TableHeader>Payment Status</TableHeader>
                   <TableHeader>Actions</TableHeader>
                 </tr>
               </thead>
               <tbody>
                 {subscriptions.map((subscription) => {
                   // Handle both embedded user object and separate user lookup
                   const user = subscription.userId && typeof subscription.userId === 'object' 
                     ? subscription.userId 
                     : users[subscription.userId];
                   
                   return (
                     <TableRow key={subscription._id}>
                       <TableCell data-label="User">
                         {user ? `${user.firstName} ${user.lastName}` : 'Unknown User'}
                         <br />
                         <small style={{ color: '#6b7280' }}>{user?.email || 'N/A'}</small>
                       </TableCell>
                       <TableCell data-label="Plan">
                         {subscription.subscriptionPlanId?.subscriptionPlanName || 'N/A'}
                       </TableCell>
                       <TableCell data-label="Status">
                         {getStatusBadge(subscription)}
                       </TableCell>
                       <TableCell data-label="Subscription Duration">
                         {subscription.subscriptionStartDate && subscription.subscriptionEndDate ? (
                           <>
                             {formatDate(subscription.subscriptionStartDate)} - {formatDate(subscription.subscriptionEndDate)}
                           </>
                         ) : (
                           'N/A'
                         )}
                       </TableCell>
                       <TableCell data-label="Created At">
                         {subscription.createdAt ? formatDate(subscription.createdAt) : 'N/A'}
                       </TableCell>
                       <TableCell data-label="Amount">
                         {subscription.amountPaid ? formatPrice(subscription.amountPaid) : 'N/A'}
                       </TableCell>
                       <TableCell data-label="Payment Status">
                         <PaymentStatusBadge className={
                           (subscription.paymentId?.transactionStatus === 'success' || subscription.paymentId?.transactionStatus === 'successful') ? 'successful' :
                           subscription.paymentId?.transactionStatus === 'failed' ? 'failed' :
                           subscription.paymentId?.transactionStatus === 'pending' ? 'pending' : ''
                         }>
                           {(subscription.paymentId?.transactionStatus === 'success' || subscription.paymentId?.transactionStatus === 'successful') ? 'Successful' : 
                            subscription.paymentId?.transactionStatus === 'failed' ? 'Failed' : 
                            subscription.paymentId?.transactionStatus === 'pending' ? 'Pending' :
                            subscription.paymentId?.transactionStatus || 'N/A'}
                         </PaymentStatusBadge>
                       </TableCell>
                       <TableCell data-label="Actions">
                         <ViewDetailsButton onClick={() => handleViewDetails(subscription)}>
                           View Details
                         </ViewDetailsButton>
                       </TableCell>
                     </TableRow>
                 );
               })}
               </tbody>
             </Table>
           </>
         )}

         {/* Pagination Controls - Always show regardless of data */}
         <PaginationControls>
           <PaginationLeft>
             <PageInfo>
               {pagination.total > 0 ? (
                 <>
                   Showing <PageNumber>
                     {((pagination.page - 1) * pagination.limit) + 1}
                   </PageNumber> to <PageNumber>
                     {Math.min(pagination.page * pagination.limit, pagination.total)}
                   </PageNumber> of <PageNumber>{pagination.total}</PageNumber> subscriptions
                 </>
               ) : (
                 <>No subscriptions found</>
               )}
             </PageInfo>
               
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
               <span>Items per page:</span>
               <ItemsPerPageSelect
                 value={pagination.limit}
                 onChange={(e) => handleItemsPerPageChange(e.target.value)}
               >
                 <option value={5}>5</option>
                 <option value={10}>10</option>
                 <option value={20}>20</option>
                 <option value={50}>50</option>
               </ItemsPerPageSelect>
             </div>
           </PaginationLeft>

           <PaginationRight>
             <PaginationButton
               onClick={() => handlePageChange(1)}
               disabled={pagination.page <= 1 || pagination.totalPages <= 1}
               title="First page"
             >
               «
             </PaginationButton>
             
             <PaginationButton
               onClick={() => handlePageChange(pagination.page - 1)}
               disabled={pagination.page <= 1}
               title="Previous page"
             >
               ‹
             </PaginationButton>

             {pagination.totalPages > 1 && (
               <div style={{ display: 'flex', gap: '4px' }}>
                 {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                   const pageNum = i + 1;
                   return (
                     <PaginationButton
                       key={pageNum}
                       onClick={() => handlePageChange(pageNum)}
                       style={{
                         background: pageNum === pagination.page ? '#007bff' : 'white',
                         color: pageNum === pagination.page ? 'white' : '#495057',
                         borderColor: pageNum === pagination.page ? '#007bff' : '#dee2e6',
                         fontWeight: pageNum === pagination.page ? '600' : '400'
                       }}
                       title={`Page ${pageNum}`}
                     >
                       {pageNum}
                     </PaginationButton>
                   );
                 })}
               </div>
             )}

             <PaginationButton
               onClick={() => handlePageChange(pagination.page + 1)}
               disabled={pagination.page >= pagination.totalPages}
               title="Next page"
             >
               ›
             </PaginationButton>
             
             <PaginationButton
               onClick={() => handlePageChange(pagination.totalPages)}
               disabled={pagination.page >= pagination.totalPages || pagination.totalPages <= 1}
               title="Last page"
             >
               »
             </PaginationButton>
           </PaginationRight>
                    </PaginationControls>
      </ContentCard>

        {/* Subscription Details Modal */}
        {showDetailsModal && selectedSubscription && (
          <Modal onClick={handleCloseModal}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <ModalHeader>
                <ModalTitle>Subscription Details</ModalTitle>
                <CloseButton onClick={handleCloseModal}>×</CloseButton>
              </ModalHeader>
              <ModalBody>
                {(() => {
                  const user = selectedSubscription.userId && typeof selectedSubscription.userId === 'object' 
                    ? selectedSubscription.userId 
                    : users[selectedSubscription.userId];
                  
                  return (
                    <>
                      {/* 4-Item Grid Layout */}
                      <ModalSection>
                       
                        <TwoItemGrid>
                          {/* User & Payment Information Grid Item */}
                          <GridItem>
                            
                            <GridItemContent>
                              <GridDetailRow>
                                <GridDetailLabel>Name:</GridDetailLabel>
                                <GridDetailValue>
                                  {user ? `${user.firstName} ${user.lastName}` : 'Unknown User'}
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Email:</GridDetailLabel>
                                <GridDetailValue>{user?.email || 'N/A'}</GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Payment Status:</GridDetailLabel>
                                <GridDetailValue>
                                  <StatusBadgeModal className={selectedSubscription.paymentId?.transactionStatus || 'pending'}>
                                    {(selectedSubscription.paymentId?.transactionStatus === 'success' || 
                                      selectedSubscription.paymentId?.transactionStatus === 'successful') ? 'SUCCESSFUL' : 
                                     selectedSubscription.paymentId?.transactionStatus === 'failed' ? 'FAILED' : 
                                     selectedSubscription.paymentId?.transactionStatus?.toUpperCase() || 'N/A'}
                                  </StatusBadgeModal>
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Gateway Status:</GridDetailLabel>
                                <GridDetailValue>
                                  <StatusBadgeModal className={selectedSubscription.paymentId?.gatewayStatus || 'pending'}>
                                    {selectedSubscription.paymentId?.gatewayStatus?.toUpperCase() || 'N/A'}
                                  </StatusBadgeModal>
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Payment Reference:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.paymentId?.reference || 'N/A'}
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Payment Date:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.paymentId?.paidAt ? 
                                   formatDate(selectedSubscription.paymentId.paidAt) : 'N/A'}
                                </GridDetailValue>
                              </GridDetailRow>
                            </GridItemContent>
                          </GridItem>

                          {/* Subscription Details & Timeline Grid Item */}
                          <GridItem>
                           
                            <GridItemContent>
                              <GridDetailRow>
                                <GridDetailLabel>Plan:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.subscriptionPlanId?.subscriptionPlanName || 'N/A'}
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Status:</GridDetailLabel>
                                <GridDetailValue>
                                  <StatusBadgeModal className={getSubscriptionStatus(selectedSubscription)}>
                                    {getSubscriptionStatus(selectedSubscription).replace('-', ' ')}
                                  </StatusBadgeModal>
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Type:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.subscriptionType?.charAt(0).toUpperCase() + 
                                   selectedSubscription.subscriptionType?.slice(1) || 'N/A'}
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Amount:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.amountPaid ? formatPrice(selectedSubscription.amountPaid) : 'N/A'}
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Subscription Start Date:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.subscriptionStartDate ? 
                                   formatDate(selectedSubscription.subscriptionStartDate) : 'N/A'}
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Subscription End Date:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.subscriptionEndDate ? 
                                   formatDate(selectedSubscription.subscriptionEndDate) : 'N/A'}
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Created:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.createdAt ? formatDate(selectedSubscription.createdAt) : 'N/A'}
                                </GridDetailValue>
                              </GridDetailRow>
                              <GridDetailRow>
                                <GridDetailLabel>Cancelled:</GridDetailLabel>
                                <GridDetailValue>
                                  {selectedSubscription.isCancelled ? 'Yes' : 'No'}
                                </GridDetailValue>
                              </GridDetailRow>
                            </GridItemContent>
                          </GridItem>




                                                  </TwoItemGrid>
                      </ModalSection>
                    </>
                  );
                })()}
              </ModalBody>
            </ModalContent>
          </Modal>
        )}
    </AdminPageLayout>
  );
};

export default AdminUserSubscriptionsPage; 