import styled from 'styled-components';
import { components, spacing } from '../../config/designSystem';
import Container from '../ui/Container';
import Button from '../ui/Button';
import Logo from '../ui/Logo';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../api/AuthService';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 20px 0;
  background: ${props => props.scrolled ? 'rgba(255, 255, 255, 0.95)' : '#ffffff'};
  backdrop-filter: ${props => props.scrolled ? 'blur(10px)' : 'none'};
  border-bottom: ${props => props.scrolled ? '1px solid rgba(224, 224, 224, 0.8)' : '1px solid #e0e0e0'};
  box-shadow: ${props => props.scrolled ? '0 4px 20px rgba(0, 0, 0, 0.1)' : '0 2px 4px rgba(0, 0, 0, 0.1)'};
  transition: all 0.3s ease;
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 24px;
  max-width: 100%;
  margin: 0 auto;
  width: 100%;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${components.header.navLinks.spacing};
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-size: 16px;
  text-transform: none;
  color: #333;
  transition: all 0.3s ease;
  
  &:hover {
    color: #007AFF;
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 16px;
  
  @media (max-width: 768px) {
    gap: 12px;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  
  @media (max-width: 768px) {
    gap: 12px;
  }
`;

const UserName = styled.span`
  font-size: 14px;
  color: #333;
  font-weight: 500;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const LogoutButton = styled(Button)`
  background:rgb(211, 209, 209) ;
  color: black ;
  
  &:hover {
    background: black ;
    color: white ;
  }
`;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userDisplayName, setUserDisplayName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    // Check authentication status
    const checkAuth = () => {
      const authenticated = authService.isAuthenticated();
      setIsAuthenticated(authenticated);
      if (authenticated) {
        setUserDisplayName(authService.getUserDisplayName());
      }
    };

    checkAuth();
    window.addEventListener('scroll', handleScroll);

    // Listen for storage changes (when user logs in/out)
    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleGetStarted = () => {
    navigate('/signup');
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setUserDisplayName('');
    navigate('/');
  };

  return (
    <HeaderContainer scrolled={scrolled}>
      <HeaderContent>
        <Logo />

        {!isAuthenticated ? (
          <Nav style={{ gap: '50px' }}>
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </Nav>
        ) : (
          <Nav style={{ gap: '50px' }}>
            <NavLink href="/dashboard">Dashboard</NavLink>
            <NavLink href="#pricing">Analytics</NavLink>
            <NavLink href="#about">Settings</NavLink>
            <NavLink href="#contact">Help</NavLink>
          </Nav>
        )}

        {isAuthenticated ? (
          <UserInfo>
            <LogoutButton  variant="default" onClick={handleLogout}>Logout</LogoutButton>
          </UserInfo>
        ) : (
          <AuthButtons>
            <Button variant="secondary" onClick={handleSignIn}>Sign In</Button>
            <Button onClick={handleGetStarted} style={{ background: 'rgb(8 129 255)', color: 'white' }}>Get Started</Button>
          </AuthButtons>
        )}
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header; 