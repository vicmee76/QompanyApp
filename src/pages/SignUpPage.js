import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/layout/Header';
import userService from '../api/UserService';
import Snackbar from '../components/ui/Snackbar';

const SignUpContainer = styled.div`
  min-height: 100vh;
  background: radial-gradient(circle at center, #e2ebf8 0%, #e2ebf8 25%, white 50%, white 75%, white 100%);
  display: flex;
  flex-direction: column;
  
  @media (max-width: 768px) {
    min-height: 100vh;
    background: radial-gradient(circle at center, #e2ebf8 0%, #f0f5fc 50%, white 100%);
  }
  
  
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  min-height: 0;
  
  @media (max-width: 768px) {
    padding: 24px 20px;
    align-items: flex-start;
    padding-top: 32px;
  }
  
  @media (max-width: 480px) {
    padding: 20px 16px;
    padding-top: 24px;
  }
  
  @media (max-width: 360px) {
    padding: 16px 12px;
    padding-top: 20px;
  }
`;

const FormCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  padding: 32px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.04);
  
  @media (max-width: 768px) {
    padding: 28px;
    border-radius: 10px;
    box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.06);
  }
  
  @media (max-width: 480px) {
    padding: 24px;
    border-radius: 8px;
    margin: 0 auto;
  }
  
  @media (max-width: 360px) {
    padding: 20px;
    border-radius: 6px;
  }
`;

const FormTitle = styled.h1`
  font-size: clamp(24px, 4vw, 28px);
  font-weight: 700;
  line-height: 1.3;
  color:rgb(20 38 69);
  margin-bottom: 8px;
  text-align: left;
  
  @media (max-width: 768px) {
    margin-bottom: 6px;
  }
  
  @media (max-width: 480px) {
    text-align: center;
    margin-bottom: 6px;
  }
`;

const FormSubtitle = styled.p`
  font-size: clamp(13px, 2vw, 14px);
  font-weight: 400;
  line-height: 1.5;
  color: #6b7280;
  margin-bottom: 32px;
  text-align: left;
  
  @media (max-width: 768px) {
    margin-bottom: 24px;
  }
  
  @media (max-width: 480px) {
    text-align: center;
    margin-bottom: 20px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  @media (max-width: 768px) {
    gap: 14px;
  }
  
  @media (max-width: 480px) {
    gap: 12px;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  
  @media (max-width: 480px) {
    gap: 6px;
  }
`;

const Label = styled.label`
  font-size: clamp(13px, 2vw, 14px);
  font-weight: 500;
  color: #111111;
  
  @media (max-width: 480px) {
    font-weight: 600;
  }
`;

const Input = styled.input`
  height: 48px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111111;
  transition: border-color 0.3s ease;
  
  &::placeholder {
    color: #9ca3af;
  }
  
  &:focus {
    outline: none;
    border-color: rgb(8, 129, 255);
    box-shadow: 0 0 0 3px rgba(8, 129, 255, 0.1);
  }
  
  @media (max-width: 768px) {
    height: 50px;
    font-size: 16px; /* Prevents zoom on iOS */
  }
  
  @media (max-width: 480px) {
    height: 52px;
    padding: 14px 16px;
    border-radius: 6px;
  }
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const PasswordInput = styled.input`
  height: 48px;
  padding: 12px 16px;
  padding-right: 48px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111111;
  transition: border-color 0.3s ease;
  width: 100%;
  
  &::placeholder {
    color: #9ca3af;
  }
  
  &:focus {
    outline: none;
    border-color: rgb(8, 129, 255);
    box-shadow: 0 0 0 3px rgba(8, 129, 255, 0.1);
  }
  
  @media (max-width: 768px) {
    height: 50px;
    font-size: 16px; /* Prevents zoom on iOS */
  }
  
  @media (max-width: 480px) {
    height: 52px;
    padding: 14px 16px;
    padding-right: 52px;
    border-radius: 6px;
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #6b7280;
  transition: color 0.3s ease;
  min-width: 40px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: rgb(8, 129, 255);
  }
  
  @media (max-width: 480px) {
    right: 8px;
    min-width: 44px;
    min-height: 44px;
    padding: 8px;
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 8px;
  
  @media (max-width: 480px) {
    gap: 10px;
    margin-top: 6px;
  }
`;

const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  margin-top: 2px;
  accent-color:rgb(8, 129, 255);
  
  @media (max-width: 480px) {
    width: 18px;
    height: 18px;
    margin-top: 1px;
  }
`;

const CheckboxLabel = styled.label`
  font-size: clamp(13px, 2vw, 14px);
  color: #6b7280;
  line-height: 1.4;
  
  @media (max-width: 480px) {
    line-height: 1.3;
  }
`;

const PrimaryButton = styled.button`
  height: 48px;
  border-radius: 8px;
  background-color: rgb(8, 129, 255);
  color: #ffffff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: rgb(20, 38, 69);
  }
  
  &:disabled {
    background-color: #9ca3af;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    height: 44px;
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    height: 42px;
    font-size: 14px;
    border-radius: 6px;
    font-weight: 600;
  }
`;

const LoginLink = styled.p`
  text-align: center;
  font-size: clamp(13px, 2vw, 14px);
  color: #6b7280;
  margin-top: 24px;
  
  a {
    color: rgb(20, 38, 69);
    text-decoration: none;
    font-weight: 500;
    &:hover {
      color: rgb(8, 129, 255);
    }
  }
  
  @media (max-width: 768px) {
    margin-top: 20px;
  }
  
  @media (max-width: 480px) {
    margin-top: 16px;
  }
`;

const NameRow = styled.div`
  display: flex;
  gap: 16px;
  
  @media (max-width: 640px) {
    flex-direction: column;
    gap: 12px;
  }
  
  @media (max-width: 480px) {
    gap: 8px;
  }
`;

const SignUpPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get selected plan ID from navigation state
  const selectedPlanId = location.state?.selectedPlanId;


  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    document.title = 'Qompany - Sign up';
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    setApiError('');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (formData.password.length > 128) newErrors.password = 'Password must be less than 128 characters';
    else if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-={}\[\]|\\:;"'<>,.?/~`]).+$/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter and one special character';
    }
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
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

        const { ok, data } = await userService.registerUser({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
        });

        if (!ok) {
          setApiError(data.message || 'Registration failed.');
        } else {
          setSuccess(true);
          // Navigate to VerifyToken page with the user ID and selectedPlanId
          setTimeout(() => navigate(`/verify-token/${data.data._id}`, { 
            state: { selectedPlanId: selectedPlanId } 
          }));
        }
      } catch (err) {
        setApiError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <SignUpContainer>
      <Header />
      <MainContent>
        <FormCard>
          <FormTitle>Sign up</FormTitle>
          <FormSubtitle>Create your account to get started</FormSubtitle>
          <Snackbar
            isVisible={!!apiError}
            message={apiError}
            type="error"
            onClose={() => setApiError('')}
          />
          <Snackbar
            isVisible={!!success}
            message="Registration successful! Redirecting..."
            type="success"
            onClose={() => setSuccess(false)}
          />
          <Form onSubmit={handleSubmit}>
            <NameRow>
              <FormGroup style={{ flex: 1 }}>
                <Label htmlFor="firstName">First name</Label>
                <Input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter your first name"
                  disabled={loading}
                />
                {errors.firstName && <span style={{ color: 'red', fontSize: '12px' }}>{errors.firstName}</span>}
              </FormGroup>
              <FormGroup style={{ flex: 1 }}>
                <Label htmlFor="lastName">Last name</Label>
                <Input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter your last name"
                  disabled={loading}
                />
                {errors.lastName && <span style={{ color: 'red', fontSize: '12px' }}>{errors.lastName}</span>}
              </FormGroup>
            </NameRow>
            <FormGroup>
              <Label htmlFor="email">Email address</Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                disabled={loading}
              />
              {errors.email && <span style={{ color: 'red', fontSize: '12px' }}>{errors.email}</span>}
            </FormGroup>
            <FormGroup>
              <Label htmlFor="password">Password</Label>
              <InputWrapper>
                <PasswordInput
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Create a password"
                  disabled={loading}
                />
                <PasswordToggle type="button" onClick={togglePasswordVisibility} tabIndex={-1}>
                  {showPassword ? (
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                      <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                    </svg>
                  )}
                </PasswordToggle>
              </InputWrapper>
              {errors.password && <span style={{ color: 'red', fontSize: '12px' }}>{errors.password}</span>}
            </FormGroup>
            <FormGroup>
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <InputWrapper>
                <PasswordInput
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your password"
                  disabled={loading}
                />
                <PasswordToggle type="button" onClick={toggleConfirmPasswordVisibility} tabIndex={-1}>
                  {showConfirmPassword ? (
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                      <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                    </svg>
                  )}
                </PasswordToggle>
              </InputWrapper>
              {errors.confirmPassword && <span style={{ color: 'red', fontSize: '12px' }}>{errors.confirmPassword}</span>}
            </FormGroup>
            <CheckboxGroup>
              <Checkbox
                type="checkbox"
                id="agreeToTerms"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleInputChange}
                disabled={loading}
              />
              <CheckboxLabel htmlFor="agreeToTerms">
                I agree to the Terms of Service and Privacy Policy
              </CheckboxLabel>
            </CheckboxGroup>
            {errors.agreeToTerms && <span style={{ color: 'red', fontSize: '12px' }}>{errors.agreeToTerms}</span>}
            <br></br>
            <PrimaryButton type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'}
            </PrimaryButton>
            <LoginLink>
              Already have an account? <a href="/login">Sign in</a>
            </LoginLink>
          </Form>
        </FormCard>
      </MainContent>
    </SignUpContainer>
  );
};

export default SignUpPage; 