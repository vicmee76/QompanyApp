import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';
import userService from '../api/UserService';
import companyService from '../api/CompanyService';
import UserSubscriptionService from '../api/UserSubscriptionService';



const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`;

const UsersTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 40px;
  border: 1px solid #e0e0e0;
  border-radius: 0;
  overflow: hidden;
  background: white;
  
  @media (max-width: 768px) {
    display: block;
    border: none;
    margin-top: 20px;
    
    thead {
      display: none;
    }
    
    tbody {
      display: block;
    }
    
    tr {
      display: block;
      margin-bottom: 16px;
      border: 1px solid #e0e0e0;
      border-radius: 0;
      background: white;
    }
  }
`;

const TableHeader = styled.th`
  padding: 20px 24px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
  border-right: 1px solid #e0e0e0;
  font-weight: 500;
  font-family: 'Satoshi', sans-serif;
  color: #333;
  font-size: 15px;
  background-color: #f5f5f5;
  
  &:last-child {
    border-right: none;
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const TableCell = styled.td`
  padding: 20px 24px;
  border-bottom: 1px solid #e0e0e0;
  border-right: 1px solid #e0e0e0;
  color: #212529;
  font-weight: 300;
  font-family: 'Satoshi', sans-serif;
  font-size: 15px;
  background-color: white;
  
  &:last-child {
    border-right: none;
  }
  
  @media (max-width: 768px) {
    display: block;
    border: none;
    padding: 16px 20px;
    border-bottom: 1px solid #e0e0e0;
    position: relative;
    
    &:before {
      content: attr(data-label);
      font-weight: 600;
      color: #333;
      display: block;
      margin-bottom: 6px;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    &:last-child {
      border-bottom: none;
    }
    
    &:nth-last-child(2) {
      border-bottom: 1px solid #e0e0e0;
    }
  }
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  ${({ status }) => {
    if (status === 'active') return 'background: #d4edda; color: #155724;';
    if (status === 'inactive') return 'background: #f8d7da; color: #721c24;';
    if (status === 'unverified') return 'background: #fff3cd; color: #856404;';
    return 'background: #e2e3e5; color: #383d41;';
  }}
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
    width: 100%;
  }
`;

const FilterInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 6px;
  font-size: 14px;
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
  &:disabled {
    background-color: #f8f9fa;
    color: #6c757d;
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  @media (max-width: 768px) {
    width: 100%;
    padding: 12px;
    font-size: 16px;
  }
`;

const FilterButton = styled.button`
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #0056b3;
  }
  
  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    width: 100%;
    padding: 12px 20px;
    font-size: 16px;
    flex: 1;
  }
`;

const RefreshButton = styled.button`
  padding: 8px 16px;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #545b62;
  }
  
  &:disabled {
    background: #adb5bd;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    width: 100%;
    padding: 12px 20px;
    font-size: 16px;
    flex: 1;
  }
`;

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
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

const LoadingText = styled.div`
  text-align: center;
  padding: 40px;
  color: #6c757d;
  font-size: 16px;
`;

const ErrorText = styled.div`
  text-align: center;
  padding: 40px;
  color: #dc3545;
  font-size: 16px;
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
    <CrumbCurrent>Users Management</CrumbCurrent>
  </BreadcrumbsWrapper>
);

const SkeletonRow = styled.div`
  display: flex;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #dee2e6;
  animation: pulse 1.5s ease-in-out infinite;
`;

const SkeletonCell = styled.div`
  height: 16px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
  margin-right: 12px;
  flex: ${props => props.flex || 1};
`;

const SkeletonBadge = styled.div`
  height: 24px;
  width: 80px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 12px;
`;

const SkeletonTable = styled.div`
  width: 100%;
  margin-top: 20px;
`;

const SkeletonHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 12px;
  background: #f8f9fa;
  border-bottom: 2px solid #dee2e6;
  font-weight: 600;
  color: #495057;
`;

const SkeletonHeaderCell = styled.div`
  height: 16px;
  background: #e9ecef;
  border-radius: 4px;
  margin-right: 12px;
  flex: ${props => props.flex || 1};
`;

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;



const ActionButton = styled.button`
  padding: 6px 12px;
  border: 1px solid;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-right: 8px;
  background: transparent;
  
  &:last-child {
    margin-right: 0;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 8px 16px;
    font-size: 14px;
    margin-right: 8px;
  }
`;

const ViewButton = styled(ActionButton)`
  border-color: #007bff;
  color: #007bff;
  
  &:hover:not(:disabled) {
    background: #007bff;
    color: white;
  }
`;



const SwitchContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Switch = styled.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 18px;
  
  input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  
  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: 0.4s;
    border-radius: 18px;
    
    &:before {
      position: absolute;
      content: "";
      height: 12px;
      width: 12px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: 0.4s;
      border-radius: 50%;
    }
  }
  
  input:checked + .slider {
    background-color: #28a745;
  }
  
  input:checked + .slider:before {
    transform: translateX(18px);
  }
  
  input:disabled + .slider {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 32px;
  border-radius: 4px;
  max-width: 800px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #666;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  
  &:hover {
    background: #f0f0f0;
    color: #333;
  }
`;

const ModalTitle = styled.h3`
  margin: 0 0 24px 0;
  color: #333;
  font-size: 20px;
  font-weight: 600;
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #eee;
`;

const ModalButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &.primary {
    background: #007bff;
    color: white;
    
    &:hover {
      background: #0056b3;
    }
  }
  
  &.secondary {
    background: #6c757d;
    color: white;
    
    &:hover {
      background: #545b62;
    }
  }
  
  &.danger {
    background: #dc3545;
    color: white;
    
    &:hover {
      background: #c82333;
    }
  }
`;

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  const [showCompaniesModal, setShowCompaniesModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userCompanies, setUserCompanies] = useState([]);
  const [userSubscription, setUserSubscription] = useState(null);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);   
  }, []);

  // Fetch users when component mounts or pagination changes
  useEffect(() => {
    fetchUsers();
  }, [pagination.page, pagination.limit]);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await userService.getAllUsers({
        firstName: filters.firstName || undefined,
        lastName: filters.lastName || undefined,
        email: filters.email || undefined,
        page: pagination.page,
        limit: pagination.limit
      });

      if (result.ok && result.data.data) {
        setUsers(result.data.data.users || []);
        setPagination(prev => ({
          ...prev,
          total: result.data.data.total || 0,
          totalPages: result.data.data.totalPages || 0
        }));
      } else {
        setError(result.data?.message || 'Failed to fetch users');
      }
    } catch (err) {
      setError('An error occurred while fetching users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleFilterSubmit = () => {
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page when filtering
    fetchUsers();
  };

  const handleRefresh = async () => {
    // Clear all filters
    const clearedFilters = {
      firstName: '',
      lastName: '',
      email: ''
    };
    setFilters(clearedFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
    
    // Fetch users without any filters
    setLoading(true);
    setError(null);
    
    try {
      const result = await userService.getAllUsers({
        page: 1,
        limit: pagination.limit
      });

      if (result.ok && result.data.data) {
        setUsers(result.data.data.users || []);
        setPagination(prev => ({
          ...prev,
          page: 1,
          total: result.data.data.total || 0,
          totalPages: result.data.data.totalPages || 0
        }));
      } else {
        setError(result.data?.message || 'Failed to fetch users');
      }
    } catch (err) {
      setError('An error occurred while fetching users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleItemsPerPageChange = (newLimit) => {
    setPagination(prev => ({ 
      ...prev, 
      page: 1, // Reset to first page when changing items per page
      limit: parseInt(newLimit)
    }));
  };

  const handleStatusToggle = async (userId, currentStatus) => {
    setActionLoading(true);
    try {
      let result;
      if (currentStatus) {
        // User is currently active, so deactivate them
        result = await userService.deactivateUser(userId);
      } else {
        // User is currently inactive, so activate them
        result = await userService.activateUser(userId);
      }
      
      if (result.ok) {
        // Update the user in the local state
        setUsers(prevUsers => 
          prevUsers.map(user => 
            user._id === userId 
              ? { ...user, isActive: !currentStatus }
              : user
          )
        );
      } else {
        setError(result.data?.message || 'Failed to update user status');
      }
    } catch (err) {
      setError('An error occurred while updating user status');
      console.error('Error updating user status:', err);
    } finally {
      setActionLoading(false);
    }
  };



  const handleViewCompanies = async (userId) => {
    setActionLoading(true);
    setSubscriptionLoading(true);
    try {
      // Fetch companies and subscription in parallel
      const [companiesResult, subscriptionResult] = await Promise.all([
        companyService.getCompaniesByUserId(userId),
        new UserSubscriptionService().getActiveUserSubscription(userId)
      ]);

      if (companiesResult.ok) {
        setUserCompanies(companiesResult.data.data || []);
      } else {
        setUserCompanies([]);
      }

      if (subscriptionResult.ok && subscriptionResult.data.data) {
        setUserSubscription(subscriptionResult.data.data);
      } else {
        setUserSubscription(null);
      }

      setSelectedUser(users.find(user => user._id === userId));
      setShowCompaniesModal(true);
    } catch (err) {
      setUserCompanies([]);
      setUserSubscription(null);
      setSelectedUser(users.find(user => user._id === userId));
      setShowCompaniesModal(true);
      console.error('Error fetching user data:', err);
    } finally {
      setActionLoading(false);
      setSubscriptionLoading(false);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const currentPage = pagination.page;
    const totalPages = pagination.totalPages;
    
    // Always show first page
    pages.push(1);
    
    // Show pages around current page
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    
    if (start > 2) {
      pages.push('...');
    }
    
    for (let i = start; i <= end; i++) {
      if (i > 1 && i < totalPages) {
        pages.push(i);
      }
    }
    
    if (end < totalPages - 1) {
      pages.push('...');
    }
    
    // Always show last page if there's more than one page
    if (totalPages > 1) {
      pages.push(totalPages);
    }
    
    return pages;
  };

  const getStatusBadge = (user) => {
    if (user.isDeleted) return { status: 'deleted', text: 'Deleted' };
    if (!user.hasVerified) return { status: 'unverified', text: 'Unverified' };
    if (!user.isActive) return { status: 'inactive', text: 'Inactive' };
    return { status: 'active', text: 'Active' };
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderSkeletonTable = () => {
    const skeletonRows = Array.from({ length: pagination.limit }, (_, index) => (
      <SkeletonRow key={index}>
        <SkeletonCell flex={1.5} /> {/* Name */}
        <SkeletonCell flex={1.8} /> {/* Email */}
        <SkeletonCell flex={0.8} /> {/* Role */}
        <SkeletonBadge /> {/* Status */}
        <SkeletonCell flex={1.2} /> {/* Created */}
        <SkeletonCell flex={1.2} /> {/* Last Updated */}
      </SkeletonRow>
    ));

    return (
      <SkeletonTable>
        <SkeletonHeader>
          <SkeletonHeaderCell flex={1.5} />
          <SkeletonHeaderCell flex={1.8} />
          <SkeletonHeaderCell flex={0.8} />
          <SkeletonHeaderCell flex={0.8} />
          <SkeletonHeaderCell flex={1.2} />
          <SkeletonHeaderCell flex={1.2} />
        </SkeletonHeader>
        {skeletonRows}
      </SkeletonTable>
    );
  };

  if (loading) {
    return (
      <AdminPageLayout>
        <WelcomeRow>
          <WelcomeSection>
            <WelcomeText>
              <WelcomeTitle>Users Management</WelcomeTitle>
              <WelcomeSubtitle>View and manage all user accounts in the system</WelcomeSubtitle>
            </WelcomeText>
            <Breadcrumbs />
          </WelcomeSection>
        </WelcomeRow>

        <ContentCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '600', margin: 0, color: '#374151' }}>Users List</h4>
            
            <FilterContainer style={{ margin: 0, gap: '12px', alignItems: 'center' }}>
              <FilterInput
                type="text"
                placeholder="Filter by first name"
                value={filters.firstName}
                onChange={(e) => handleFilterChange('firstName', e.target.value)}
                disabled
              />
              <FilterInput
                type="text"
                placeholder="Filter by last name"
                value={filters.lastName}
                onChange={(e) => handleFilterChange('lastName', e.target.value)}
                disabled
              />
              <FilterInput
                type="email"
                placeholder="Filter by email"
                value={filters.email}
                onChange={(e) => handleFilterChange('email', e.target.value)}
                disabled
              />
              <FilterButton onClick={handleFilterSubmit} disabled>
                Filter
              </FilterButton>
              <RefreshButton onClick={handleRefresh} disabled>
                Refresh
              </RefreshButton>
            </FilterContainer>
          </div>

          {renderSkeletonTable()}

          <PaginationControls>
            <PaginationLeft>
              <PageInfo>
                <SkeletonCell style={{ width: '200px', height: '16px', margin: 0 }} />
              </PageInfo>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>Items per page:</span>
                <ItemsPerPageSelect
                  value={pagination.limit}
                  onChange={(e) => handleItemsPerPageChange(e.target.value)}
                  disabled
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </ItemsPerPageSelect>
              </div>
            </PaginationLeft>

            <PaginationRight>
              <PaginationButton disabled>«</PaginationButton>
              <PaginationButton disabled>‹</PaginationButton>
              <PaginationButton disabled>›</PaginationButton>
              <PaginationButton disabled>»</PaginationButton>
            </PaginationRight>
          </PaginationControls>
        </ContentCard>
      </AdminPageLayout>
    );
  }

  if (error) {
    return (
      <AdminPageLayout>
        <WelcomeRow>
          <WelcomeSection>
            <WelcomeText>
              <WelcomeTitle>Users Management</WelcomeTitle>
              <WelcomeSubtitle>View and manage all user accounts in the system</WelcomeSubtitle>
            </WelcomeText>
            <Breadcrumbs />
          </WelcomeSection>
        </WelcomeRow>

        <ContentCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '600', margin: 0, color: '#374151' }}>Users List</h4>
          </div>
          <ErrorText>{error}</ErrorText>
        </ContentCard>
      </AdminPageLayout>
    );
  }

  return (
    <AdminPageLayout>
      <WelcomeRow>
        <WelcomeSection>
          <WelcomeText>
            <WelcomeTitle>Users Management</WelcomeTitle>
            <WelcomeSubtitle>View and manage all user accounts in the system</WelcomeSubtitle>
          </WelcomeText>
          <Breadcrumbs />
        </WelcomeSection>
      </WelcomeRow>

      <ContentCard>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <h4 style={{ fontSize: '16px', fontWeight: '600', margin: 0, color: '#374151' }}>Users List</h4>
          
          <FilterContainer style={{ margin: 0, gap: '12px', alignItems: 'center' }}>
            <FilterInput
              type="text"
              placeholder="Filter by first name"
              value={filters.firstName}
              onChange={(e) => handleFilterChange('firstName', e.target.value)}
            />
            <FilterInput
              type="text"
              placeholder="Filter by last name"
              value={filters.lastName}
              onChange={(e) => handleFilterChange('lastName', e.target.value)}
            />
            <FilterInput
              type="email"
              placeholder="Filter by email"
              value={filters.email}
              onChange={(e) => handleFilterChange('email', e.target.value)}
            />
            <div style={{ display: 'flex', gap: '12px' }}>
              <FilterButton onClick={handleFilterSubmit}>
                Filter
              </FilterButton>
              <RefreshButton onClick={handleRefresh}>
                Refresh
              </RefreshButton>
            </div>
          </FilterContainer>
        </div>

        <UsersTable>
          <thead>
            <tr>
              <TableHeader>Name</TableHeader>
              <TableHeader>Email</TableHeader>
              <TableHeader>Role</TableHeader>
              <TableHeader>Status</TableHeader>
              <TableHeader>Created</TableHeader>
              <TableHeader>Last Updated</TableHeader>
              <TableHeader>Actions</TableHeader>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const statusInfo = getStatusBadge(user);
              return (
                <tr key={user._id}>
                  <TableCell data-label="Name">
                    {user.firstName} {user.lastName}
                  </TableCell>
                  <TableCell data-label="Email">{user.email}</TableCell>
                  <TableCell data-label="Role" style={{ textTransform: 'capitalize' }}>
                    {user.role}
                  </TableCell>
                  <TableCell data-label="Status">
                    <StatusBadge status={statusInfo.status}>
                      {statusInfo.text}
                    </StatusBadge>
                  </TableCell>
                  <TableCell data-label="Created">{formatDate(user.createdAt)}</TableCell>
                  <TableCell data-label="Last Updated">{formatDate(user.lastUpdatedAt)}</TableCell>
                  <TableCell data-label="Actions">
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '16px',
                      flexWrap: 'wrap'
                    }}>
                      <SwitchContainer>
                        <Switch>
                          <input
                            type="checkbox"
                            checked={user.isActive}
                            onChange={() => handleStatusToggle(user._id, user.isActive)}
                            disabled={actionLoading}
                          />
                          <span className="slider"></span>
                        </Switch>
                      </SwitchContainer>
                      <ViewButton
                        onClick={() => handleViewCompanies(user._id)}
                        disabled={actionLoading}
                        title="View Companies"
                      >
                        View
                      </ViewButton>
                    </div>
                  </TableCell>
                </tr>
              );
            })}
          </tbody>
        </UsersTable>

        <PaginationControls>
          <PaginationLeft>
            <PageInfo>
              {pagination.total > 0 ? (
                <>
                  Showing <PageNumber>
                    {((pagination.page - 1) * pagination.limit) + 1}
                  </PageNumber> to <PageNumber>
                    {Math.min(pagination.page * pagination.limit, pagination.total)}
                  </PageNumber> of <PageNumber>{pagination.total}</PageNumber> users
                </>
              ) : (
                <>No users found</>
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
                <PaginationContainer>
                  {getPageNumbers().map((page, index) => (
                    <React.Fragment key={index}>
                      {page === '...' ? (
                        <span style={{ 
                          padding: '8px 12px', 
                          color: '#6c757d',
                          display: 'flex',
                          alignItems: 'center',
                          height: '36px'
                        }}>
                          ...
                        </span>
                      ) : (
                        <PaginationButton
                          onClick={() => handlePageChange(page)}
                          style={{
                            background: page === pagination.page ? '#007bff' : 'white',
                            color: page === pagination.page ? 'white' : '#495057',
                            borderColor: page === pagination.page ? '#007bff' : '#dee2e6',
                            fontWeight: page === pagination.page ? '600' : '400'
                          }}
                          title={`Page ${page}`}
                        >
                          {page}
                        </PaginationButton>
                      )}
                    </React.Fragment>
                  ))}
                </PaginationContainer>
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



      {/* View Companies Modal */}
      {showCompaniesModal && selectedUser && (
        <Modal>
          <ModalContent>
            <CloseButton 
              onClick={() => {
                setShowCompaniesModal(false);
                setSelectedUser(null);
                setUserCompanies([]);
                setUserSubscription(null);
              }}
            >
              ×
            </CloseButton>
            <ModalTitle>
              User Details: {selectedUser.firstName} {selectedUser.lastName}
            </ModalTitle>
            
            {/* Subscription Section */}
            <div style={{ 
              marginBottom: '24px', 
              padding: '16px', 
              border: '1px solid #e0e0e0', 
              borderRadius: '4px',
              backgroundColor: '#f8f9fa'
            }}>
              <h4 style={{ 
                margin: '0 0 12px 0', 
                color: '#333', 
                fontSize: '16px', 
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontSize: '18px' }}>💳</span>
                Subscription Information
              </h4>
              
              {subscriptionLoading ? (
                <div style={{ textAlign: 'center', padding: '12px' }}>
                  <div style={{ 
                    width: '20px', 
                    height: '20px', 
                    border: '2px solid #f3f4f6', 
                    borderTop: '2px solid #007bff', 
                    borderRadius: '50%', 
                    animation: 'spin 1s linear infinite',
                    margin: '0 auto 8px auto'
                  }}></div>
                  <p style={{ margin: 0, fontSize: '14px', color: '#6c757d' }}>Loading subscription...</p>
                </div>
              ) : userSubscription ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                      <strong>Plan:</strong> 
                      <span style={{ color: '#333', fontWeight: '500', marginLeft: '4px' }}>
                        {userSubscription.subscriptionPlanId?.subscriptionPlanName || 'N/A'}
                      </span>
                    </p>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                      <strong>Status:</strong> 
                      <span style={{ 
                        color: userSubscription.isCancelled ? '#dc3545' : '#28a745',
                        fontWeight: '600',
                        marginLeft: '4px'
                      }}>
                        {userSubscription.isCancelled ? 'Cancelled' : 'Active'}
                      </span>
                    </p>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                      <strong>Start Date:</strong> 
                      <span style={{ color: '#333', marginLeft: '4px' }}>
                        {userSubscription.subscriptionStartDate ? new Date(userSubscription.subscriptionStartDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        }) : 'N/A'}
                      </span>
                    </p>
                  </div>
                  
                  <div>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                      <strong>End Date:</strong> 
                      <span style={{ color: '#333', marginLeft: '4px' }}>
                        {userSubscription.subscriptionEndDate ? new Date(userSubscription.subscriptionEndDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        }) : 'N/A'}
                      </span>
                    </p>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                      <strong>Amount Paid:</strong> 
                      <span style={{ color: '#333', fontWeight: '500', marginLeft: '4px' }}>
                        {userSubscription.amountPaid ? new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'NGN'
                        }).format(userSubscription.amountPaid) : 'N/A'}
                      </span>
                    </p>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                      <strong>Payment Status:</strong> 
                      <span style={{ 
                        color: (userSubscription.paymentId?.transactionStatus === 'success' || userSubscription.paymentId?.transactionStatus === 'successful') ? '#28a745' : '#dc3545',
                        fontWeight: '600',
                        marginLeft: '4px',
                        textTransform: 'uppercase'
                      }}>
                        {(userSubscription.paymentId?.transactionStatus === 'success' || userSubscription.paymentId?.transactionStatus === 'successful') ? 'SUCCESSFUL' : 
                         userSubscription.paymentId?.transactionStatus === 'failed' ? 'FAILED' : 
                         userSubscription.paymentId?.transactionStatus || 'N/A'}
                      </span>
                    </p>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '12px' }}>
                  <p style={{ margin: 0, fontSize: '14px', color: '#6c757d', fontStyle: 'italic' }}>
                    No active subscription found for this user.
                  </p>
                </div>
              )}
            </div>

            {/* Companies Section */}
            <div style={{ 
              marginBottom: '16px',
              padding: '16px',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              backgroundColor: '#f8f9fa'
            }}>
              <h4 style={{ 
                margin: '0 0 12px 0', 
                color: '#333', 
                fontSize: '16px', 
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontSize: '18px' }}>🏢</span>
                Companies ({userCompanies.length})
              </h4>
            </div>
            
            {userCompanies.length > 0 ? (
              <div>
                {userCompanies.map((company, index) => (
                  <div 
                    key={company._id || index} 
                    style={{ 
                      padding: '20px', 
                      border: '1px solid #e0e0e0', 
                      borderRadius: '4px', 
                      marginBottom: '16px',
                      backgroundColor: 'white'
                    }}
                  >
                    <h4 style={{ margin: '0 0 16px 0', color: '#333', fontSize: '18px', fontWeight: '600' }}>
                      {company.companyName}
                    </h4>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div>
                        <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                          <strong>Registration Number:</strong> {company.registrationNumber || 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                          <strong>Country:</strong> {company.country || 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                          <strong>State:</strong> {company.state || 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                          <strong>Domain Slug:</strong> {company.domainSlug || 'N/A'}
                        </p>
                      </div>
                      
                      <div>
                        <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                          <strong>Status:</strong> 
                          <span style={{ 
                            color: company.isActive ? '#28a745' : '#dc3545',
                            fontWeight: '600',
                            marginLeft: '4px'
                          }}>
                            {company.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </p>

                        <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                          <strong>Created:</strong> {company.createdAt ? new Date(company.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          }) : 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', fontSize: '14px', color: '#6c757d' }}>
                          <strong>Last Updated:</strong> {company.lastUpdatedAt ? new Date(company.lastUpdatedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          }) : 'N/A'}
                        </p>
                      </div>
                    </div>
                    
                    <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #dee2e6' }}>
                      <h5 style={{ margin: '0 0 8px 0', color: '#495057', fontSize: '14px' }}>Links:</h5>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        {company.websiteUrl && (
                          <a 
                            href={company.websiteUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            style={{ 
                              color: '#007bff', 
                              textDecoration: 'none', 
                              padding: '6px 12px',
                              border: '1px solid #007bff',
                              borderRadius: '4px',
                              fontSize: '12px',
                              fontWeight: '500',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              background: 'white',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => {
                              e.target.style.background = '#007bff';
                              e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                              e.target.style.background = 'white';
                              e.target.style.color = '#007bff';
                            }}
                          >
                            <span style={{ fontSize: '14px' }}>🌐</span>
                            Visit Website
                          </a>
                        )}
                        {company.chatUrl && (
                          <a 
                            href={company.chatUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            style={{ 
                              color: '#007bff', 
                              textDecoration: 'none', 
                              padding: '6px 12px',
                              border: '1px solid #007bff',
                              borderRadius: '4px',
                              fontSize: '12px',
                              fontWeight: '500',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              background: 'white',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => {
                              e.target.style.background = '#007bff';
                              e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                              e.target.style.background = 'white';
                              e.target.style.color = '#007bff';
                            }}
                          >
                            <span style={{ fontSize: '14px' }}>💬</span>
                            Open Chat
                          </a>
                        )}
                        {company.docPaths && (
                          <a 
                            href={company.docPaths} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            style={{ 
                              color: '#007bff', 
                              textDecoration: 'none', 
                              padding: '6px 12px',
                              border: '1px solid #007bff',
                              borderRadius: '4px',
                              fontSize: '12px',
                              fontWeight: '500',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              background: 'white',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => {
                              e.target.style.background = '#007bff';
                              e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                              e.target.style.background = 'white';
                              e.target.style.color = '#007bff';
                            }}
                          >
                            <span style={{ fontSize: '14px' }}>📚</span>
                            Knowledge Base
                          </a>
                        )}
                      </div>
                    </div>
                    <br/>
                  </div>
                  
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <p style={{ color: '#6c757d', fontStyle: 'italic', margin: '0 0 10px 0' }}>
                  No companies found for this user.
                </p>
                <p style={{ color: '#6c757d', fontSize: '14px', margin: 0 }}>
                  This user hasn't created any companies yet.
                </p>
              </div>
            )}
          </ModalContent>
        </Modal>
      )}
    </AdminPageLayout>
  );
};

export default AdminUsersPage; 