import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  background: rgb(245, 249, 255);
  padding: 64px 24px 80px 24px;
  border-radius: 50px;
  max-width: 80%;
  margin: 0 auto 48px auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  @media (max-width: 600px) {
    padding: 18px 4px 32px 4px;
    border-radius: 14px;
    max-width: 99vw;
    margin: 0 auto 18px auto;
  }
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2.2rem;
  font-weight: 700;
  color: #22223b;
  margin-bottom: 12px;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #6b7280;
  font-size: 1.15rem;
  margin-bottom: 48px;
`;

const Cards = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  max-width: 95%;
  margin: 0 auto;
  @media (min-width: 700px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (min-width: 1100px) {
    grid-template-columns: 1fr 1fr 1fr 1fr;
  }
`;

const Card = styled.div`
  background: #f8fafc;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(8,129,255,0.06);
  padding: 36px 28px 32px 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1.5px solid #e5e7eb;
  transition: box-shadow 0.2s, border-color 0.2s;
  &:hover {
    border-color: #3B82F6;
    box-shadow: 0 8px 32px rgba(8,129,255,0.10);
  }
`;

const CardTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  color: #22223b;
  margin-bottom: 8px;
`;

const Price = styled.div`
  font-size: 2.1rem;
  font-weight: 800;
  color: #3B82F6;
  margin-bottom: 12px;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
  width: 100%;
`;

const Feature = styled.li`
  color: #374151;
  font-size: 1.05rem;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CTAButton = styled.button`
  background: #3B82F6;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 28px;
  font-size: 1.08rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #2563eb;
  }
`;

const plans = [
  {
    title: 'Free',
    price: '$0',
    features: [
      'Up to 1 company',
      'Basic AI chat',
      'Community support',
      'Limited analytics',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    title: 'Pro',
    price: '$29/mo',
    features: [
      'Up to 5 companies',
      'Advanced AI chat',
      'File uploads (PDF, DOCX)',
      'Full analytics',
      'Priority support',
    ],
    cta: 'Start Pro',
    highlight: true,
  },
  {
    title: 'Business',
    price: '$99/mo',
    features: [
      'Up to 20 companies',
      'Custom branding',
      'Team management',
      'API access',
      'Advanced analytics',
    ],
    cta: 'Start Business',
    highlight: false,
  },
  {
    title: 'Enterprise',
    price: 'Contact Us',
    features: [
      'Unlimited companies',
      'Custom integrations',
      'Dedicated support',
      'Custom analytics',
      'SLA & onboarding',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
];

const PricingSection = () => (
  <Section>
    <Title>Pricing</Title>
    <br></br>
    <Subtitle>Simple, transparent pricing for every business size.</Subtitle>
    <br></br>
    <Cards>
      {plans.map((plan, idx) => (
        <Card key={plan.title} style={plan.highlight ? { borderColor: '#3B82F6', boxShadow: '0 8px 32px rgba(8,129,255,0.10)' } : {}}>
          <CardTitle>{plan.title}</CardTitle>
          <Price>{plan.price}</Price>
          <FeatureList>
            {plan.features.map((f, i) => (
              <Feature key={i}>• {f}</Feature>
            ))}
          </FeatureList>
          <CTAButton>{plan.cta}</CTAButton>
        </Card>
      ))}
    </Cards>
  </Section>
);

export default PricingSection; 