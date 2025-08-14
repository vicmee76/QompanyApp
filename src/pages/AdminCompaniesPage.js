import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';
import companyService from '../api/CompanyService';
import chatService from '../api/ChatService';

const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 16px;
  }
`;

const TitleCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
`;

const BreadcrumbsWrapper = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  margin-left: auto;

  @media (max-width: 768px) {
    margin-left: 0;
    justify-content: center;
    font-size: 13px;
  }
`;

const CrumbLink = styled.button`
  background: none;
  border: none;
  color: #007bff;
  cursor: pointer;
  font-size: 14px;
  padding: 0;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`;

const CrumbSeparator = styled.span`
  color: #6c757d;
`;

const CrumbCurrent = styled.span`
  color: #333;
  font-weight: 500;
`;

const PageTitle = styled.h1`
  color: #333;
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 16px 0;

  @media (max-width: 768px) {
    font-size: 18px;
    margin: 0 0 12px 0;
    text-align: center;
  }
`;

const PageDescription = styled.p`
  color: #6c757d;
  font-size: 16px;
  margin: 0 0 32px 0;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 14px;
    margin: 0 0 20px 0;
    text-align: center;
    line-height: 1.4;
  }
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
    width: 100%;
    justify-content: stretch;
    align-items: stretch;
  }
`;

const TableTitle = styled.h2`
  margin: 0;
  color: #333;
  font-size: 16px;
  font-weight: 600;
  
  @media (max-width: 768px) {
    text-align: center;
    margin-bottom: 8px;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    width: 100%;
    flex-direction: row;
    gap: 12px;
    flex-wrap: wrap;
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

const CompaniesTable = styled.table`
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
  font-weight: 500;
  color: #333;
  font-size: 15px;
  font-family: 'Satoshi', sans-serif;
  border-right: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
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
  font-size: 15px;
  font-weight: 300;
  font-family: 'Satoshi', sans-serif;
  border-right: 1px solid #e0e0e0;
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
      font-family: 'Satoshi', sans-serif;
    }
    
    &:last-child {
      border-bottom: none;
    }
    
    &:nth-last-child(2) {
      border-bottom: 1px solid #e0e0e0;
    }
  }
`;

const ActionButton = styled.button`
  border: 1px solid;
  background: transparent;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: 12px;
  
  &:hover:not(:disabled) {
    color: white;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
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

const ModalTitle = styled.h2`
  margin: 0 0 24px 0;
  color: #333;
  font-size: 20px;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 18px;
    margin: 0 0 20px 0;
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

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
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

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
  color: #6c757d;
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  ${({ status }) => {
    if (status === 'active') return 'background: #d4edda; color: #155724;';
    if (status === 'inactive') return 'background: #f8d7da; color: #721c24;';
    return 'background: #e2e3e5; color: #383d41;';
  }}
`;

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

const ModalContentWrapper = styled.div`
  padding: 32px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 16px;
  background-color: white;

  @media (max-width: 768px) {
    padding: 20px;
    border-radius: 4px;
  }
`;



const ModalGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const ModalField = styled.p`
  margin: 0 0 16px 0;
  font-size: 14px;
  color: #6c757d;

  @media (max-width: 768px) {
    margin: 0 0 12px 0;
    font-size: 13px;
  }
`;

const ModalLinksSection = styled.div`
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #dee2e6;

  @media (max-width: 768px) {
    margin-top: 20px;
    padding-top: 16px;
  }
`;

const ModalLinksTitle = styled.h5`
  margin: 0 0 16px 0;
  color: #495057;
  font-size: 16px;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 14px;
    margin: 0 0 12px 0;
  }
`;

const ModalLinksContainer = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;

const ErrorMessage = styled.div`
  background: #f8d7da;
  color: #721c24;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 16px;
  border: 1px solid #f5c6cb;
`;

const Breadcrumbs = () => (
  <BreadcrumbsWrapper aria-label="breadcrumb">
    <CrumbLink onClick={() => window.history.back()}>Dashboard</CrumbLink>
    <CrumbSeparator>&gt;</CrumbSeparator>
    <CrumbCurrent>Companies Management</CrumbCurrent>
  </BreadcrumbsWrapper>
);

const AdminCompaniesPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    companyName: '',
    registrationNumber: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  const [actionLoading, setActionLoading] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [chatCount, setChatCount] = useState(0);
  const [chatCountLoading, setChatCountLoading] = useState(false);

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  // Fetch companies when component mounts or pagination changes
  useEffect(() => {
    fetchCompanies();
  }, [pagination.page, pagination.limit]);

  const fetchCompanies = async (searchFilters = null) => {
    setLoading(true);
    setError(null);
    try {
      const filtersToUse = searchFilters || filters;
      const result = await companyService.getAllCompanies({
        page: pagination.page,
        limit: pagination.limit,
        ...filtersToUse
      });

      if (result.ok) {
        setCompanies(result.data.data.companies || []);
        setPagination(prev => ({
          ...prev,
          total: result.data.data.total || 0,
          totalPages: result.data.data.totalPages || 0
        }));
      } else {
        setError(result.data.message || 'Failed to fetch companies');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching companies');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchCompanies(filters);
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleRefresh = async () => {
    const clearedFilters = { companyName: '', registrationNumber: '' };
    setFilters(clearedFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
    setLoading(true);
    setError(null);
    try {
      const result = await companyService.getAllCompanies({ page: 1, limit: pagination.limit });
      if (result.ok) {
        setCompanies(result.data.data.companies || []);
        setPagination(prev => ({
          ...prev,
          total: result.data.data.total || 0,
          totalPages: result.data.data.totalPages || 0
        }));
      } else {
        setError(result.data.message || 'Failed to fetch companies');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching companies');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (company) => {
    setSelectedCompany(company);
    setShowDetailsModal(true);
    setChatCountLoading(true);
    
    try {
      const result = await chatService.countChatsByCompanyId(company._id);
      console.log(result);
      if (result.ok) {
        setChatCount(result.data.count || 0);
      } else {
        console.error('Failed to fetch chat count:', result.message);
        setChatCount(0);
      }
    } catch (error) {
      console.error('Error fetching chat count:', error);
      setChatCount(0);
    } finally {
      setChatCountLoading(false);
    }
  };

  const handleToggleStatus = async (company) => {
    setActionLoading(true);
    try {
      let result;
      if (company.isActive) {
        result = await companyService.deactivateCompany(company._id);
      } else {
        result = await companyService.activateCompany(company._id);
      }

      if (result.ok) {
        // Update the company in the local state
        setCompanies(prevCompanies => 
          prevCompanies.map(c => 
            c._id === company._id 
              ? { ...c, isActive: !c.isActive }
              : c
          )
        );
        
        // Show success message (you can add a toast notification here)
        console.log(`Company ${company.isActive ? 'deactivated' : 'activated'} successfully`);
      } else {
        // Show error message
        console.error(result.message || 'Failed to update company status');
      }
    } catch (error) {
      console.error('Error updating company status:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleItemsPerPageChange = (newLimit) => {
    setPagination(prev => ({ 
      ...prev, 
      page: 1, 
      limit: parseInt(newLimit) 
    }));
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

  const renderSkeletonTable = () => {
    const skeletonRows = Array.from({ length: pagination.limit }, (_, index) => (
      <SkeletonRow key={index}>
        <SkeletonCell flex={1.5} /> {/* Company Name */}
        <SkeletonCell flex={1.2} /> {/* Registration Number */}
        <SkeletonCell flex={0.8} /> {/* Country */}
        <SkeletonCell flex={0.8} /> {/* State */}
        <SkeletonCell flex={1.0} /> {/* Domain Slug */}
        <SkeletonBadge /> {/* Status */}
        <SkeletonCell flex={1.2} /> {/* Created */}
        <SkeletonCell flex={1.5} /> {/* Actions */}
      </SkeletonRow>
    ));

    return (
      <SkeletonTable>
        <SkeletonHeader>
          <SkeletonHeaderCell flex={1.5} />
          <SkeletonHeaderCell flex={1.2} />
          <SkeletonHeaderCell flex={0.8} />
          <SkeletonHeaderCell flex={0.8} />
          <SkeletonHeaderCell flex={1.0} />
          <SkeletonHeaderCell flex={0.8} />
          <SkeletonHeaderCell flex={1.2} />
          <SkeletonHeaderCell flex={1.5} />
        </SkeletonHeader>
        {skeletonRows}
      </SkeletonTable>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <AdminPageLayout>
      {/* Title and Description Card */}
      <ContentCard>
        <TitleCardHeader>
          <div>
            <PageTitle>Companies Management</PageTitle>
            <PageDescription>
              Manage and monitor all registered companies in the system. View company details, 
              track their status, and access their associated resources.
            </PageDescription>
          </div>
          <Breadcrumbs />
        </TitleCardHeader>
      </ContentCard>

      {/* Main Content Card */}
      <ContentCard>
        {error && <ErrorMessage>{error}</ErrorMessage>}

        <FilterContainer>
          <TableTitle>Companies List</TableTitle>
          <FilterGroup>
            <FilterInput
              type="text"
              placeholder="Filter by company name..."
              value={filters.companyName}
              onChange={(e) => handleFilterChange('companyName', e.target.value)}
            />
            <FilterInput
              type="text"
              placeholder="Filter by registration number..."
              value={filters.registrationNumber}
              onChange={(e) => handleFilterChange('registrationNumber', e.target.value)}
            />
            <FilterButton onClick={handleFilter} disabled={loading}>
              Filter
            </FilterButton>
            <RefreshButton onClick={handleRefresh} disabled={loading}>
              Refresh
            </RefreshButton>
          </FilterGroup>
        </FilterContainer>

        {loading ? (
          renderSkeletonTable()
        ) : (
          <>
            <CompaniesTable>
              <thead>
                <tr>
                  <TableHeader>Company Name</TableHeader>
                  <TableHeader>Registration Number</TableHeader>
                  <TableHeader>Country</TableHeader>
                  <TableHeader>State</TableHeader>
                  <TableHeader>Domain Slug</TableHeader>
                  <TableHeader>Status</TableHeader>
                  <TableHeader>Created</TableHeader>
                  <TableHeader>Actions</TableHeader>
                </tr>
              </thead>
              <tbody>
                {companies.map((company) => (
                  <tr key={company._id}>
                    <TableCell data-label="Company Name">{company.companyName}</TableCell>
                    <TableCell data-label="Registration Number">{company.registrationNumber || 'N/A'}</TableCell>
                    <TableCell data-label="Country">{company.country || 'N/A'}</TableCell>
                    <TableCell data-label="State">{company.state || 'N/A'}</TableCell>
                    <TableCell data-label="Domain Slug">{company.domainSlug || 'N/A'}</TableCell>
                    <TableCell data-label="Status">
                      <StatusBadge status={company.isActive ? 'active' : 'inactive'}>
                        {company.isActive ? 'Active' : 'Inactive'}
                      </StatusBadge>
                    </TableCell>
                    <TableCell data-label="Created">{formatDate(company.createdAt)}</TableCell>
                    <TableCell data-label="Actions">
                      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>

                      <SwitchContainer>
                          <Switch>
                            <input
                              type="checkbox"
                              checked={company.isActive}
                              onChange={() => handleToggleStatus(company)}
                              disabled={actionLoading}
                            />
                            <span className="slider"></span>
                          </Switch>
                        </SwitchContainer>
                        
                        <ViewButton
                          onClick={() => handleViewDetails(company)}
                          disabled={actionLoading}
                        >
                          View Details
                        </ViewButton>
                        
                      </div>
                    </TableCell>
                  </tr>
                ))}
              </tbody>
            </CompaniesTable>

            {companies.length === 0 && !loading && (
              <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
                <p>No companies found.</p>
              </div>
            )}

            <PaginationControls>
              <PaginationLeft>
                <PageInfo>
                  {pagination.total > 0 ? (
                    <>
                      Showing <PageNumber>
                        {((pagination.page - 1) * pagination.limit) + 1}
                      </PageNumber> to <PageNumber>
                        {Math.min(pagination.page * pagination.limit, pagination.total)}
                      </PageNumber> of <PageNumber>{pagination.total}</PageNumber> companies
                    </>
                  ) : (
                    <>No companies found</>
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
          </>
        )}

        {/* Company Details Modal */}
        {showDetailsModal && selectedCompany && (
          <Modal>
            <ModalContent>
              <CloseButton 
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedCompany(null);
                  setChatCount(0);
                  setChatCountLoading(false);
                }}
              >
                ×
              </CloseButton>
              <ModalTitle>
                Company Details: {selectedCompany.companyName}
              </ModalTitle>
              <div>
                <ModalContentWrapper>
                  <ModalTitle>
                    {selectedCompany.companyName}
                  </ModalTitle>
                  
                  <ModalGrid>
                    <div>
                      <ModalField>
                        <strong>Registration Number:</strong> {selectedCompany.registrationNumber || 'N/A'}
                      </ModalField>
                      <ModalField>
                        <strong>Country:</strong> {selectedCompany.country || 'N/A'}
                      </ModalField>
                      <ModalField>
                        <strong>State:</strong> {selectedCompany.state || 'N/A'}
                      </ModalField>
                      <ModalField>
                        <strong>Street Address:</strong> {selectedCompany.streetAddress || 'N/A'}
                      </ModalField>
                      <ModalField>
                        <strong>Domain Slug:</strong> {selectedCompany.domainSlug || 'N/A'}
                      </ModalField>
                    </div>
                    
                    <div>
                      <ModalField>
                        <strong>Status:</strong> 
                        <span style={{ marginLeft: '8px' }}>
                          <StatusBadge status={selectedCompany.isActive ? 'active' : 'inactive'}>
                            {selectedCompany.isActive ? 'Active' : 'Inactive'}
                          </StatusBadge>
                        </span>
                      </ModalField>
                      <ModalField>
                        <strong>Has Knowledge Base:</strong> {selectedCompany.hasKnowledgeBase ? 'Yes' : 'No'}
                      </ModalField>
                      <ModalField>
                        <strong>Total Chats:</strong> 
                        {chatCountLoading ? (
                          <span style={{ marginLeft: '8px', color: '#007bff' }}>Loading...</span>
                        ) : (
                          <span style={{ marginLeft: '8px' }}>
                            <StatusBadge status="active" style={{ 
                              background: '#007bff', 
                              color: 'white',
                              fontSize: '12px',
                              padding: '6px 12px',
                              borderRadius: '16px',
                              fontWeight: '600'
                            }}>
                              {chatCount.toLocaleString()} chats
                            </StatusBadge>
                          </span>
                        )}
                      </ModalField>
                      <ModalField>
                        <strong>Created:</strong> {formatDate(selectedCompany.createdAt)}
                      </ModalField>
                      <ModalField>
                        <strong>Last Updated:</strong> {formatDate(selectedCompany.lastUpdatedAt)}
                      </ModalField>
                    </div>
                  </ModalGrid>
                  
                  <ModalLinksSection>
                    <ModalLinksTitle>Links:</ModalLinksTitle>
                    <ModalLinksContainer>
                      {selectedCompany.websiteUrl && (
                        <a 
                          href={selectedCompany.websiteUrl} 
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
                      {selectedCompany.chatUrl && (
                        <a 
                          href={selectedCompany.chatUrl} 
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
                      {selectedCompany.docPaths && (
                        <a 
                          href={selectedCompany.docPaths} 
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
                    </ModalLinksContainer>
                  </ModalLinksSection>
                </ModalContentWrapper>
              </div>
            </ModalContent>
          </Modal>
        )}
      </ContentCard>
    </AdminPageLayout>
  );
};

export default AdminCompaniesPage; 