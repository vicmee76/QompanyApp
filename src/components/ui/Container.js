import styled from 'styled-components';
import { layout } from '../../config/designSystem';

const Container = styled.div`
  max-width: ${layout.containerMaxWidth};
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
  
  @media (max-width: ${layout.breakpoints.tablet}) {
    padding: 0 20px;
    max-width: 100%;
  }
  
  @media (max-width: ${layout.breakpoints.mobile}) {
    padding: 0 16px;
  }
  
  @media (max-width: 480px) {
    padding: 0 12px;
  }
  
  @media (max-width: 360px) {
    padding: 0 8px;
  }
`;

export default Container; 