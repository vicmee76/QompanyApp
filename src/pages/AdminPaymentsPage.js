import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';
import PaymentService from '../api/PaymentService';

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
    <CrumbCurrent>Payments</CrumbCurrent>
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
  
  &.cancelled {
    background: #f3f4f6;
    color: #6b7280;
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
  max-width: 400px;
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
  padding: 20px;
`;

const ModalSection = styled.div`
  margin-bottom: 24px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;



const GridItem = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px;
  border-radius: 8px;
`;

const GridItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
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

const StatusBadgeModal = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  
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
  
  &.cancelled {
    background: #f3f4f6;
    color: #374151;
  }
`;

const TabContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 24px;
  background: white;
  border-radius: 8px 8px 0 0;
  overflow: hidden;
`;

const TabButton = styled.button`
  flex: 1;
  padding: 16px 24px;
  background: ${props => props.active ? '#f8fafc' : 'white'};
  border: none;
  border-bottom: 3px solid ${props => props.active ? '#2563eb' : 'transparent'};
  color: ${props => props.active ? '#2563eb' : '#6b7280'};
  font-size: 14px;
  font-weight: ${props => props.active ? '600' : '500'};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.active ? '#f8fafc' : '#f9fafb'};
    color: ${props => props.active ? '#2563eb' : '#374151'};
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.25);
  }
`;

const AnalyticsCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 20px;
`;

const AnalyticsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Column4 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Column8 = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
`;

const StatCard = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const PieChart = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  position: relative;
  margin: 0 auto;
  background: conic-gradient(
    ${props => props.colors.map((color, index) =>
  `${color} ${props.percentages[index]}% ${props.percentages[index + 1] || 100}%`
).join(', ')}
  );
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60%;
    height: 60%;
    background: white;
    border-radius: 50%;
  }
`;

const ChartLegend = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 10px;
  margin-top: 8px;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const LegendColor = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: ${props => props.color};
`;

const StatValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
`;

const StatChange = styled.div`
  font-size: 12px;
  margin-top: 8px;
  font-weight: 500;
  
  &.positive {
    color: #059669;
  }
  
  &.negative {
    color: #dc2626;
  }
  
  &.neutral {
    color: #6b7280;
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
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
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
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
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
    </SkeletonTableHeader>
    <SkeletonTableBody>
      {Array.from({ length: 6 }, (_, index) => (
        <SkeletonTableRow key={index}>
          <SkeletonCell />
          <SkeletonCell />
          <SkeletonCell />
          <SkeletonBadge />
          <SkeletonCell />
          <SkeletonCell />
          <SkeletonButton />
        </SkeletonTableRow>
      ))}
    </SkeletonTableBody>
  </SkeletonTable>
);

// Analytics Skeleton Components
const SkeletonAnalyticsCard = styled.div`
  background: white;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  margin-bottom: 20px;
`;

const SkeletonAnalyticsTitle = styled(SkeletonPulse)`
  height: 16px;
  width: 200px;
  background: #e5e7eb;
  border-radius: 4px;
  margin-bottom: 16px;
`;

const SkeletonAnalyticsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
`;

const SkeletonAnalyticsItem = styled.div`
  background: white;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  border-left: 4px solid #e5e7eb;
`;

const SkeletonStatusLabel = styled(SkeletonPulse)`
  height: 12px;
  width: 80px;
  background: #e5e7eb;
  border-radius: 4px;
  margin-bottom: 8px;
`;

const SkeletonCount = styled(SkeletonPulse)`
  height: 20px;
  width: 60px;
  background: #e5e7eb;
  border-radius: 4px;
  margin-bottom: 4px;
`;

const SkeletonLabel = styled(SkeletonPulse)`
  height: 12px;
  width: 100px;
  background: #e5e7eb;
  border-radius: 4px;
  margin-bottom: 8px;
`;

const SkeletonAmount = styled(SkeletonPulse)`
  height: 16px;
  width: 80px;
  background: #e5e7eb;
  border-radius: 4px;
  margin-bottom: 4px;
`;

const AnalyticsSkeleton = () => (
  <>
    <SkeletonAnalyticsCard>
      <SkeletonAnalyticsTitle />
      <SkeletonAnalyticsGrid>
        {Array.from({ length: 4 }, (_, index) => (
          <SkeletonAnalyticsItem key={index}>
            <SkeletonStatusLabel />
            <SkeletonCount />
            <SkeletonLabel />
            <SkeletonAmount />
            <SkeletonLabel />
          </SkeletonAnalyticsItem>
        ))}
      </SkeletonAnalyticsGrid>
    </SkeletonAnalyticsCard>
    
    <SkeletonAnalyticsCard>
      <SkeletonAnalyticsTitle />
      <SkeletonAnalyticsGrid>
        {Array.from({ length: 4 }, (_, index) => (
          <SkeletonAnalyticsItem key={index}>
            <SkeletonStatusLabel />
            <SkeletonCount />
            <SkeletonLabel />
            <SkeletonAmount />
            <SkeletonLabel />
          </SkeletonAnalyticsItem>
        ))}
      </SkeletonAnalyticsGrid>
    </SkeletonAnalyticsCard>
  </>
);

const AdminPaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  const [filters, setFilters] = useState({
    search: '',
    transactionStatus: '',
    reference: '',
    startDate: '',
    endDate: ''
  });
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [activeTab, setActiveTab] = useState('payments');
  const [analytics, setAnalytics] = useState({
    totalPayments: 0,
    totalRevenue: 0,
    totalAmount: 0,
    successfulPayments: 0,
    failedPayments: 0,
    pendingPayments: 0,
    cancelledPayments: 0,
    averageAmount: 0,
    countByStatus: {},
    amountByStatus: {},
    subscriptionStats: [],
    loading: false
  });

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  useEffect(() => {
    fetchPayments();
    fetchAnalytics();
  }, []);

  const fetchPayments = async (page = 1, limit = 10, filterParams = {}) => {
    try {
      setLoading(true);
      setError(null);

      const paymentService = new PaymentService();

      // Map filter parameters to API parameters
      const apiParams = {
        page: page,
        limit: limit,
        ...(filterParams.search && { search: filterParams.search }),
        ...(filterParams.transactionStatus && { transactionStatus: filterParams.transactionStatus }),
        ...(filterParams.reference && { reference: filterParams.reference }),
        ...(filterParams.startDate && { startDate: filterParams.startDate }),
        ...(filterParams.endDate && { endDate: filterParams.endDate })
      };

      const result = await paymentService.getAllPayments(apiParams);

      if (result.ok && result.data.data) {
        const paymentsData = result.data.data.payments || result.data.data;
        setPayments(paymentsData);

        // Update pagination state
        setPagination({
          page: result.data.data.page || page,
          limit: result.data.data.limit || limit,
          total: result.data.data.total || 0,
          totalPages: result.data.data.totalPages || 0
        });
      } else {
        setError(result.data?.message || 'Failed to fetch payments');
      }
    } catch (err) {
      console.error('Error fetching payments:', err);
      setError('An error occurred while fetching payments');
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      setAnalytics(prev => ({ ...prev, loading: true }));

      const paymentService = new PaymentService();
      const result = await paymentService.getPaymentStatistics();

      if (result.ok && result.data.data) {
        const stats = result.data.data;
        const countByStatus = stats.countByStatus || {};
        const amountByStatus = stats.amountByStatus || {};

        // Calculate total successful amount for revenue
        const totalRevenue = amountByStatus.successful || 0;

        // Calculate average amount
        const averageAmount = stats.totalCount > 0 ? (stats.totalAmount / stats.totalCount) : 0;

        setAnalytics({
          totalPayments: stats.totalCount || 0,
          totalRevenue: totalRevenue,
          totalAmount: stats.totalAmount || 0,
          successfulPayments: countByStatus.successful || 0,
          failedPayments: countByStatus.failed || 0,
          pendingPayments: countByStatus.pending || 0,
          cancelledPayments: countByStatus.cancelled || 0,
          averageAmount: averageAmount,
          countByStatus: countByStatus,
          amountByStatus: amountByStatus,
          subscriptionStats: stats.subscriptionStats || [],
          loading: false
        });
      } else {
        console.error('Failed to fetch analytics:', result.data?.message);
        setAnalytics(prev => ({ ...prev, loading: false }));
      }
    } catch (err) {
      console.error('Error fetching analytics:', err);
      setAnalytics(prev => ({ ...prev, loading: false }));
    }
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

  const getStatusBadge = (status) => {
    const statusText = {
      'successful': 'Successful',
      'success': 'Successful',
      'failed': 'Failed',
      'pending': 'Pending',
      'cancelled': 'Cancelled'
    };

    return (
      <StatusBadge className={status}>
        {statusText[status] || status}
      </StatusBadge>
    );
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchPayments(newPage, pagination.limit, filters);
    }
  };

  const handleItemsPerPageChange = (newLimit) => {
    setPagination(prev => ({
      ...prev,
      page: 1,
      limit: parseInt(newLimit)
    }));
    fetchPayments(1, parseInt(newLimit), filters);
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));

    // For search input, add a small delay to avoid too many API calls
    if (filterType === 'search') {
      clearTimeout(window.searchTimeout);
      window.searchTimeout = setTimeout(() => {
        fetchPayments(1, pagination.limit, newFilters);
      }, 500);
    } else {
      fetchPayments(1, pagination.limit, newFilters);
    }
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      search: '',
      transactionStatus: '',
      reference: '',
      startDate: '',
      endDate: ''
    };
    setFilters(clearedFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchPayments(1, pagination.limit, clearedFilters);
  };

  const handleViewDetails = (payment) => {
    setSelectedPayment(payment);
    setShowDetailsModal(true);
  };

  const handleCloseModal = () => {
    setSelectedPayment(null);
    setShowDetailsModal(false);
  };

  return (
    <>
      <AdminPageLayout>
        <WelcomeRow>
          <WelcomeSection>
            <WelcomeText>
              <WelcomeTitle>Payments Management</WelcomeTitle>
              <WelcomeSubtitle>View and manage all payment transactions in the system</WelcomeSubtitle>
            </WelcomeText>
            <Breadcrumbs />
          </WelcomeSection>
        </WelcomeRow>

        <ContentCard>
          {/* Tab Navigation */}
          <TabContainer>
            <TabButton
              active={activeTab === 'payments'}
              onClick={() => setActiveTab('payments')}
            >
              Payments
            </TabButton>
            <TabButton
              active={activeTab === 'analytics'}
              onClick={() => setActiveTab('analytics')}
            >
              Payment Analytics
            </TabButton>
          </TabContainer>

          {activeTab === 'payments' && (
            <>
              {/* Filter Section */}
              <FilterSection>
                <FilterTitle>Filter Payments</FilterTitle>
                <FilterGrid>
                  <FilterGroup>
                    <FilterLabel>Search</FilterLabel>
                    <FilterInput
                      type="text"
                      placeholder="Search by reference, user, or email..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                    />
                  </FilterGroup>

                  <FilterGroup>
                    <FilterLabel>Transaction Status</FilterLabel>
                    <FilterSelect
                      value={filters.transactionStatus}
                      onChange={(e) => handleFilterChange('transactionStatus', e.target.value)}
                    >
                      <option value="">All Statuses</option>
                      <option value="pending">Pending</option>
                      <option value="successful">Successful</option>
                      <option value="failed">Failed</option>
                      <option value="cancelled">Cancelled</option>
                    </FilterSelect>
                  </FilterGroup>

                  <FilterGroup>
                    <FilterLabel>Payment Reference</FilterLabel>
                    <FilterInput
                      type="text"
                      placeholder="Enter payment reference..."
                      value={filters.reference}
                      onChange={(e) => handleFilterChange('reference', e.target.value)}
                    />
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
              </FilterSection>

              {loading ? (
                <TableSkeleton />
              ) : error ? (
                <ErrorState>
                  <h3>Error Loading Payments</h3>
                  <p>{error}</p>
                </ErrorState>
              ) : payments.length === 0 ? (
                <EmptyState>
                  <EmptyStateIcon>💳</EmptyStateIcon>
                  <EmptyStateTitle>No Payments Found</EmptyStateTitle>
                  <EmptyStateMessage>
                    No payment transactions found in the system.
                  </EmptyStateMessage>
                </EmptyState>
              ) : (
                <>
                  <Table>
                    <thead>
                      <tr>
                        <TableHeader>User</TableHeader>
                        <TableHeader>Plan</TableHeader>
                        <TableHeader>Amount</TableHeader>
                        <TableHeader>Reference</TableHeader>
                        <TableHeader>Status</TableHeader>
                        <TableHeader>Payment Date</TableHeader>
                        <TableHeader>Actions</TableHeader>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((payment) => (
                        <TableRow key={payment._id}>
                          <TableCell data-label="User">
                            {payment.userId ? (
                              typeof payment.userId === 'object' ?
                                `${payment.userId.firstName} ${payment.userId.lastName}` :
                                payment.userId
                            ) : 'N/A'}
                            <br />
                            <small style={{ color: '#6b7280' }}>
                              {payment.userId?.email || 'N/A'}
                            </small>
                          </TableCell>
                          <TableCell data-label="Plan">
                            {payment.subscriptionPlanId?.subscriptionPlanName || 'N/A'}
                          </TableCell>
                          <TableCell data-label="Amount" style={{ fontWeight: 'bold' }}>
                            {payment.amountPaid ? formatPrice(payment.amountPaid) : '0.00'}
                          </TableCell>
                          <TableCell data-label="Reference">
                            {payment.reference || 'N/A'}
                          </TableCell>
                          <TableCell data-label="Status">
                            {getStatusBadge(payment.transactionStatus)}
                          </TableCell>
                          <TableCell data-label="Payment Date">
                            {payment.paidAt ? formatDate(payment.paidAt) : 'N/A'}
                          </TableCell>
                          <TableCell data-label="Actions">
                            <ViewDetailsButton onClick={() => handleViewDetails(payment)}>
                              View Details
                            </ViewDetailsButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </tbody>
                  </Table>
                </>
              )}

              {/* Pagination Controls */}
              <PaginationControls>
                <PaginationLeft>
                  <PageInfo>
                    {pagination.total > 0 ? (
                      <>
                        Showing <PageNumber>
                          {((pagination.page - 1) * pagination.limit) + 1}
                        </PageNumber> to <PageNumber>
                          {Math.min(pagination.page * pagination.limit, pagination.total)}
                        </PageNumber> of <PageNumber>{pagination.total}</PageNumber> payments
                      </>
                    ) : (
                      <>No payments found</>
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
            </>
          )}

          {activeTab === 'analytics' && (
            <>
              <AnalyticsCard>

                {analytics.loading ? (
                  <AnalyticsSkeleton />
                ) : (
                  <>
                    {/* Detailed Status Breakdown */}
                    <div style={{
                      padding: '16px',
                      borderRadius: '8px',
                      marginBottom: '20px'
                    }}>

                      <h4 style={{ margin: '0 0 16px 0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                        Transaction Status Statistics
                      </h4>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                        {Object.entries(analytics.countByStatus).map(([status, count]) => {
                          const amount = analytics.amountByStatus[status] || 0;
                          const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
                          const statusColor = {
                            'successful': '#059669',
                            'pending': '#d97706',
                            'failed': '#dc2626',
                            'cancelled': '#6b7280'
                          }[status] || '#6b7280';

                          return (
                            <div key={status} style={{
                              background: 'white',
                              padding: '16px',
                              borderRadius: '8px',
                              border: '1px solid #e5e7eb',
                              borderLeft: `4px solid ${statusColor}`
                            }}>
                              <div style={{
                                fontSize: '12px',
                                fontWeight: '600',
                                color: statusColor,
                                textTransform: 'uppercase',
                                marginBottom: '8px'
                              }}>
                                {statusLabel}
                              </div>
                              <div style={{ fontSize: '20px', fontWeight: '700', color: '#111827', marginBottom: '4px' }}>
                                {count.toLocaleString()}
                              </div>
                              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                                Transactions
                              </div>
                              <div style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>
                                {formatPrice(amount)}
                              </div>
                              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                                Total Amount
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Subscription Statistics */}
                    {analytics.subscriptionStats.length > 0 && (
                      <div style={{
                        padding: '16px',
                        borderRadius: '8px',
                        marginTop: '20px'
                      }}>
                        <h4 style={{ margin: '0 0 16px 0', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                          Subscription Plan Statistics
                        </h4>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                          {analytics.subscriptionStats.map((plan) => {
                            const planColor = {
                              'FREE': '#6b7280',
                              'STANDARD': '#059669',
                              'BUSINESS': '#2563eb',
                              'PREMIUM': '#d97706'
                            }[plan.plan] || '#6b7280';

                            const totalPlanRevenue = analytics.subscriptionStats.reduce((sum, p) => sum + p.amount, 0);
                            const revenuePercentage = totalPlanRevenue > 0 ? (plan.amount / totalPlanRevenue) * 100 : 0;

                            return (
                              <div key={plan.plan} style={{
                                background: 'white',
                                padding: '16px',
                                borderRadius: '8px',
                                border: '1px solid #e5e7eb',
                                borderLeft: `4px solid ${planColor}`
                              }}>
                                <div style={{
                                  fontSize: '12px',
                                  fontWeight: '600',
                                  color: planColor,
                                  textTransform: 'uppercase',
                                  marginBottom: '8px'
                                }}>
                                  {plan.plan}
                                </div>
                                <div style={{ fontSize: '20px', fontWeight: '700', color: '#111827', marginBottom: '4px' }}>
                                  {plan.count.toLocaleString()}
                                </div>
                                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                                  Subscriptions
                                </div>
                                <div style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>
                                  {formatPrice(plan.amount)}
                                </div>
                                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                                  Total Revenue
                                </div>
                                <div style={{ fontSize: '12px', color: planColor, fontWeight: '500' }}>
                                  {revenuePercentage.toFixed(1)}% of total revenue
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <br /><br />

                    <AnalyticsGrid>
                      {/* Column 4: Total Revenue and Average Payment Amount */}


                      <Column4>
                        <StatCard>
                          <StatValue>{formatPrice(analytics.totalRevenue)}</StatValue>
                          <StatLabel>Total Revenue</StatLabel>
                          <PieChart
                            colors={['#059669', '#d97706', '#dc2626']}
                            percentages={[
                              (analytics.amountByStatus.successful || 0) / (analytics.totalRevenue || 1) * 100,
                              (analytics.amountByStatus.pending || 0) / (analytics.totalRevenue || 1) * 100,
                              (analytics.amountByStatus.failed || 0) / (analytics.totalRevenue || 1) * 100
                            ]}
                          />
                          <ChartLegend>
                            <LegendItem>
                              <LegendColor color="#059669" />
                              <span>Successful</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#d97706" />
                              <span>Pending</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#dc2626" />
                              <span>Failed</span>
                            </LegendItem>
                          </ChartLegend>
                        </StatCard>

                        <StatCard>
                          <StatValue>{formatPrice(analytics.averageAmount)}</StatValue>
                          <StatLabel>Average Payment Amount</StatLabel>
                          <PieChart
                            colors={['#059669', '#d97706', '#dc2626', '#6b7280']}
                            percentages={[
                              (analytics.amountByStatus.successful || 0) / (analytics.totalAmount || 1) * 100,
                              (analytics.amountByStatus.pending || 0) / (analytics.totalAmount || 1) * 100,
                              (analytics.amountByStatus.failed || 0) / (analytics.totalAmount || 1) * 100,
                              (analytics.amountByStatus.cancelled || 0) / (analytics.totalAmount || 1) * 100
                            ]}
                          />
                          <ChartLegend>
                            <LegendItem>
                              <LegendColor color="#059669" />
                              <span>Successful</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#d97706" />
                              <span>Pending</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#dc2626" />
                              <span>Failed</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#6b7280" />
                              <span>Cancelled</span>
                            </LegendItem>
                          </ChartLegend>
                        </StatCard>
                      </Column4>

                      {/* Column 8: All other charts */}
                      <Column8>
                        <StatCard>
                          <StatValue>{analytics.totalPayments.toLocaleString()}</StatValue>
                          <StatLabel>Total Payments</StatLabel>
                          <PieChart
                            colors={['#059669', '#d97706', '#dc2626', '#6b7280']}
                            percentages={[
                              (analytics.successfulPayments / analytics.totalPayments) * 100,
                              (analytics.pendingPayments / analytics.totalPayments) * 100,
                              (analytics.failedPayments / analytics.totalPayments) * 100,
                              (analytics.cancelledPayments / analytics.totalPayments) * 100
                            ]}
                          />
                          <ChartLegend>
                            <LegendItem>
                              <LegendColor color="#059669" />
                              <span>Successful</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#d97706" />
                              <span>Pending</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#dc2626" />
                              <span>Failed</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#6b7280" />
                              <span>Cancelled</span>
                            </LegendItem>
                          </ChartLegend>
                        </StatCard>

                        <StatCard>
                          <StatValue>{analytics.successfulPayments.toLocaleString()}</StatValue>
                          <StatLabel>Successful Payments</StatLabel>
                          <StatChange className="positive">
                            {analytics.totalPayments > 0 ?
                              `${((analytics.successfulPayments / analytics.totalPayments) * 100).toFixed(1)}% success rate` :
                              'No data'
                            }
                          </StatChange>
                          <PieChart
                            colors={['#059669', '#e5e7eb']}
                            percentages={[
                              (analytics.successfulPayments / analytics.totalPayments) * 100,
                              100 - (analytics.successfulPayments / analytics.totalPayments) * 100
                            ]}
                          />
                          <ChartLegend>
                            <LegendItem>
                              <LegendColor color="#059669" />
                              <span>Success Rate</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#e5e7eb" />
                              <span>Other</span>
                            </LegendItem>
                          </ChartLegend>
                        </StatCard>

                        <StatCard>
                          <StatValue>{analytics.failedPayments.toLocaleString()}</StatValue>
                          <StatLabel>Failed Payments</StatLabel>
                          <StatChange className="negative">
                            {analytics.totalPayments > 0 ?
                              `${((analytics.failedPayments / analytics.totalPayments) * 100).toFixed(1)}% failure rate` :
                              'No data'
                            }
                          </StatChange>
                          <PieChart
                            colors={['#dc2626', '#e5e7eb']}
                            percentages={[
                              (analytics.failedPayments / analytics.totalPayments) * 100,
                              100 - (analytics.failedPayments / analytics.totalPayments) * 100
                            ]}
                          />
                          <ChartLegend>
                            <LegendItem>
                              <LegendColor color="#dc2626" />
                              <span>Failure Rate</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#e5e7eb" />
                              <span>Other</span>
                            </LegendItem>
                          </ChartLegend>
                        </StatCard>

                        <StatCard>
                          <StatValue>{analytics.pendingPayments.toLocaleString()}</StatValue>
                          <StatLabel>Pending Payments</StatLabel>
                          <PieChart
                            colors={['#d97706', '#e5e7eb']}
                            percentages={[
                              (analytics.pendingPayments / analytics.totalPayments) * 100,
                              100 - (analytics.pendingPayments / analytics.totalPayments) * 100
                            ]}
                          />
                          <ChartLegend>
                            <LegendItem>
                              <LegendColor color="#d97706" />
                              <span>Pending Rate</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#e5e7eb" />
                              <span>Other</span>
                            </LegendItem>
                          </ChartLegend>
                        </StatCard>

                        <StatCard>
                          <StatValue>{analytics.cancelledPayments.toLocaleString()}</StatValue>
                          <StatLabel>Cancelled Payments</StatLabel>
                          <PieChart
                            colors={['#6b7280', '#e5e7eb']}
                            percentages={[
                              (analytics.cancelledPayments / analytics.totalPayments) * 100,
                              100 - (analytics.cancelledPayments / analytics.totalPayments) * 100
                            ]}
                          />
                          <ChartLegend>
                            <LegendItem>
                              <LegendColor color="#6b7280" />
                              <span>Cancelled Rate</span>
                            </LegendItem>
                            <LegendItem>
                              <LegendColor color="#e5e7eb" />
                              <span>Other</span>
                            </LegendItem>
                          </ChartLegend>
                        </StatCard>
                      </Column8>
                    </AnalyticsGrid>


                  </>



                )}
              </AnalyticsCard>
            </>
          )}

          {/* Payment Details Modal */}
          {showDetailsModal && selectedPayment && (
            <Modal onClick={handleCloseModal}>
              <ModalContent onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                  <ModalTitle>Payment Details</ModalTitle>
                  <CloseButton onClick={handleCloseModal}>×</CloseButton>
                </ModalHeader>
                <ModalBody>
                  <ModalSection>
                    <GridItem>

                      <GridItemContent>
                        <GridDetailRow>
                          <GridDetailLabel>Reference:</GridDetailLabel>
                          <GridDetailValue>
                            {selectedPayment.reference || 'N/A'}
                          </GridDetailValue>
                        </GridDetailRow>
                        <GridDetailRow>
                          <GridDetailLabel>User:</GridDetailLabel>
                          <GridDetailValue>
                            {selectedPayment.userId ? (
                              typeof selectedPayment.userId === 'object' ?
                                `${selectedPayment.userId.firstName} ${selectedPayment.userId.lastName}` :
                                selectedPayment.userId
                            ) : 'N/A'}
                          </GridDetailValue>
                        </GridDetailRow>
                        <GridDetailRow>
                          <GridDetailLabel>Email:</GridDetailLabel>
                          <GridDetailValue>
                            {selectedPayment.userId?.email || 'N/A'}
                          </GridDetailValue>
                        </GridDetailRow>
                        <GridDetailRow>
                          <GridDetailLabel>Amount:</GridDetailLabel>
                          <GridDetailValue style={{ fontWeight: 'bold' }}>
                            {selectedPayment.amountPaid ? formatPrice(selectedPayment.amountPaid) : 'N/A'}
                          </GridDetailValue>
                        </GridDetailRow>
                        <GridDetailRow>
                          <GridDetailLabel>Subscription Plan:</GridDetailLabel>
                          <GridDetailValue>
                            {selectedPayment.subscriptionPlanId?.subscriptionPlanName || 'N/A'}
                          </GridDetailValue>
                        </GridDetailRow>
                        <GridDetailRow>
                          <GridDetailLabel>Status:</GridDetailLabel>
                          <GridDetailValue>
                            <StatusBadgeModal className={selectedPayment.transactionStatus}>
                              {selectedPayment.transactionStatus?.toUpperCase() || 'N/A'}
                            </StatusBadgeModal>
                          </GridDetailValue>
                        </GridDetailRow>
                        <GridDetailRow>
                          <GridDetailLabel>Payment Date:</GridDetailLabel>
                          <GridDetailValue>
                            {selectedPayment.paidAt ? formatDate(selectedPayment.paidAt) : 'N/A'}
                          </GridDetailValue>
                        </GridDetailRow>
                        <GridDetailRow>
                          <GridDetailLabel>Created:</GridDetailLabel>
                          <GridDetailValue>
                            {selectedPayment.createdAt ? formatDate(selectedPayment.createdAt) : 'N/A'}
                          </GridDetailValue>
                        </GridDetailRow>

                        <GridDetailRow>
                          <GridDetailLabel>Updated:</GridDetailLabel>
                          <GridDetailValue>
                            {selectedPayment.updatedAt ? formatDate(selectedPayment.updatedAt) : 'N/A'}
                          </GridDetailValue>
                        </GridDetailRow>
                      </GridItemContent>
                    </GridItem>
                  </ModalSection>
                </ModalBody>
              </ModalContent>
            </Modal>
          )}
        </ContentCard>
      </AdminPageLayout>
    </>
  );
};

export default AdminPaymentsPage; 