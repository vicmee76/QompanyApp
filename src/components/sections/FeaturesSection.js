import styled from 'styled-components';
import { spacing, theme } from '../../config/designSystem';
import Container from '../ui/Container';

const FeaturesContainer = styled.section`
  padding: ${spacing.large} 0;
  background: rgba(255, 255, 255, 0.5);
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 48px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  margin-top: 48px;
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.8);
  border-radius: ${theme.borderRadius};
  padding: 32px;
  box-shadow: ${theme.boxShadow};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 20px;
  color: white;
`;

const FeatureTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #333;
`;

const FeatureDescription = styled.p`
  color: #666;
  line-height: 1.6;
`;

const FeaturesSection = () => {
  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Intelligence",
      description: "Advanced machine learning algorithms that understand your company's context and provide accurate, relevant answers."
    },
    {
      icon: "🔒",
      title: "Enterprise Security",
      description: "Bank-level encryption and privacy controls ensure your company data stays secure and confidential."
    },
    {
      icon: "📊",
      title: "Document Analysis",
      description: "Upload and analyze company documents, policies, and procedures with intelligent text processing."
    },
    {
      icon: "⚡",
      title: "Instant Responses",
      description: "Get answers to your questions in seconds, not hours. Available 24/7 for your team."
    },
    {
      icon: "👥",
      title: "Team Collaboration",
      description: "Share insights and answers with your team members while maintaining access controls."
    },
    {
      icon: "📈",
      title: "Analytics & Insights",
      description: "Track usage patterns and gain insights into common questions and knowledge gaps."
    }
  ];

  return (
    <FeaturesContainer id="features">
      <Container>
        <SectionTitle>Why Choose Qompany AI?</SectionTitle>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard key={index}>
              <FeatureIcon>{feature.icon}</FeatureIcon>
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