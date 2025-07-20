import styled from 'styled-components';
import { layout } from '../../config/designSystem';

const Container = styled.div`
  max-width: ${layout.containerMaxWidth};
  margin: 0 auto;
  padding: 0 20px;
  
  @media (max-width: ${layout.breakpoints.mobile}) {
    padding: 0 16px;
  }
  
  @media (max-width: ${layout.breakpoints.tablet}) {
    padding: 0 20px;
  }
`;

export default Container; 