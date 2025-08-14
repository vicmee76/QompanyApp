import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import SubscriptionPlanService from '../api/SubscriptionPlanService';
import { checkAuthAndRedirect } from '../utils/authUtils';

const ContentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
`;

const ContentTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 20px;
    text-align: center;
  }
`;

const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 20px;
    margin-bottom: 16px;
  }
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
    <CrumbCurrent>Subscription Plans</CrumbCurrent>
  </BreadcrumbsWrapper>
);

const HeadingSection = () => (
  <WelcomeRow>
    <WelcomeSection>
      <WelcomeText>
        <WelcomeTitle>Subscription Plans Management</WelcomeTitle>
        <WelcomeSubtitle>Create, edit, and manage subscription plans for your platform. Configure pricing, features, and billing cycles.</WelcomeSubtitle>
      </WelcomeText>
      <Breadcrumbs />
    </WelcomeSection>
  </WelcomeRow>
);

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
  min-height: 400px;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
  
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

const PlanStatus = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => props.active ? '#dcfce7' : '#fef2f2'};
  color: ${props => props.active ? '#166534' : '#dc2626'};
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
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  flex: 1;
  
  &.edit {
    background: rgb(20, 38, 69);
    color: white;
    &:hover { background: #2563eb; }
  }
  
  &.delete {
    background: rgb(20, 38, 69);;
    color: white;
    &:hover { background: #dc2626; }
  }
  
  @media (max-width: 768px) {
    padding: 8px 12px;
    font-size: 12px;
    border-radius: 4px;
    min-height: 36px;
  }
  
  @media (max-width: 480px) {
    padding: 6px 10px;
    font-size: 11px;
    min-height: 32px;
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

const SkeletonCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 400px;
  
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

const SkeletonHeader = styled.div`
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

const SkeletonTitle = styled(SkeletonPulse)`
  height: 20px;
  width: 60%;
  margin-bottom: 8px;
`;

const SkeletonStatus = styled(SkeletonPulse)`
  height: 16px;
  width: 50px;
  border-radius: 20px;
`;

const SkeletonPrice = styled(SkeletonPulse)`
  height: 24px;
  width: 40%;
  margin-bottom: 8px;
`;

const SkeletonDescription = styled(SkeletonPulse)`
  height: 16px;
  width: 100%;
  margin-bottom: 16px;
`;

const SkeletonFeatures = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 6px;
    margin-bottom: 16px;
  }
`;

const SkeletonFeature = styled(SkeletonPulse)`
  height: 14px;
  width: 100%;
`;

const SkeletonActions = styled.div`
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

const SkeletonButton = styled(SkeletonPulse)`
  height: 36px;
  flex: 1;
  border-radius: 6px;
  
  @media (max-width: 768px) {
    height: 36px;
    border-radius: 4px;
  }
  
  @media (max-width: 480px) {
    height: 32px;
  }
`;

const SkeletonGrid = styled.div`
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

const PlanSkeleton = () => (
  <SkeletonCard>
    <SkeletonHeader>
      <SkeletonTitle />
      <SkeletonStatus />
    </SkeletonHeader>
    
    <SkeletonPrice />
    <SkeletonDescription />
    
    <SkeletonFeatures>
      <SkeletonFeature />
      <SkeletonFeature />
      <SkeletonFeature />
      <SkeletonFeature />
      <SkeletonFeature />
      <SkeletonFeature />
    </SkeletonFeatures>
    
    <SkeletonActions>
      <SkeletonButton />
      <SkeletonButton />
    </SkeletonActions>
  </SkeletonCard>
);

const LoadingState = styled.div`
  margin-top: 24px;
  
  @media (max-width: 768px) {
    margin-top: 16px;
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

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    margin-top: 24px;
  }
`;

const PaginationButton = styled.button`
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover:not(:disabled) {
    background: #f9fafb;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PageInfo = styled.span`
  color: #6b7280;
  font-size: 14px;
  
  @media (max-width: 768px) {
    text-align: center;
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
  font-size: 24px;
  font-weight: 600;
  color: #111827;
  margin: 0;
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

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const Select = styled.select`
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const CheckboxGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const CheckboxItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  accent-color: #3b82f6;
`;

const CheckboxLabel = styled.label`
  font-size: 14px;
  color: #374151;
  cursor: pointer;
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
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
  
  &:hover {
    background: #f9fafb;
  }
`;

const CreateButton = styled.button`
  padding: 12px 24px;
  border: none;
  background: black;
  color: white;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  
  &:hover {
    background: #374151;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

const DeleteModal = styled.div`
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

const DeleteModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  width: 90%;
  max-width: 500px;
  text-align: center;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 20px;
    width: 95%;
  }
`;

const DeleteModalTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 16px 0;
`;

const DeleteModalMessage = styled.p`
  font-size: 16px;
  color: #6b7280;
  margin: 0 0 24px 0;
  line-height: 1.5;
`;

const DeleteModalActions = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const DeleteModalButton = styled.button`
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  
  &.cancel {
    background: #f3f4f6;
    color: #374151;
    
    &:hover {
      background: #e5e7eb;
    }
  }
  
  &.confirm {
    background: #dc2626;
    color: white;
    
    &:hover {
      background: #b91c1c;
    }
    
    &:disabled {
      background: #9ca3af;
      cursor: not-allowed;
    }
  }
`;

const CreatePlanModal = ({
  isOpen,
  onClose,
  formData,
  onInputChange,
  onCheckboxChange,
  onSubmit,
  isCreating
}) => {
  if (!isOpen) return null;

  return (
    <Modal onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Create Subscription Plan</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        <Form onSubmit={onSubmit}>
          <FormRow>
            <FormGroup>
              <Label>Plan Name *</Label>
              <Input
                type="text"
                value={formData.subscriptionPlanName}
                onChange={(e) => onInputChange('subscriptionPlanName', e.target.value)}
                placeholder="e.g., Basic, Pro, Enterprise"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Price ($)</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => onInputChange('price', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <Label>Company Count</Label>
              <Input
                type="number"
                min="1"
                value={formData.companyCount}
                onChange={(e) => onInputChange('companyCount', parseInt(e.target.value) || 1)}
              />
            </FormGroup>
            <FormGroup>
              <Label>Team Member Count</Label>
              <Input
                type="number"
                min="1"
                value={formData.teamMemberCount}
                onChange={(e) => onInputChange('teamMemberCount', parseInt(e.target.value) || 1)}
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <Label>Daily Question Count</Label>
              <Input
                type="number"
                min="1"
                value={formData.dailyQuestionCount}
                onChange={(e) => onInputChange('dailyQuestionCount', parseInt(e.target.value) || 100)}
              />
            </FormGroup>
            <FormGroup>
              <Label>Max Question Listing</Label>
              <Input
                type="number"
                min="1"
                value={formData.maxQuestionListing}
                onChange={(e) => onInputChange('maxQuestionListing', parseInt(e.target.value) || 10)}
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <Label>Max Document Size (MB)</Label>
              <Input
                type="number"
                min="1"
                value={formData.maxDocSize}
                onChange={(e) => onInputChange('maxDocSize', parseInt(e.target.value) || 10)}
              />
            </FormGroup>
            <FormGroup>
              <Label>Support Level</Label>
              <Select
                value={formData.supportLevel}
                onChange={(e) => onInputChange('supportLevel', e.target.value)}
              >
                <option value="None">None</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </Select>
            </FormGroup>
          </FormRow>

          <FormGroup>
            <Label>Analytics Level</Label>
            <Select
              value={formData.analyticsLevel}
              onChange={(e) => onInputChange('analyticsLevel', e.target.value)}
            >
              <option value="None">None</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>Premium Features</Label>
            <CheckboxGroup>
              <CheckboxItem>
                <Checkbox
                  type="checkbox"
                  checked={formData.isWebScraping}
                  onChange={(e) => onCheckboxChange('isWebScraping', e.target.checked)}
                />
                <CheckboxLabel>Web Scraping</CheckboxLabel>
              </CheckboxItem>
              <CheckboxItem>
                <Checkbox
                  type="checkbox"
                  checked={formData.isAdvanceAi}
                  onChange={(e) => onCheckboxChange('isAdvanceAi', e.target.checked)}
                />
                <CheckboxLabel>Advanced AI</CheckboxLabel>
              </CheckboxItem>
              <CheckboxItem>
                <Checkbox
                  type="checkbox"
                  checked={formData.isApiAccess}
                  onChange={(e) => onCheckboxChange('isApiAccess', e.target.checked)}
                />
                <CheckboxLabel>API Access</CheckboxLabel>
              </CheckboxItem>
              <CheckboxItem>
                <Checkbox
                  type="checkbox"
                  checked={formData.isCustomBranding}
                  onChange={(e) => onCheckboxChange('isCustomBranding', e.target.checked)}
                />
                <CheckboxLabel>Custom Branding</CheckboxLabel>
              </CheckboxItem>
            </CheckboxGroup>
          </FormGroup>

          <FormGroup>
            <CheckboxItem>
              <Checkbox disabled={true}
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => onCheckboxChange('isActive', e.target.checked)}
              />
              <CheckboxLabel>Active Plan</CheckboxLabel>
            </CheckboxItem>
          </FormGroup>

          <ModalActions>
            <CancelButton type="button" onClick={onClose}>
              Cancel
            </CancelButton>
            <CreateButton type="submit" disabled={isCreating || !formData.subscriptionPlanName}>
              {isCreating ? 'Creating...' : 'Create Plan'}
            </CreateButton>
          </ModalActions>
        </Form>
      </ModalContent>
    </Modal>
  );
};

const EditPlanModal = ({
  isOpen,
  onClose,
  formData,
  onInputChange,
  onCheckboxChange,
  onSubmit,
  isEditing
}) => {
  if (!isOpen) return null;

  return (
    <Modal onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Edit Subscription Plan</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        <Form onSubmit={onSubmit}>
          <FormRow>
            <FormGroup>
              <Label>Plan Name *</Label>
              <Input
                type="text"
                value={formData.subscriptionPlanName}
                onChange={(e) => onInputChange('subscriptionPlanName', e.target.value)}
                placeholder="e.g., Basic, Pro, Enterprise"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Price ($)</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => onInputChange('price', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <Label>Company Count</Label>
              <Input
                type="number"
                min="1"
                value={formData.companyCount}
                onChange={(e) => onInputChange('companyCount', parseInt(e.target.value) || 1)}
              />
            </FormGroup>
            <FormGroup>
              <Label>Team Member Count</Label>
              <Input
                type="number"
                min="1"
                value={formData.teamMemberCount}
                onChange={(e) => onInputChange('teamMemberCount', parseInt(e.target.value) || 1)}
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <Label>Daily Question Count</Label>
              <Input
                type="number"
                min="1"
                value={formData.dailyQuestionCount}
                onChange={(e) => onInputChange('dailyQuestionCount', parseInt(e.target.value) || 100)}
              />
            </FormGroup>
            <FormGroup>
              <Label>Max Question Listing</Label>
              <Input
                type="number"
                min="1"
                value={formData.maxQuestionListing}
                onChange={(e) => onInputChange('maxQuestionListing', parseInt(e.target.value) || 10)}
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <Label>Max Document Size (MB)</Label>
              <Input
                type="number"
                min="1"
                value={formData.maxDocSize}
                onChange={(e) => onInputChange('maxDocSize', parseInt(e.target.value) || 10)}
              />
            </FormGroup>
            <FormGroup>
              <Label>Support Level</Label>
              <Select
                value={formData.supportLevel}
                onChange={(e) => onInputChange('supportLevel', e.target.value)}
              >
                <option value="None">None</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </Select>
            </FormGroup>
          </FormRow>

          <FormGroup>
            <Label>Analytics Level</Label>
            <Select
              value={formData.analyticsLevel}
              onChange={(e) => onInputChange('analyticsLevel', e.target.value)}
            >
              <option value="None">None</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>Premium Features</Label>
            <CheckboxGroup>
              <CheckboxItem>
                <Checkbox
                  type="checkbox"
                  checked={formData.isWebScraping}
                  onChange={(e) => onCheckboxChange('isWebScraping', e.target.checked)}
                />
                <CheckboxLabel>Web Scraping</CheckboxLabel>
              </CheckboxItem>
              <CheckboxItem>
                <Checkbox
                  type="checkbox"
                  checked={formData.isAdvanceAi}
                  onChange={(e) => onCheckboxChange('isAdvanceAi', e.target.checked)}
                />
                <CheckboxLabel>Advanced AI</CheckboxLabel>
              </CheckboxItem>
              <CheckboxItem>
                <Checkbox
                  type="checkbox"
                  checked={formData.isApiAccess}
                  onChange={(e) => onCheckboxChange('isApiAccess', e.target.checked)}
                />
                <CheckboxLabel>API Access</CheckboxLabel>
              </CheckboxItem>
              <CheckboxItem>
                <Checkbox
                  type="checkbox"
                  checked={formData.isCustomBranding}
                  onChange={(e) => onCheckboxChange('isCustomBranding', e.target.checked)}
                />
                <CheckboxLabel>Custom Branding</CheckboxLabel>
              </CheckboxItem>
            </CheckboxGroup>
          </FormGroup>

          <FormGroup>
            <CheckboxItem>
              <Checkbox
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => onCheckboxChange('isActive', e.target.checked)}
              />
              <CheckboxLabel>Active Plan</CheckboxLabel>
            </CheckboxItem>
          </FormGroup>

          <ModalActions>
            <CancelButton type="button" onClick={onClose}>
              Cancel
            </CancelButton>
            <CreateButton type="submit" disabled={isEditing || !formData.subscriptionPlanName}>
              {isEditing ? 'Updating...' : 'Update Plan'}
            </CreateButton>
          </ModalActions>
        </Form>
      </ModalContent>
    </Modal>
  );
};

const DeleteConfirmationModal = ({
  isOpen,
  onClose,
  planToDelete,
  onConfirm,
  isDeleting
}) => {
  if (!isOpen) return null;

  return (
    <DeleteModal onClick={onClose}>
      <DeleteModalContent onClick={(e) => e.stopPropagation()}>
        <DeleteModalTitle>Delete Subscription Plan</DeleteModalTitle>
        <br></br>
        <DeleteModalMessage>
          Are you sure you want to delete the "{planToDelete?.subscriptionPlanName}" plan?
          This action cannot be undone.
        </DeleteModalMessage>

        <br></br>
        <DeleteModalActions>
          <DeleteModalButton
            className="cancel"
            onClick={onClose}
            disabled={isDeleting}
          >
            No, Cancel
          </DeleteModalButton>
          <DeleteModalButton
            className="confirm"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Yes, Delete'}
          </DeleteModalButton>
        </DeleteModalActions>
      </DeleteModalContent>
    </DeleteModal>
  );
};

const AdminSubscriptionPlansPage = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creatingPlan, setCreatingPlan] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingPlan, setDeletingPlan] = useState(false);
  const [planToDelete, setPlanToDelete] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(false);
  const [planToEdit, setPlanToEdit] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  const [formData, setFormData] = useState({
    subscriptionPlanName: '',
    companyCount: 1,
    price: 0,
    dailyQuestionCount: 100,
    maxDocSize: 10,
    maxQuestionListing: 10,
    supportLevel: 'None',
    analyticsLevel: 'None',
    isWebScraping: false,
    isAdvanceAi: false,
    isApiAccess: false,
    isCustomBranding: false,
    teamMemberCount: 1,
    isActive: true
  });

  const subscriptionPlanService = new SubscriptionPlanService();

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  const fetchPlans = async (page = 1, limit = 10) => {
    try {
      setLoading(true);
      setError(null);

      const response = await subscriptionPlanService.getAllSubscriptionPlans({ page, limit });

      if (response.ok) {
        setPlans(response.data.subscriptionPlans || []);
        setPagination({
          page: parseInt(response.data.page) || page,
          limit: parseInt(response.data.limit) || limit,
          total: response.data.total || 0,
          totalPages: response.data.totalPages || 0
        });
      } else {
        setError(response.data.message || 'Failed to fetch subscription plans');
      }
    } catch (err) {
      console.error('Error fetching plans:', err);
      setError(err.message || 'An error occurred while fetching subscription plans');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchPlans(newPage, pagination.limit);
    }
  };

  const handleDeletePlan = async (planId) => {
    if (window.confirm('Are you sure you want to delete this subscription plan?')) {
      try {
        const response = await subscriptionPlanService.deleteSubscriptionPlan(planId);
        if (response.ok) {
          // Refresh the plans list
          fetchPlans(pagination.page, pagination.limit);
        } else {
          alert(response.data.message || 'Failed to delete subscription plan');
        }
      } catch (err) {
        console.error('Error deleting plan:', err);
        alert(err.message || 'An error occurred while deleting the plan');
      }
    }
  };

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    setCreatingPlan(true);

    try {
      const response = await subscriptionPlanService.createSubscriptionPlan(formData);

      if (response.ok) {
        setShowCreateModal(false);
        // Reset form data
        setFormData({
          subscriptionPlanName: '',
          companyCount: 1,
          price: 0,
          dailyQuestionCount: 100,
          maxDocSize: 10,
          maxQuestionListing: 10,
          supportLevel: 'None',
          analyticsLevel: 'None',
          isWebScraping: false,
          isAdvanceAi: false,
          isApiAccess: false,
          isCustomBranding: false,
          teamMemberCount: 1,
          isActive: true
        });
        // Refresh the plans list
        fetchPlans(pagination.page, pagination.limit);
      } else {
        alert(response.data.message || 'Failed to create subscription plan');
      }
    } catch (err) {
      console.error('Error creating plan:', err);
      alert(err.message || 'An error occurred while creating the plan');
    } finally {
      setCreatingPlan(false);
    }
  };

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const handleCheckboxChange = useCallback((field, checked) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked
    }));
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowCreateModal(false);
  }, []);

  const handleDeleteClick = (plan) => {
    setPlanToDelete(plan);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!planToDelete) return;

    setDeletingPlan(true);
    try {
      const response = await subscriptionPlanService.deleteSubscriptionPlan(planToDelete._id);
      if (response.ok) {
        setShowDeleteModal(false);
        setPlanToDelete(null);
        // Refresh the plans list
        fetchPlans(pagination.page, pagination.limit);
      } else {
        alert(response.data.message || 'Failed to delete subscription plan');
      }
    } catch (err) {
      console.error('Error deleting plan:', err);
      alert(err.message || 'An error occurred while deleting the plan');
    } finally {
      setDeletingPlan(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setPlanToDelete(null);
  };

  const handleEditClick = (plan) => {
    setPlanToEdit(plan);
    // Populate form data with current plan values
    setFormData({
      subscriptionPlanName: plan.subscriptionPlanName || '',
      companyCount: plan.companyCount || 1,
      price: plan.price || 0,
      dailyQuestionCount: plan.dailyQuestionCount || 100,
      maxDocSize: plan.maxDocSize || 10,
      maxQuestionListing: plan.maxQuestionListing || 10,
      supportLevel: plan.supportLevel || 'None',
      analyticsLevel: plan.analyticsLevel || 'None',
      isWebScraping: plan.isWebScraping || false,
      isAdvanceAi: plan.isAdvanceAi || false,
      isApiAccess: plan.isApiAccess || false,
      isCustomBranding: plan.isCustomBranding || false,
      teamMemberCount: plan.teamMemberCount || 1,
      isActive: plan.isActive !== undefined ? plan.isActive : true
    });
    setShowEditModal(true);
  };

  const handleEditPlan = async (e) => {
    e.preventDefault();
    if (!planToEdit) return;

    setEditingPlan(true);
    try {
      // console.log('Attempting to update plan:', planToEdit._id);
      const response = await subscriptionPlanService.updateSubscriptionPlan(planToEdit._id, formData);

      if (response.ok) {
        setShowEditModal(false);
        setPlanToEdit(null);
        // Reset form data
        setFormData({
          subscriptionPlanName: '',
          companyCount: 1,
          price: 0,
          dailyQuestionCount: 100,
          maxDocSize: 10,
          maxQuestionListing: 10,
          supportLevel: 'None',
          analyticsLevel: 'None',
          isWebScraping: false,
          isAdvanceAi: false,
          isApiAccess: false,
          isCustomBranding: false,
          teamMemberCount: 1,
          isActive: true
        });
        // Refresh the plans list
        fetchPlans(pagination.page, pagination.limit);
      } else {
        const errorMessage = response.data?.message || 'Failed to update subscription plan';
        console.error('Update failed:', errorMessage);
        alert(`Update failed: ${errorMessage}`);
      }
    } catch (err) {
      console.error('Error updating plan:', err);
      let errorMessage = 'An error occurred while updating the plan';
      alert(errorMessage);
    } finally {
      setEditingPlan(false);
    }
  };

  const handleCloseEditModal = useCallback(() => {
    setShowEditModal(false);
    setPlanToEdit(null);
    // Reset form data
    setFormData({
      subscriptionPlanName: '',
      companyCount: 1,
      price: 0,
      dailyQuestionCount: 100,
      maxDocSize: 10,
      maxQuestionListing: 10,
      supportLevel: 'None',
      analyticsLevel: 'None',
      isWebScraping: false,
      isAdvanceAi: false,
      isApiAccess: false,
      isCustomBranding: false,
      teamMemberCount: 1,
      isActive: true
    });
  }, []);

  const renderPlanCard = (plan) => (
    <PlanCard key={plan._id}>
      <PlanContent>
        <PlanHeader>
          <PlanName>{plan.subscriptionPlanName}</PlanName>
          <PlanStatus active={plan.isActive}>
            {plan.isActive ? 'Active' : 'Inactive'}
          </PlanStatus>
        </PlanHeader>

        <PlanPrice>
          {plan.price.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 2 })}
          <PlanBillingCycle>/month</PlanBillingCycle>
        </PlanPrice>

        <PlanDescription>
          {plan.subscriptionPlanName} plan with {plan.dailyQuestionCount} daily questions
        </PlanDescription>

        <PlanFeatures>
          <PlanFeature className="highlight">{plan.companyCount} company{plan.companyCount > 1 ? 's' : ''}</PlanFeature>
          <PlanFeature className="highlight">{plan.dailyQuestionCount} daily questions</PlanFeature>
          <PlanFeature>{plan.maxDocSize}MB max document size</PlanFeature>
          <PlanFeature>{plan.teamMemberCount} team member{plan.teamMemberCount > 1 ? 's' : ''}</PlanFeature>
          <PlanFeature>{plan.maxQuestionListing} question listings</PlanFeature>
          <PlanFeature>{plan.supportLevel} support</PlanFeature>
          {plan.isWebScraping && <PlanFeature>Web scraping</PlanFeature>}
          {plan.isAdvanceAi && <PlanFeature>Advanced AI</PlanFeature>}
          {plan.isApiAccess && <PlanFeature>API access</PlanFeature>}
          {plan.isCustomBranding && <PlanFeature>Custom branding</PlanFeature>}
          <PlanFeature>{plan.analyticsLevel} analytics</PlanFeature>
        </PlanFeatures>
      </PlanContent>

      <PlanActions>
        <ActionButton className="edit" onClick={() => handleEditClick(plan)}>
          Edit
        </ActionButton>
        <ActionButton className="delete" onClick={() => handleDeleteClick(plan)}>
          Delete
        </ActionButton>
      </PlanActions>
    </PlanCard>
  );

  const renderPagination = () => {
    if (pagination.totalPages <= 1) return null;

    return (
      <PaginationContainer>
        <PaginationButton
          onClick={() => handlePageChange(pagination.page - 1)}
          disabled={pagination.page <= 1}
        >
          Previous
        </PaginationButton>

        <PageInfo>
          Page {pagination.page} of {pagination.totalPages} ({pagination.total} total plans)
        </PageInfo>

        <PaginationButton
          onClick={() => handlePageChange(pagination.page + 1)}
          disabled={pagination.page >= pagination.totalPages}
        >
          Next
        </PaginationButton>
      </PaginationContainer>
    );
  };

  return (
    <AdminPageLayout>
      <HeadingSection />

      <ContentCard>
        <ContentHeader>
          <ContentTitle>Subscription Plans</ContentTitle>
          <ActionButton 
            className="edit" 
            style={{ 
              background: 'rgb(8, 129, 255)',
              flex: 'none',
              whiteSpace: 'nowrap'
            }} 
            onClick={() => setShowCreateModal(true)}
          >
            + Create Plan
          </ActionButton>
        </ContentHeader>

        {loading && (
          <LoadingState>
            <SkeletonGrid>
              <PlanSkeleton />
              <PlanSkeleton />
              <PlanSkeleton />
              <PlanSkeleton />
              <PlanSkeleton />
              <PlanSkeleton />
            </SkeletonGrid>
          </LoadingState>
        )}

        {error && (
          <ErrorState>
            <p>Error: {error}</p>
            <ActionButton className="view" onClick={() => fetchPlans()}>
              Retry
            </ActionButton>
          </ErrorState>
        )}

        {!loading && !error && plans.length === 0 && (
          <EmptyState>
            <p>No subscription plans found.</p>
            <p>Create your first subscription plan to get started.</p>
          </EmptyState>
        )}

        {!loading && !error && plans.length > 0 && (
          <>
            <PlansGrid>
              {plans.map(renderPlanCard)}
            </PlansGrid>
            {renderPagination()}
          </>
        )}
      </ContentCard>

      <CreatePlanModal
        isOpen={showCreateModal}
        onClose={handleCloseModal}
        formData={formData}
        onInputChange={handleInputChange}
        onCheckboxChange={handleCheckboxChange}
        onSubmit={handleCreatePlan}
        isCreating={creatingPlan}
      />
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={handleDeleteCancel}
        planToDelete={planToDelete}
        onConfirm={handleDeleteConfirm}
        isDeleting={deletingPlan}
      />
      <EditPlanModal
        isOpen={showEditModal}
        onClose={handleCloseEditModal}
        formData={formData}
        onInputChange={handleInputChange}
        onCheckboxChange={handleCheckboxChange}
        onSubmit={handleEditPlan}
        isEditing={editingPlan}
      />
    </AdminPageLayout>
  );
};

export default AdminSubscriptionPlansPage; 