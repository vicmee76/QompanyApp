import styled from 'styled-components';
import { spacing } from '../../config/designSystem';
import Container from '../ui/Container';

const FooterContainer = styled.footer`
  background: rgba(0, 0, 0, 0.05);
  padding: ${spacing.large} 0;
  margin-top: ${spacing.large};
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
  margin-bottom: 32px;
`;

const FooterSection = styled.div`
  h3 {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #333;
  }
  
  ul {
    list-style: none;
  }
  
  li {
    margin-bottom: 8px;
  }
  
  a {
    color: #666;
    transition: color 0.3s ease;
    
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
            <h3>Product</h3>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#security">Security</a></li>
              <li><a href="#api">API</a></li>
            </ul>
          </FooterSection>
          
          <FooterSection>
            <h3>Company</h3>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#press">Press</a></li>
            </ul>
          </FooterSection>
          
          <FooterSection>
            <h3>Support</h3>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#status">Status</a></li>
              <li><a href="#docs">Documentation</a></li>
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