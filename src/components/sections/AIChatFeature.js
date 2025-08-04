import React from 'react';
import styled from 'styled-components';
import { FaCheckCircle } from 'react-icons/fa';
import kodeeImg from '../../assets/images/chat-example.png';
import { useNavigate } from 'react-router-dom';
import SubscriptionPlanService from '../../api/SubscriptionPlanService';

const Section = styled.section`
  background:rgb(245, 249, 255);
  padding: 40px;
  display: flex;
  align-items: center;
  border-radius: 20px;
  justify-content: center;
  position: relative;
  max-width: 1300px;
  margin: 0 auto 0 auto;
  gap: 64px;
  @media (max-width: 1100px) {
    gap: 32px;
  }
  @media (max-width: 900px) {
    flex-direction: column;
    gap: 40px;
    padding: 40px 12px;
    max-width: 100vw;
  }
  @media (max-width: 600px) {
    padding: 18px 4px;
    border-radius: 10px;
    gap: 18px;
  }
`;

const LeftCol = styled.div`
  flex: 1;
  min-width: 260px;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  @media (max-width: 900px) {
    align-items: center;
    text-align: center;
  }
`;

const Title = styled.h2`
  font-size: 36px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 16px;
  margin-top: 0;
  @media (max-width: 600px) {
    font-size: 22px;
    margin-bottom: 10px;
  }
`;

const Description = styled.p`
  font-size: 18px;
  color: #374151;
  line-height: 1.6;
  max-width: 500px;
  margin: 0;
  margin-bottom: 0;
  white-space: pre-line;
  @media (max-width: 900px) {
    text-align: center;
    margin-bottom: 0;
  }
  @media (max-width: 600px) {
    font-size: 15px;
    margin-bottom: 0;
  }
`;

const RightCol = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 260px;
  @media (max-width: 900px) {
    width: 100%;
    justify-content: center;
    align-items: center;
  }
`;

const IllustrationWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  @media (max-width: 600px) {
    min-height: 120px;
    margin-bottom: 10px;
  }
`;

const Illustration = styled.img`
  width: 100%;
  max-width: 500px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  display: block;
  @media (max-width: 600px) {
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  }
`;



const GetStartedButton = styled.button`
  margin-top: 32px;
  background: rgb(8, 129, 255);
  color: #fff;
  border: none;
  border-radius: 20px;
  padding: 12px 32px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(8, 129, 255, 0.08);
  transition: background 0.2s;
  &:hover {
    background: rgb(8, 129, 255);
  }
  @media (max-width: 600px) {
    width: 100%;
    font-size: 13px;
    padding: 10px 0;
    border-radius: 10px;
    margin-top: 18px;
  }
`;

const AIChatFeature = () => {
  const navigate = useNavigate();
  const subscriptionPlanService = new SubscriptionPlanService();

  const handleGetStarted = async () => {
    try {
      // Fetch subscription plans to find the free plan
      const response = await subscriptionPlanService.getAllSubscriptionPlans({ page: 1, limit: 10 });
      
      if (response.ok) {
        // Find the free plan (price === 0)
        const freePlan = (response.data.subscriptionPlans || [])
          .find(plan => plan.isActive && plan.price === 0);
        
        // Navigate to sign up page with the free plan ID
        navigate('/signup', { 
          state: { 
            selectedPlanId: freePlan ? freePlan._id : null
          } 
        });
      } else {
        // Fallback if plans can't be fetched
        navigate('/signup');
      }
    } catch (error) {
      console.error('Error fetching plans:', error);
      // Fallback if there's an error
      navigate('/signup');
    }
  };

  return (
    <Section>
      <LeftCol>
        <Title>Ask Qompany</Title>
        <Description>
          Qompany, your AI-powered assistant, helps your customers get answers to their questions.
          {"\n\n"}
          Any business can integrate Qompany on their website; it's ready to answer any questions – just chat to get help.
        </Description>
        <GetStartedButton onClick={handleGetStarted}>
          Get Started
        </GetStartedButton>
      </LeftCol>
      <RightCol>
        <IllustrationWrapper>
          <Illustration src={kodeeImg} alt="Qompany AI Chat UI" />
        </IllustrationWrapper>
      </RightCol>
    </Section>
  );
};

export default AIChatFeature; 