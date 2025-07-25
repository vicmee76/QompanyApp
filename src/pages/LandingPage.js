import React, { useEffect } from 'react';
import Header from '../components/layout/Header';
import HeroSection from '../components/sections/HeroSection';
import FeaturesSection from '../components/sections/FeaturesSection';
import AIChatFeature from '../components/sections/AIChatFeature';
import PricingSection from '../components/sections/PricingSection';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
  useEffect(() => {
    document.title = 'Qompany - Home';
  }, []);

  return (
    <div>
      <Header />
      <main>
        <HeroSection />
        <AIChatFeature />
        <br></br> <br></br>
        <FeaturesSection />
        <br></br> <br></br>
        <PricingSection />
        <br></br> <br></br>
        
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage; 