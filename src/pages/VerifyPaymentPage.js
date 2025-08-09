import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import PaymentService from '../api/PaymentService';
import UserSubscriptionService from '../api/UserSubscriptionService';
import authService from '../api/AuthService';
import AdminPageLayout from '../components/layout/AdminPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  text-align: center;
  background: linear-gradient(to bottom, white, #f9fafb);
  padding: 24px;
  
  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const SuccessIcon = styled.img`
  width: 64px;
  height: 64px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    width: 48px;
    height: 48px;
    margin-bottom: 20px;
  }
`;

const StatusTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: rgb(20, 38, 69);
  margin: 10px 0 30px 0;
  
  @media (min-width: 768px) {
    font-size: 30px;
  }
`;

const StatusMessage = styled.p`
  font-size: 16px;
  color: #6b7280;
  margin: 0 0 20px 0;
  line-height: 1.5;
 max-width: 600px;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const OrderNumber = styled.p`
  font-size: 14px;
  color: #9ca3af;
  margin: 0 0 34px 0;
  
  @media (max-width: 768px) {
    font-size: 12px;
    margin-bottom: 20px;
  }
`;

const LoadingSpinner = styled.div`
  width: 60px;
  height: 60px;
  border: 6px solid #f3f4f6;
  border-top: 6px solid rgb(8, 129, 255);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 24px;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ErrorIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  font-size: 40px;
  font-weight: bold;
  background: #fef2f2;
  color: #dc2626;
`;

const ActionButton = styled.button`
  padding: 12px 24px;
  border: none;
  background: rgb(20, 38, 69);
  color: white;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
  
  &:hover {
    background: #e5e7eb;
color: rgb(20, 38, 69);
  }
  
  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 13px;
  }
`;

const ErrorDetails = styled.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  padding: 16px;
  margin-top: 16px;
  margin-bottom: 26px;
  text-align: left;
`;

const ErrorTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: #dc2626;
  margin: 0 0 8px 0;
`;

const ErrorText = styled.p`
  font-size: 13px;
  color: #991b1b;
  margin: 0;
  line-height: 1.4;
`;

const VerifyPaymentPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [verificationStatus, setVerificationStatus] = useState('loading'); // 'loading', 'success', 'error'
    const [verificationMessage, setVerificationMessage] = useState('');
    const [errorDetails, setErrorDetails] = useState('');
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [paymentReference, setPaymentReference] = useState('');
    const isVerifyingRef = useRef(false);
    const hasVerifiedRef = useRef(false);

    // Check authentication on component mount
    useEffect(() => {
        checkAuthAndRedirect('/login', true);
    }, []);

    useEffect(() => {
        // Prevent multiple verifications using refs for immediate check
        if (isVerifyingRef.current || hasVerifiedRef.current) {
            return;
        }
        
        // Get URL parameters once and store them
        const trxref = searchParams.get('trxref');
        const reference = searchParams.get('reference');
        
        // Early return if no parameters
        if (!trxref && !reference) {
            setVerificationStatus('error');
            setVerificationMessage('Missing payment reference parameters');
            setErrorDetails('No trxref or reference parameter found in the URL');
            hasVerifiedRef.current = true;
            return;
        }
        
        const verifyPayment = async () => {
            // Set verification flag immediately to prevent concurrent calls
            isVerifyingRef.current = true;
            
            try {
                // Use trxref if available, otherwise use reference
                const referenceToUse = trxref || reference;
                setPaymentReference(referenceToUse);

                const paymentService = new PaymentService();
                const result = await paymentService.verifyPaystackPayment(referenceToUse);

                if (result.ok) {
                    // Payment verification successful, now create user subscription
                    try {
                        const user = authService.getUser();
                        if (!user) {
                            throw new Error('User not authenticated');
                        }

                        const userSubscriptionService = new UserSubscriptionService();
                        const subscriptionResult = await userSubscriptionService.createUserSubscription(
                            user.userId,
                            result.data.data.subscriptionPlanId._id, // subscriptionPlanId from the verified payment
                            result.data.data.amountPaid, // amount from payment verification
                            'monthly', // subscriptionType
                            result.data.data._id // paymentId (using the reference as payment ID)
                        );

                        if (subscriptionResult.ok) {
                            setVerificationStatus('success');
                            setVerificationMessage('Payment verified successfully! Your subscription has been activated.');
                            // Extract plan information from response if available
                            if (result.data.data && result.data.data.subscriptionPlan) {
                                setSelectedPlan(result.data.data.subscriptionPlan);
                            }
                        } else {
                            setVerificationStatus('error');
                            setVerificationMessage('Payment verified but subscription creation failed');
                            setErrorDetails('Your payment was successful, but we encountered an issue activating your subscription. Please contact support.');
                        }
                    } catch (subscriptionError) {
                        console.error('Subscription creation error:', subscriptionError);
                        setVerificationStatus('error');
                        setVerificationMessage('Payment verified but subscription creation failed');
                        setErrorDetails('Your payment was successful, but we encountered an issue activating your subscription. Please contact support.');
                    }
                } else {
                    setVerificationStatus('error');
                    setVerificationMessage('Payment verification failed');
                    setErrorDetails('Your payment is pending. Please wait for it to be confirmed, if it is not confirmed within 10 minutes, please contact support.');
                }
                
                // Mark as verified to prevent multiple executions
                hasVerifiedRef.current = true;
            } catch (error) {
                console.error('Payment verification error:', error);
                setVerificationStatus('error');
                setVerificationMessage('Payment verification failed');
                setErrorDetails(error.message || 'Network error occurred during verification');
                hasVerifiedRef.current = true;
            } finally {
                // Reset the verifying flag
                isVerifyingRef.current = false;
            }
        };

        verifyPayment();
    }, []); // Empty dependency array - run only once

    const handleGoToDashboard = () => {
        navigate('/dashboard');
    };

    const handleTryAgain = () => {
        window.location.reload();
    };

    return (
        <PageContainer>
            {verificationStatus === 'loading' && (
                <>
                    <LoadingSpinner />
                    <StatusTitle>Verifying Payment</StatusTitle>
                    <StatusMessage>
                        Please wait while we verify your payment with our payment processor...
                    </StatusMessage>
                </>
            )}

            {verificationStatus === 'success' && (
                <>
                    <SuccessIcon as="span" role="img" aria-label="Success Checkmark">
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                            <circle cx="32" cy="32" r="32" fill="#E6F9F0" />
                            <path d="M20 34.5L29 43L44 25" stroke="#1BC47D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </SuccessIcon>
                    <StatusTitle>Thank you for your purchase</StatusTitle>
                    <StatusMessage>
                        Your account has been upgraded to <b style={{ color: 'rgb(20, 38, 69)' }}>{selectedPlan?.subscriptionPlanName || 'Business Monthly Plan'}</b>.
                        You'll be receiving an email shortly with purchase details.
                    </StatusMessage>
                    <OrderNumber>
                        Payment Reference: {paymentReference || 'N/A'}
                    </OrderNumber>
                    <ActionButton onClick={handleGoToDashboard}>
                        Go to Dashboard →
                    </ActionButton>
                </>
            )}

            {verificationStatus === 'error' && (
                <>
                    <ErrorIcon aria-label="Error" role="img">
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                            <circle cx="32" cy="32" r="32" fill="#FEE2E2" />
                            <line x1="20" y1="20" x2="44" y2="44" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
                            <line x1="44" y1="20" x2="20" y2="44" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
                        </svg>
                    </ErrorIcon>
                    <StatusTitle>Payment Verification Failed</StatusTitle>
                    <StatusMessage>{verificationMessage}</StatusMessage>

                    {errorDetails && (
                        <ErrorDetails>
                            <ErrorTitle>Error Details:</ErrorTitle>
                            <ErrorText>{errorDetails}</ErrorText>
                        </ErrorDetails>
                    )}

                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <ActionButton onClick={handleTryAgain}>
                            Check Status Again
                        </ActionButton>
                        <ActionButton onClick={handleGoToDashboard}>
                            Go to Dashboard →
                        </ActionButton>
                    </div>
                </>
            )}
        </PageContainer>
    );
};

export default VerifyPaymentPage; 