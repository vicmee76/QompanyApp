import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/layout/Header';
import userService from '../api/UserService';
import PaymentService from '../api/PaymentService';
import UserSubscriptionService from '../api/UserSubscriptionService';
import Snackbar from '../components/ui/Snackbar';
import authService from '../api/AuthService';

const VerifyContainer = styled.div`
  height: 100vh;
  background: radial-gradient(circle at center, #e2ebf8 0%, #e2ebf8 25%, white 50%, white 75%, white 100%);
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
  min-height: 0;
`;

const VerifyCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  max-width: 550px;
  width: 100%;
  padding: 32px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.04);
  text-align: center;
`;

const VerifyTitle = styled.h1`
  font-size: 20px;
  font-weight: 700;
  line-height: 36px;
  color: rgb(20 38 69);
  margin-bottom: 8px;
  text-align: left;
`;

const VerifySubtitle = styled.p`
  font-size: 12px;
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

const Input = styled.input`
  height: 48px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111111;
  transition: border-color 0.3s ease;
  text-align: center;
  letter-spacing: 2px;
  font-weight: 600;
  &::placeholder {
    color: #9ca3af;
  }
  &:focus {
    outline: none;
    border-color: rgb(8, 129, 255);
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
`;

const ResendButton = styled.button`
  background: none;
  border: none;
  color: rgb(8, 129, 255);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: underline;
  margin-top: 16px;
  &:hover {
    color: rgb(20, 38, 69);
  }
  &:disabled {
    color: #9ca3af;
    cursor: not-allowed;
    text-decoration: none;
  }
`;

const VerifyTokenPage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const paymentService = new PaymentService();
  const userSubscriptionService = new UserSubscriptionService();
  
  // Get selected plan ID from navigation state
  const selectedPlanId = location.state?.selectedPlanId;
  console.log("selectedPlanId", selectedPlanId);
  
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState('');

  useEffect(() => {
    document.title = 'Qompany - Verify Email';
  }, []);

  const handleTokenChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setToken(value);
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (token.length !== 5) {
      setError('Please enter a 5-digit verification code');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const { ok, data } = await userService.verifyToken(userId, token);
      
      if (ok) {
        // Store authentication data
        authService.setAuthData(data.data);
        setSuccess(true);
        // Create free payment and user subscription if a plan is selected
        if (selectedPlanId) {
          try {
            const paymentRes = await paymentService.createFreePayment(userId, selectedPlanId);
            console.log("paymentRes", paymentRes);
            const paymentId = paymentRes?.data?.data?._id;
            if (paymentId) {
             const userSubscriptionRes = await userSubscriptionService.createUserSubscription(
                userId,
                selectedPlanId,
                0,
                'monthly',
                paymentId
              );
              console.log("userSubscriptionRes", userSubscriptionRes);
            }
          } catch (err) {
            console.warn('Payment or subscription creation failed:', err);
          }
        }
        
        setTimeout(() => navigate('/dashboard'));
      } else {
        setError(data.message || 'Verification failed. Please try again.');
      }
    } catch (err) {
      console.error('Verification error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendToken = async () => {
    setResendLoading(true);
    try {
      const { ok, data } = await userService.resendToken(userId);
      
      if (ok) {
        setResendMessage(data.message || 'Verification code resent to your email!');
      } else {
        setResendMessage(data.message || 'Failed to resend verification code. Please try again.');
      }
    } catch (err) {
      console.error('Resend token error:', err);
      setResendMessage('Network error. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <VerifyContainer>
      <Header />
      <MainContent>
        <VerifyCard>
          <VerifyTitle>Verify your email</VerifyTitle>
          <VerifySubtitle>
           Please, enter the code we sent to your inbox below to finish setting up your account.
          </VerifySubtitle>
          
          <Snackbar
            isVisible={!!error}
            message={error}
            type="error"
            onClose={() => setError('')}
          />
          <Snackbar
            isVisible={!!success}
            message="Email verified successfully! Redirecting..."
            type="success"
            onClose={() => setSuccess(false)}
          />
          <Snackbar
            isVisible={!!resendMessage}
            message={resendMessage}
            type="success"
            onClose={() => setResendMessage('')}
          />
          
          <Form onSubmit={handleSubmit}>
            <FormGroup>
          
              <Input
                type="text"
                id="token"
                value={token}
                onChange={handleTokenChange}
                placeholder="00000"
                disabled={loading}
                maxLength={5}
                style={{ textAlign: 'center', fontSize: '20px', fontWeight: '600', letterSpacing: '9px' }}
              />
            </FormGroup>
            
            <PrimaryButton type="submit" disabled={loading || token.length !== 5}>
              {loading ? 'Verifying...' : 'Verify Email'}
            </PrimaryButton>
          </Form>
          <br></br>
          <ResendButton 
            type="button" 
            onClick={handleResendToken} 
            disabled={resendLoading}
          >
            {resendLoading ? 'Sending...' : "Didn't receive the code? Resend"}
          </ResendButton>
        </VerifyCard>
      </MainContent>
    </VerifyContainer>
  );
};

export default VerifyTokenPage; 