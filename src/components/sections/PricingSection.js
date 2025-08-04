import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import SubscriptionPlanService from '../../api/SubscriptionPlanService';

const Section = styled.section`
  padding: 64px 24px 80px 24px;
  border-radius: 50px;
  max-width: 100%;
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
  max-width: 100%;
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
  height: 100%;
  min-height: 400px;
  
  &:hover {
    border-color: #3B82F6;
    box-shadow: 0 8px 32px rgba(8,129,255,0.10);
  }
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  width: 100%;
`;

const CardFooter = styled.div`
  margin-top: auto;
  width: 100%;
  display: flex;
  justify-content: center;
`;

const CardTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  color: #22223b;
  margin-bottom: 8px;
`;

const Price = styled.div`
  font-size: 1rem;
  font-weight: 800;
  color: #3B82F6;
  margin-bottom: 12px;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
  width: 100%;
  flex: 1;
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
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  width: 100%;
  max-width: 200px;
  
  &:hover {
    background: #2563eb;
  }
`;

const LoadingState = styled.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  font-size: 1.1rem;
`;

const ErrorState = styled.div`
  text-align: center;
  padding: 40px;
  color: #dc2626;
  background: #fef2f2;
  border-radius: 8px;
  margin: 24px 0;
  font-size: 1.1rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
  font-size: 1.1rem;
`;

const CompareSection = styled.div`
  margin-top: 64px;
  width: 70%;
`;

const CompareTitle = styled.h2`
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  color: #22223b;
  margin-bottom: 32px;
`;

const CompareTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: auto;
  text-align: left;
  font-size: 0.875rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(8,129,255,0.06);
  overflow: hidden;
  border: 1px solid #e5e7eb;
`;

const TableHeader = styled.thead`
  background: #f8fafc;
`;

const TableBody = styled.tbody``;

const TableRow = styled.tr`
  border-bottom: 1px solid #f3f4f6;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: #f9fafb;
  }
`;

const HeaderCell = styled.th`
  padding: 20px 16px;
  font-weight: 600;
  color: #374151;
  text-align: center;
  border-right: 1px solid #e5e7eb;
  
  &:first-child {
    text-align: left;
    font-weight: 700;
    color: #22223b;
    width: 300px;
  }
  
  &:last-child {
    border-right: none;
  }
`;

const TableCell = styled.td`
  padding: 16px;
  border-right: 1px solid #f3f4f6;
  vertical-align: top;
  
  &:first-child {
    border-right: 1px solid #e5e7eb;
    background: #f9fafb;
    width: 300px;
  }
  
  &:last-child {
    border-right: none;
  }
`;

const FeatureLabel = styled.div`
  font-weight: 600;
  color: #374151;
  margin-bottom: 4px;
`;

const FeatureDescription = styled.div`
  color: #6b7280;
  font-size: 0.8rem;
  line-height: 1.4;
`;

const FeatureValue = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  color: #374151;
`;

const CheckIcon = styled.span`
  color: #10b981;
  font-weight: bold;
  font-size: 1.1rem;
`;

const CrossIcon = styled.span`
  color: #ef4444;
  font-weight: bold;
  font-size: 1.1rem;
`;

const PriceCell = styled.td`
  padding: 16px;
  border-right: 1px solid #f3f4f6;
  text-align: center;
  vertical-align: middle;
  
  &:last-child {
    border-right: none;
  }
`;

const PlanName = styled.div`
  font-weight: 600;
  color: #22223b;
  margin-bottom: 4px;
`;

const PlanPrice = styled.div`
  font-size: 1.1rem;
  font-weight: 400;
`;

const PricingSection = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const subscriptionPlanService = new SubscriptionPlanService();

  const fetchPlans = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await subscriptionPlanService.getAllSubscriptionPlans({ page: 1, limit: 10 });
      
      if (response.ok) {
        // Filter only active plans and sort by price
        const activePlans = (response.data.subscriptionPlans || [])
          .filter(plan => plan.isActive)
          .sort((a, b) => a.price - b.price);
        
        setPlans(activePlans);
      } else {
        setError(response.data.message || 'Failed to fetch subscription plans');
      }
    } catch (err) {
      console.error('Error fetching plans:', err);
      setError('An error occurred while fetching subscription plans');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const formatPrice = (price) => {
    if (price === 0) return 'Free';
    return price.toLocaleString('en-NG', { 
      style: 'currency', 
      currency: 'NGN', 
      minimumFractionDigits: 2 
    });
  };

  const getPlanFeatures = (plan) => {
    const features = [];
    
    // Check if this is the Pro plan
    const isProPlan = plan.subscriptionPlanName.toLowerCase().includes('pro') || 
                     plan.subscriptionPlanName.toLowerCase().includes('professional');
    
    if (plan.companyCount > 0) {
      features.push(`${plan.companyCount} company${plan.companyCount > 1 ? 's' : ''}`);
    }
    
    if (isProPlan) {
      features.push('Unlimited daily questions');
    } else if (plan.dailyQuestionCount > 0) {
      features.push(`${plan.dailyQuestionCount} daily questions`);
    }
    
    if (plan.teamMemberCount > 0) {
      features.push(`${plan.teamMemberCount} team member${plan.teamMemberCount > 1 ? 's' : ''}`);
    }
    
    if (plan.maxDocSize > 0) {
      features.push(`${plan.maxDocSize}MB max document size`);
    }
    
    if (isProPlan) {
      features.push('Unlimited question listings');
    } else if (plan.maxQuestionListing > 0) {
      features.push(`${plan.maxQuestionListing} question listings`);
    }
    
    if (plan.supportLevel && plan.supportLevel !== 'None') {
      features.push(`${plan.supportLevel} support`);
    }
    
    if (plan.analyticsLevel && plan.analyticsLevel !== 'None') {
      features.push(`${plan.analyticsLevel} analytics`);
    }
    
    if (plan.isWebScraping) {
      features.push('Web scraping');
    }
    
    if (plan.isAdvanceAi) {
      features.push('Advanced AI');
    }
    
    if (plan.isApiAccess) {
      features.push('API access');
    }
    
    if (plan.isCustomBranding) {
      features.push('Custom branding');
    }
    
    return features;
  };

  const getCTAText = (plan) => {
    return 'Try for free';
  };

  const handlePlanSelection = (plan) => {
    // Find the free plan (price === 0)
    const freePlan = plans.find(p => p.price === 0);
    
    // Navigate to sign up page with the free plan ID
    navigate('/signup', { 
      state: { 
        selectedPlanId: freePlan ? freePlan._id : null
      } 
    });
  };

  const getFeatureValue = (plan, feature) => {
    // Check if this is the Pro plan (assuming it's the second plan or has a specific name)
    const isProPlan = plan.subscriptionPlanName.toLowerCase().includes('pro') || 
                     plan.subscriptionPlanName.toLowerCase().includes('professional');
    
    switch (feature.key) {
      case 'companyCount':
        return plan.companyCount > 0 ? `${plan.companyCount} company${plan.companyCount > 1 ? 's' : ''}` : 'N/A';
      case 'dailyQuestions':
        if (isProPlan) {
          return 'Unlimited questions';
        }
        return plan.dailyQuestionCount > 0 ? `${plan.dailyQuestionCount} questions` : 'N/A';
      case 'teamMembers':
        return plan.teamMemberCount > 0 ? `${plan.teamMemberCount} member${plan.teamMemberCount > 1 ? 's' : ''}` : 'N/A';
      case 'documentSize':
        return plan.maxDocSize > 0 ? `${plan.maxDocSize}MB` : 'N/A';
      case 'questionListings':
        if (isProPlan) {
          return 'Unlimited listings';
        }
        return plan.maxQuestionListing > 0 ? `${plan.maxQuestionListing} listings` : 'N/A';
      case 'supportLevel':
        return plan.supportLevel && plan.supportLevel !== 'None' ? plan.supportLevel : 'None';
      case 'analyticsLevel':
        return plan.analyticsLevel && plan.analyticsLevel !== 'None' ? plan.analyticsLevel : 'None';
      case 'webScraping':
        return plan.isWebScraping ? <CheckIcon>✓</CheckIcon> : <CrossIcon>—</CrossIcon>;
      case 'advancedAI':
        return plan.isAdvanceAi ? <CheckIcon>✓</CheckIcon> : <CrossIcon>—</CrossIcon>;
      case 'apiAccess':
        return plan.isApiAccess ? <CheckIcon>✓</CheckIcon> : <CrossIcon>—</CrossIcon>;
      case 'customBranding':
        return plan.isCustomBranding ? <CheckIcon>✓</CheckIcon> : <CrossIcon>—</CrossIcon>;
      default:
        return 'N/A';
    }
  };

  const features = [
    {
      key: 'companyCount',
      label: 'Company Management',
      description: 'Manage multiple companies and their data with our comprehensive company management system.'
    },
    {
      key: 'dailyQuestions',
      label: 'Daily Question Limit',
      description: 'Number of questions you can ask the AI assistant per day to get insights about your business.'
    },
    {
      key: 'teamMembers',
      label: 'Team Members',
      description: 'Number of team members who can access and collaborate on your business data and insights.'
    },
    {
      key: 'documentSize',
      label: 'Document Upload Size',
      description: 'Maximum file size for uploading documents like PDFs, Word docs, and other business files.'
    },
    {
      key: 'questionListings',
      label: 'Question History',
      description: 'Number of previous questions and answers you can view and reference in your history.'
    },
    {
      key: 'supportLevel',
      label: 'Customer Support',
      description: 'Level of customer support available including response time and support channels.'
    },
    {
      key: 'analyticsLevel',
      label: 'Analytics & Insights',
      description: 'Advanced analytics and business insights to help you make data-driven decisions.'
    },
    {
      key: 'webScraping',
      label: 'Web Scraping',
      description: 'Automatically gather data from websites to keep your business information up to date.'
    },
    {
      key: 'advancedAI',
      label: 'Advanced AI Features',
      description: 'Access to advanced AI capabilities including machine learning and predictive analytics.'
    },
    {
      key: 'apiAccess',
      label: 'API Access',
      description: 'Programmatic access to your data and features through our REST API.'
    },
    {
      key: 'customBranding',
      label: 'Custom Branding',
      description: 'Customize the interface with your brand colors, logos, and company identity.'
    }
  ];

  return (
    <Section>
      <Title>Pricing</Title>
      <br></br>
      <Subtitle>Simple, transparent pricing for every business size. Start with a free plan and upgrade as you grow.</Subtitle>
      <br></br>
      
      {loading && (
        <LoadingState>
          <p>Loading subscription plans...</p>
        </LoadingState>
      )}
      
      {error && (
        <ErrorState>
          <p>Error: {error}</p>
        </ErrorState>
      )}
      
      {!loading && !error && plans.length === 0 && (
        <EmptyState>
          <p>No subscription plans available at the moment.</p>
        </EmptyState>
      )}
      
      {!loading && !error && plans.length > 0 && (
        <>
          <Cards>
            {plans.map((plan, idx) => {
              const features = getPlanFeatures(plan);
              const isHighlight = idx === 1; // Highlight the second plan (usually the most popular)
              
              return (
                <Card 
                  key={plan._id} 
                  style={isHighlight ? { 
                    borderColor: '#3B82F6', 
                    boxShadow: '0 8px 32px rgba(8,129,255,0.10)' 
                  } : {}}
                >
                  <CardContent>
                    <CardTitle>{plan.subscriptionPlanName}</CardTitle>
                    <Price>{formatPrice(plan.price)}</Price>
                    <FeatureList>
                      {features.map((feature, i) => (
                        <Feature key={i}>• {feature}</Feature>
                      ))}
                    </FeatureList>
                  </CardContent>
                  <CardFooter>
                    <CTAButton onClick={() => handlePlanSelection(plan)}>{getCTAText(plan)}</CTAButton>
                  </CardFooter>
                </Card>
              );
            })}
          </Cards>

<br></br>
<br></br>
          <CompareSection>
            <CompareTitle>Compare Plans</CompareTitle>
            
            <CompareTable>
              <TableHeader>
                <TableRow>
                  <HeaderCell>Features</HeaderCell>
                  {plans.map(plan => (
                    <HeaderCell key={plan._id}>{plan.subscriptionPlanName}</HeaderCell>
                  ))}
                </TableRow>
              </TableHeader>
              
              <TableBody>
                {features.map(feature => (
                  <TableRow key={feature.key}>
                    <TableCell>
                      <FeatureLabel>{feature.label}</FeatureLabel>
                      <FeatureDescription>{feature.description}</FeatureDescription>
                    </TableCell>
                    {plans.map(plan => (
                      <TableCell key={plan._id}>
                        <FeatureValue>
                          {getFeatureValue(plan, feature)}
                        </FeatureValue>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                
                <TableRow>
                  <TableCell>
                    <FeatureLabel>Price</FeatureLabel>
                    <FeatureDescription>Monthly subscription cost for each plan</FeatureDescription>
                  </TableCell>
                  {plans.map(plan => (
                    <PriceCell key={plan._id}>
                      <PlanName>{plan.subscriptionPlanName}</PlanName>
                      <PlanPrice>{formatPrice(plan.price)}</PlanPrice>
                    </PriceCell>
                  ))}
                </TableRow>
              </TableBody>
            </CompareTable>
          </CompareSection>
        </>
      )}
    </Section>
  );
};

export default PricingSection; 