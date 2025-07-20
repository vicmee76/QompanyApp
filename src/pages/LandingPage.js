import React, { useEffect } from 'react';
import Header from '../components/layout/Header';
import HeroSection from '../components/sections/HeroSection';
import FeaturesSection from '../components/sections/FeaturesSection';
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
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage; 