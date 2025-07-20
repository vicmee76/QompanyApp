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
`;

const HeroContent = styled.div`
  max-width: ${components.heroSection.maxWidth};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${components.heroSection.spacing === 'medium' ? spacing.medium : spacing.large};
`;

const Headline = styled.h1`
  margin-bottom: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtext = styled.p`
  font-size: 18px;
  color: #666;
  max-width: 500px;
  margin: 0 auto 32px;
  line-height: 1.6;
`;

const FeaturesList = styled.div`
  display: flex;
  justify-content: center;
  gap: 32px;
  margin-bottom: 48px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 16px;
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
              fontSize: '2.8rem', 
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