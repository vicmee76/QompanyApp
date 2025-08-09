import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import authService from '../api/AuthService';
import Snackbar from '../components/ui/Snackbar';
import { useNavigate } from 'react-router-dom';
import companyService from '../api/CompanyService';
import 'react-country-state-city/dist/react-country-state-city.css';
import UserPageLayout from '../components/layout/UserPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';

// Custom wide container for Create Company page
const CreateCompanyContainer = styled.div`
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

// Custom Create Company Layout that bypasses Container width constraint
const CreateCompanyLayout = styled.div`
  padding-top: 80px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
  margin-left: ${props => props.isAdmin ? '130px' : '0'};
  transition: margin-left 0.3s ease;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

const CountryStateRow = styled.div`
  display: flex;
  gap: 16px;
  @media (max-width: 700px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const CountryStateGroup = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  max-width: 600px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
`;

const FormTitle = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: rgb(20 38 69);
  margin-bottom: 8px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #111;
`;

const Input = styled.input`
  height: 48px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111;
  transition: border-color 0.3s ease;
  &::placeholder { color: #9ca3af; }
  &:focus { outline: none; border-color: rgb(8, 129, 255); }
`;


const PrimaryButton = styled.button`
  height: 48px;
  border-radius: 8px;
  background-color: rgb(8, 129, 255);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  &:hover { background-color: rgb(20, 38, 69); }
  &:disabled { background-color: #9ca3af; cursor: not-allowed; }
`;

const BackArrow = styled.span`
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  font-size: 22px;
  margin-right: 12px;
  color: rgb(20 38 69);
  transition: color 0.2s;
  &:hover {
    color: rgb(8, 129, 255);
  }
`;


const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];

const CreateCompanyPage = () => {
  const navigate = useNavigate();
  const user = authService.getUser();
  const [formData, setFormData] = useState({
    companyName: '',
    country: 'Nigeria', // set default
    state: '',
    streetAddress: '',
    registrationNumber: '',
    websiteUrl: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    document.title = 'Qompany - Create Company';
  }, []);

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.streetAddress.trim()) newErrors.streetAddress = 'Street address is required';
    if (!formData.registrationNumber.trim()) newErrors.registrationNumber = 'Registration number is required';
    if (!formData.websiteUrl.trim()) newErrors.websiteUrl = 'Website URL is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccess(false);
    if (validateForm()) {
      setLoading(true);
      try {
        const { ok, data } = await companyService.createCompany({
          userId: user.userId,
          ...formData
        });
        if (ok) {
          setSuccess(true);
          setTimeout(() => {
            navigate(`/upload-knowledge-base/${data.data._id}`);
          }, 2000);
        } else {
          setApiError(data.message || 'Failed to create company.');
        }
      } catch (err) {
        setApiError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <CreateCompanyLayout isAdmin={authService.getUserRole() === 'admin'}>
      <CreateCompanyContainer>
        <ContentCard>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
            <BackArrow onClick={() => navigate('/dashboard')} title="Back to dashboard">←</BackArrow>
            <FormTitle style={{ marginBottom: 0 }}>Create Company</FormTitle>
          </div>
          <br></br>
          <Snackbar
            isVisible={!!apiError}
            message={apiError}
            type="error"
            onClose={() => setApiError('')}
          />
          <Snackbar
            isVisible={!!success}
            message="Company created successfully! Redirecting..."
            type="success"
            onClose={() => setSuccess(false)}
          />
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                placeholder="Enter company name"
                disabled={loading}
              />
              {errors.companyName && <span style={{ color: 'red', fontSize: '12px' }}>{errors.companyName}</span>}
            </FormGroup>
            <Row>
              <FormGroup>
                <Label htmlFor="registrationNumber">Registration Number</Label>
                <Input
                  id="registrationNumber"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleInputChange}
                  placeholder="Enter registration number"
                  disabled={loading}
                />
                {errors.registrationNumber && <span style={{ color: 'red', fontSize: '12px' }}>{errors.registrationNumber}</span>}
              </FormGroup>
              <FormGroup>
                <Label htmlFor="websiteUrl">Website URL</Label>
                <Input
                  id="websiteUrl"
                  name="websiteUrl"
                  value={formData.websiteUrl}
                  onChange={handleInputChange}
                  placeholder="Enter website URL"
                  disabled={loading}
                />
                {errors.websiteUrl && <span style={{ color: 'red', fontSize: '12px' }}>{errors.websiteUrl}</span>}
              </FormGroup>
            </Row>
            <FormGroup>
              <Label htmlFor="streetAddress">Street Address</Label>
              <Input
                id="streetAddress"
                name="streetAddress"
                value={formData.streetAddress}
                onChange={handleInputChange}
                placeholder="Enter street address"
                disabled={loading}
              />
              {errors.streetAddress && <span style={{ color: 'red', fontSize: '12px' }}>{errors.streetAddress}</span>}
            </FormGroup>
            {/* Replace country and state dropdowns with new components */}
            <CountryStateRow>
              <CountryStateGroup>
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  name="country"
                  value="Nigeria"
                  disabled
                />
              </CountryStateGroup>
              <CountryStateGroup>
                <Label htmlFor="state">State</Label>
                <select
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={e => {
                    setFormData(prev => ({ ...prev, state: e.target.value }));
                    if (errors.state) setErrors(prev => ({ ...prev, state: '' }));
                  }}
                  disabled={loading}
                  style={{ height: '48px', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '14px', padding: '12px 16px', color: '#111' }}
                >
                  <option value="">Select state...</option>
                  {NIGERIAN_STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                {errors.state && <span style={{ color: 'red', fontSize: '12px' }}>{errors.state}</span>}
              </CountryStateGroup>
            </CountryStateRow>

            <br></br>
            <PrimaryButton type="submit" disabled={loading}>
              {loading ? 'Creating company...' : 'Create Company'}
            </PrimaryButton>
          </Form>
        </ContentCard>
      </CreateCompanyContainer>
    </CreateCompanyLayout>
  );
};

export default CreateCompanyPage; 