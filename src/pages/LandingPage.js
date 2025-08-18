import React, { useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/layout/Header';
import HeroSection from '../components/sections/HeroSection';
import FeaturesSection from '../components/sections/FeaturesSection';
import AIChatFeature from '../components/sections/AIChatFeature';
import PricingSection from '../components/sections/PricingSection';
import Footer from '../components/layout/Footer';
import TestimonialsSection from '../components/sections/TestimonialsSection';

const MainContent = styled.main`
  padding: 0;
  
  @media (max-width: 768px) {
    padding: 0;
  }
`;

const SectionSpacer = styled.div`
  height: 80px;
  
  @media (max-width: 768px) {
    height: 60px;
  }
  
  @media (max-width: 480px) {
    height: 40px;
  }
  
  @media (max-width: 360px) {
    height: 32px;
  }
`;

const LandingPage = () => {
  useEffect(() => {
    document.title = 'Qompany - Home';
  }, []);

  return (
    <div>
      <Header />
      <MainContent>
        <HeroSection />
        <AIChatFeature />
        <SectionSpacer />
        <FeaturesSection />
        <SectionSpacer />
        <TestimonialsSection />
        <SectionSpacer />
        <PricingSection />
        <SectionSpacer />
      </MainContent>
      <Footer />
    </div>
  );
};

export default LandingPage; 