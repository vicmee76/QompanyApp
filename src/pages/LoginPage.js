import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import userService from '../api/UserService';
import authService from '../api/AuthService';
import Snackbar from '../components/ui/Snackbar';

const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at center, #e2ebf8 0%, #e2ebf8 25%, white 50%, white 75%, white 100%);
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
  min-height: 0;
`;

const FormCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  max-width: 500px;
  width: 100%;
  padding: 32px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.04);
`;

const FormTitle = styled.h1`
  font-size: 28px;
  font-weight: 700;
  line-height: 36px;
  color: rgb(20 38 69);
  margin-bottom: 8px;
  text-align: left;
`;

const FormSubtitle = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 24px;
  color: #6b7280;
  margin-bottom: 32px;
  text-align: left;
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
  color: #111111;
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
  
  &:hover {
    color: rgb(8, 129, 255);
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

const SignUpLink = styled.p`
  text-align: center;
  font-size: 14px;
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
`;

const ForgotPasswordLink = styled.div`
  text-align: right;
  margin-top: 8px;
  
  a {
    font-size: 14px;
    color: rgb(8, 129, 255);
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      color: rgb(20, 38, 69);
    }
  }
`;

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    document.title = 'Qompany - Sign in';
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    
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
        const { ok, data } = await userService.loginUser({
          email: formData.email,
          password: formData.password,
        });
        
        if (ok) {
          // Store authentication data
          authService.setAuthData(data.data);
          
          setSuccess(true);
          setSuccessMessage('Login successful! Redirecting to dashboard...');
          setTimeout(() => navigate('/dashboard'));
        } else {
          setApiError(data.message || 'Login failed.');
        }
      } catch (err) {
        console.error('Login error:', err);
        setApiError('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <LoginContainer>
      <Header />
      <MainContent>
        <FormCard>
          <FormTitle>Sign in</FormTitle>
          <FormSubtitle>Welcome back! Please sign in to your account</FormSubtitle>
          
          <Snackbar
            isVisible={!!apiError}
            message={apiError}
            type="error"
            onClose={() => setApiError('')}
          />
          <Snackbar
            isVisible={!!success}
            message={successMessage}
            type="success"
            onClose={() => setSuccess(false)}
          />
          
          <Form onSubmit={handleSubmit}>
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
                  placeholder="Enter your password"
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
            
            <ForgotPasswordLink>
              <a href="#forgot-password">Forgot your password?</a>
            </ForgotPasswordLink>
            
            <PrimaryButton type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </PrimaryButton>
            
            <SignUpLink>
              Don't have an account? <Link to="/signup">Sign up</Link>
            </SignUpLink>
          </Form>
        </FormCard>
      </MainContent>
    </LoginContainer>
  );
};

export default LoginPage; 