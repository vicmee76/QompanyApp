import React from 'react';
import styled from 'styled-components';
import Container from '../ui/Container';

const Section = styled.section`
  padding: 80px 0;
  background: #f8fafc;
  
  @media (max-width: 768px) {
    padding: 60px 0;
  }
  
  @media (max-width: 480px) {
    padding: 40px 0;
  }
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 16px;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 700;
  color: #111827;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    margin-bottom: 12px;
  }
`;

const SectionSubtitle = styled.p`
  text-align: center;
  margin-bottom: 64px;
  font-size: clamp(16px, 2.5vw, 18px);
  color: #6b7280;
  font-weight: 400;
  line-height: 1.6;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    margin-bottom: 48px;
    max-width: 500px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 32px;
    max-width: 100%;
    padding: 0 16px;
  }
`;

const UseCasesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    gap: 24px;
    grid-template-columns: 1fr;
  }
  
  @media (max-width: 480px) {
    gap: 20px;
  }
`;

const UseCaseCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 32px 24px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 32px rgba(8, 129, 255, 0.1);
    border-color: rgb(8, 129, 255);
  }
  
  @media (max-width: 768px) {
    padding: 24px 20px;
  }
  
  @media (max-width: 480px) {
    padding: 20px 16px;
  }
`;

const UseCaseIcon = styled.div`
  width: 64px;
  height: 64px;
  background: ${props => props.bgColor};
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    width: 56px;
    height: 56px;
    font-size: 24px;
    margin-bottom: 16px;
  }
  
  @media (max-width: 480px) {
    width: 48px;
    height: 48px;
    font-size: 20px;
    margin-bottom: 12px;
  }
`;

const UseCaseTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 12px;
  line-height: 1.3;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 10px;
  }
  
  @media (max-width: 480px) {
    font-size: 16px;
    margin-bottom: 8px;
  }
`;

const UseCaseDescription = styled.p`
  font-size: 16px;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    font-size: 15px;
    line-height: 1.5;
    margin-bottom: 12px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
    margin-bottom: 10px;
  }
`;

const UseCaseBenefits = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const UseCaseBenefit = styled.li`
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  margin-bottom: 6px;
  padding-left: 16px;
  position: relative;
  
  &:before {
    content: "✓";
    position: absolute;
    left: 0;
    color: #10b981;
    font-weight: bold;
  }
  
  @media (max-width: 768px) {
    font-size: 13px;
    margin-bottom: 4px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

const UseCasesSection = () => {
  const useCases = [
    {
      icon: "🎯",
      bgColor: "#e0f2f1",
      title: "Customer Support",
      description: "Automate repetitive customer inquiries and provide instant, accurate responses 24/7.",
      benefits: [
        "Reduce support tickets by 70%",
        "Improve response times from hours to seconds",
        "Handle multiple languages automatically",
        "Scale support without hiring more staff"
      ]
    },
    {
      icon: "💰",
      bgColor: "#e0e7ff",
      title: "Sales Enablement",
      description: "Help your sales team with instant access to product information and pricing details.",
      benefits: [
        "Qualify leads faster with instant answers",
        "Provide accurate product specifications",
        "Share pricing and availability instantly",
        "Improve conversion rates"
      ]
    },
    {
      icon: "👥",
      bgColor: "#fff7ed",
      title: "Employee Onboarding",
      description: "Streamline new employee training with an AI assistant that knows your company policies.",
      benefits: [
        "Reduce training time by 50%",
        "Provide consistent policy information",
        "Answer HR questions instantly",
        "Improve employee satisfaction"
      ]
    },
    {
      icon: "📋",
      bgColor: "#f3e8ff",
      title: "FAQ Automation",
      description: "Transform your static FAQ page into an interactive, intelligent conversation experience.",
      benefits: [
        "Reduce website bounce rates",
        "Improve user engagement",
        "Collect valuable customer insights",
        "Keep information always up-to-date"
      ]
    }
  ];

  return (
    <Section id="use-cases">
      <Container>
        <SectionTitle>Use Cases</SectionTitle>
        <SectionSubtitle>
          See how companies across industries are using QompanyApp to transform their customer experience and internal operations.
        </SectionSubtitle>
        
        <UseCasesGrid>
          {useCases.map((useCase, index) => (
            <UseCaseCard key={index}>
              <UseCaseIcon bgColor={useCase.bgColor}>{useCase.icon}</UseCaseIcon>
              <UseCaseTitle>{useCase.title}</UseCaseTitle>
              <UseCaseDescription>{useCase.description}</UseCaseDescription>
              <UseCaseBenefits>
                {useCase.benefits.map((benefit, benefitIndex) => (
                  <UseCaseBenefit key={benefitIndex}>{benefit}</UseCaseBenefit>
                ))}
              </UseCaseBenefits>
            </UseCaseCard>
          ))}
        </UseCasesGrid>
      </Container>
    </Section>
  );
};

export default UseCasesSection;
