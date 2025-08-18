import styled from 'styled-components';
import { spacing, theme } from '../../config/designSystem';
import Container from '../ui/Container';

const FeaturesContainer = styled.section`
  padding: 80px 0 96px 0;
  
  @media (max-width: 768px) {
    padding: 60px 0 72px 0;
  }
  
  @media (max-width: 480px) {
    padding: 40px 0 48px 0;
  }
  
  @media (max-width: 360px) {
    padding: 32px 0 40px 0;
  }
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 24px;
  font-size: clamp(24px, 4vw, 36px);
  font-weight: 600;
  color: #22223b;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 12px;
  }
`;

const SectionSubtitle = styled.p`
  text-align: center;
  margin-top: 50px;
  margin-bottom: 50px;
  font-size: clamp(1rem, 2.5vw, 1.15rem);
  color: #6b7280;
  font-weight: 400;
  line-height: 1.6;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    margin-top: 32px;
    margin-bottom: 32px;
    max-width: 500px;
  }
  
  @media (max-width: 480px) {
    margin-top: 20px;
    margin-bottom: 20px;
    max-width: 100%;
    padding: 0 16px;
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-top: 0;
  
  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
  
  @media (min-width: 1024px) {
    gap: 32px;
  }
  
  @media (max-width: 480px) {
    gap: 20px;
  }
  
  @media (max-width: 360px) {
    gap: 16px;
  }
`;

const FeatureCard = styled.div`
  background: rgb(235, 242, 255);
  border-radius: 20px;
  border: 1.5px solid rgb(211, 224, 249);
  padding: 30px;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  align-items: left;
  transition: box-shadow 0.3s cubic-bezier(0.4,0.2,0.2,1), border-color 0.3s cubic-bezier(0.4,0.2,0.2,1), transform 0.3s cubic-bezier(0.4,0.2,0.2,1);
  will-change: transform, box-shadow, border-color;
  height: 100%;
  
  &:hover {
    border-color: rgb(8, 129, 255);
    box-shadow: 0 8px 32px rgba(4, 120, 87, 0.13);
    transform: translateY(-8px) scale(1.035);
  }
  
  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 16px;
    
    &:hover {
      transform: translateY(-4px) scale(1.02);
    }
  }
  
  @media (max-width: 480px) {
    padding: 20px;
    border-radius: 12px;
    
    &:hover {
      transform: translateY(-2px) scale(1.01);
    }
  }
  
  @media (max-width: 360px) {
    padding: 16px;
    border-radius: 10px;
  }
`;

const FeatureIcon = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: ${({ bg }) => bg || '#e0f2f1'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 18px;
  box-shadow: 0 2px 8px rgba(4, 120, 87, 0.06);
  flex-shrink: 0;
  
  @media (max-width: 768px) {
    width: 48px;
    height: 48px;
    font-size: 1.4rem;
    margin-bottom: 16px;
  }
  
  @media (max-width: 480px) {
    width: 42px;
    height: 42px;
    font-size: 1.2rem;
    margin-bottom: 12px;
  }
  
  @media (max-width: 360px) {
    width: 36px;
    height: 36px;
    font-size: 1.1rem;
    margin-bottom: 10px;
  }
`;

const FeatureTitle = styled.h3`
  font-size: clamp(1rem, 2vw, 1.08rem);
  font-weight: 600;
  color: #22223b;
  text-align: left;
  margin-bottom: 10px;
  line-height: 1.3;
  
  @media (max-width: 768px) {
    margin-bottom: 8px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 6px;
  }
`;

const FeatureDescription = styled.p`
  color: #4b5563;
  line-height: 1.7;
  font-size: clamp(0.9rem, 1.8vw, 1.01rem);
  text-align: left;
  margin: 0;
  margin-top: 10px;
  
  @media (max-width: 768px) {
    margin-top: 8px;
    line-height: 1.6;
  }
  
  @media (max-width: 480px) {
    margin-top: 6px;
    line-height: 1.5;
  }
`;

// Color arrays for icon and badge backgrounds
const iconColors = [
  '#047857', // green
  '#2563eb', // blue
  '#f59e42', // orange
  '#a21caf', // purple
  '#eab308', // yellow
  '#dc2626', // red
];
const badgeColors = [
  '#e0f2f1', // green bg
  '#e0e7ff', // blue bg
  '#fff7ed', // orange bg
  '#f3e8ff', // purple bg
  '#fef9c3', // yellow bg
  '#fee2e2', // red bg
];

// Custom SVGs for each feature, now using color props
const featureSVGs = [
  // 1. Company Knowledge Base
  (color) => (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="10" width="36" height="28" rx="6" fill="#E0F2F1"/>
      <rect x="12" y="16" width="24" height="16" rx="3" fill={color}/>
      <rect x="16" y="20" width="16" height="2.5" rx="1.25" fill="#fff"/>
      <rect x="16" y="25" width="10" height="2" rx="1" fill="#B2DFDB"/>
    </svg>
  ),
  // 2. Smart Document
  (color) => (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="8" width="28" height="32" rx="4" fill="#E0F2F1"/>
      <rect x="16" y="14" width="16" height="2.5" rx="1.25" fill={color}/>
      <rect x="16" y="20" width="12" height="2" rx="1" fill="#B2DFDB"/>
      <rect x="16" y="26" width="10" height="2" rx="1" fill="#B2DFDB"/>
      <rect x="16" y="32" width="8" height="2" rx="1" fill="#B2DFDB"/>
      <rect x="28" y="8" width="10" height="10" rx="2" fill={color}/>
    </svg>
  ),
  // 3. AI-Powered Assistant
  (color) => (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="24" cy="28" rx="16" ry="10" fill="#E0F2F1"/>
      <circle cx="24" cy="20" r="10" fill={color}/>
      <ellipse cx="20" cy="19" rx="1.5" ry="2" fill="#fff"/>
      <ellipse cx="28" cy="19" rx="1.5" ry="2" fill="#fff"/>
      <rect x="21" y="24" width="6" height="2" rx="1" fill="#B2DFDB"/>
    </svg>
  ),
  // 4. Unique Shareable Chat Page
  (color) => (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="12" width="32" height="24" rx="4" fill="#E0F2F1"/>
      <rect x="14" y="18" width="20" height="10" rx="2" fill={color}/>
      <rect x="18" y="22" width="12" height="2" rx="1" fill="#B2DFDB"/>
      <circle cx="38" cy="16" r="3" fill={color}/>
    </svg>
  ),
  // 5. Secure Cloud Storage Integration
  (color) => (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="24" cy="32" rx="16" ry="8" fill="#E0F2F1"/>
      <rect x="14" y="18" width="20" height="16" rx="4" fill={color}/>
      <rect x="20" y="26" width="8" height="6" rx="2" fill="#fff"/>
      <rect x="22" y="28" width="4" height="2" rx="1" fill="#B2DFDB"/>
    </svg>
  ),
  // 6. Q&A Logging and Analytics
  (color) => (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="32" width="6" height="8" rx="2" fill={color}/>
      <rect x="20" y="24" width="6" height="16" rx="2" fill={color}/>
      <rect x="32" y="16" width="6" height="24" rx="2" fill={color}/>
      <ellipse cx="24" cy="40" rx="16" ry="4" fill="#E0F2F1"/>
      <circle cx="38" cy="12" r="4" fill={color}/>
    </svg>
  ),
];

  const features = [
    {
    title: "Company Knowledge Base",
    description: "Upload PDFs like your mission, services, and policies, or just add your website. We’ll extract, clean, and embed the content to power fast, AI-driven answers for your customers."
    },
    {
    title: "Q&A Logging and Analytics",
    description: "Every question and AI response is logged for analytics, customer support insights, and training refinements."
    },
  
  {
    title: "Secure Cloud Storage Integration",
    description: "Files are securely stored in the cloud with encryption, access control, and saved metadata."
    },
    {
    title: "AI-Powered Assistant",
    description: "Creates a chatbot trained on your data—ready to answer questions via a public link or embed. Get a custom, branded chat page —fully responsive and mobile-ready"
  },
  
  ];

const FeaturesSection = () => {
  return (
    <FeaturesContainer id="features">
      <Container>
        <SectionTitle>Features</SectionTitle>
        <SectionSubtitle>Powerful features designed to transform your customer support and scale your business knowledge effortlessly.</SectionSubtitle>
        <br />
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard key={index}>
              <FeatureIcon bg={badgeColors[index]}>
                {featureSVGs[index](iconColors[index])}
              </FeatureIcon>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </Container>
    </FeaturesContainer>
  );
};

export default FeaturesSection; 