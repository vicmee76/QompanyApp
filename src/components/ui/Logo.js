import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import QompanyLogo from '../../assets/images/logo.png';
import QLogo from '../../assets/images/QLogo.png';

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const FullLogo = styled.img`
  height: 48px;
  width: auto;
  display: block;
  @media (max-width: 600px) {
    display: none;
  }
`;

const QOnlyLogo = styled.img`
  height: 40px;
  width: auto;
  display: none;
  @media (max-width: 600px) {
    display: block;
  }
`;

const Logo = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <LogoContainer onClick={handleLogoClick}>
      <FullLogo src={QompanyLogo} alt="Qompany Logo" />
      <QOnlyLogo src={QLogo} alt="Q Logo" />
    </LogoContainer>
  );
};

export default Logo; 


