import styled from 'styled-components';
import { spacing } from '../../config/designSystem';
import Container from '../ui/Container';

const FooterContainer = styled.footer`
  background: white;
  padding: ${spacing.large} 0;
  margin-top: ${spacing.large};
  @media (max-width: 600px) {
    padding: 18px 0;
    margin-top: 18px;
  }
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
  margin-bottom: 32px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 14px;
    margin-bottom: 14px;
  }
`;

const FooterSection = styled.div`
  h3 {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #333;
    @media (max-width: 600px) {
      font-size: 15px;
      margin-bottom: 8px;
    }
  }
  
  ul {
    list-style: none;
  }
  
  li {
    margin-bottom: 8px;
    @media (max-width: 600px) {
      margin-bottom: 4px;
    }
  }
  
  a {
    color: #666;
    transition: color 0.3s ease;
    @media (max-width: 600px) {
      font-size: 14px;
    }
    
    &:hover {
      color: #333;
    }
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  padding-top: 24px;
  text-align: center;
  color: #666;
  font-size: 14px;
  @media (max-width: 600px) {
    font-size: 12px;
    padding-top: 10px;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <Container>
        <FooterContent>
          <FooterSection>
            <h3>Qompany</h3>
            <p style={{ color: '#666', lineHeight: '1.6' }}>
              Your AI-powered company assistant that understands your business 
              and provides instant, accurate answers to your questions.
            </p>
          </FooterSection>
          
          
          <FooterSection>
            <h3>Support</h3>
            <ul>
              <li><a href="#help">Ask Qompany</a></li>
            </ul>
          </FooterSection>

        </FooterContent>
        
        <FooterBottom>
          <p>&copy; 2024 Qompany. All rights reserved. | Privacy Policy | Terms of Service</p>
        </FooterBottom>
      </Container>
    </FooterContainer>
  );
};

export default Footer; 