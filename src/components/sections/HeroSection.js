import styled from 'styled-components';
import { components, spacing } from '../../config/designSystem';
import Container from '../ui/Container';
import ChatInput from '../features/ChatInput';

const HeroContainer = styled.section`
  text-align: center;
  min-height: calc(100vh - 100px); /* 80px for header */
  padding: 80px 0 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  
  @media (max-width: 768px) {
    min-height: calc(100vh - 80px);
    padding: 60px 0 0 0;
  }
  
  @media (max-width: 480px) {
    min-height: calc(100vh - 60px);
    padding: 40px 0 0 0;
  }
  
  @media (max-width: 360px) {
    min-height: calc(100vh - 50px);
    padding: 30px 0 0 0;
  }
`;

const HeroContent = styled.div`
  max-width: ${components.heroSection.maxWidth};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${components.heroSection.spacing === 'medium' ? spacing.medium : spacing.large};
  padding: 0 24px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
    gap: 32px;
  }
  
  @media (max-width: 480px) {
    padding: 0 16px;
    gap: 24px;
  }
  
  @media (max-width: 360px) {
    padding: 0 12px;
    gap: 20px;
  }
`;

const Headline = styled.h1`
  margin-bottom: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  line-height: 1.2;
  
  @media (max-width: 768px) {
    margin-bottom: 12px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 8px;
    text-align: center;
  }
`;

const Subtext = styled.p`
  font-size: clamp(16px, 2.5vw, 18px);
  color: #666;
  max-width: 500px;
  margin: 0 auto 32px;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    margin: 0 auto 24px;
    max-width: 400px;
  }
  
  @media (max-width: 480px) {
    margin: 0 auto 20px;
    max-width: 100%;
    text-align: center;
  }
`;


const HeroSection = () => {
  return (
    <HeroContainer>
      <Container>
        <HeroContent>
          <div>
            <Headline style={{ 
              color: '#111', 
              fontWeight: 800, 
              WebkitTextFillColor: 'initial', 
              background: 'none', 
              WebkitBackgroundClip: 'initial',
              backgroundClip: 'initial'
            }}>
              An "About Us" page that talks back.
            </Headline>
            <br></br>
            <Subtext>
              Visitors ask about your company, AI answers.
            </Subtext>
          </div>
          
          <ChatInput />

        </HeroContent>
      </Container>
    </HeroContainer>
  );
};

export default HeroSection; 