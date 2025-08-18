import styled from 'styled-components';
import { components } from '../../config/designSystem';
import Button from '../ui/Button';
import Logo from '../ui/Logo';
import SideNavigation from './SideNavigation';
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import authService from '../../api/AuthService';
import SubscriptionPlanService from '../../api/SubscriptionPlanService';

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
  width: 100%;
  box-sizing: border-box;
  overflow-x: visible; /* Allow mobile menu to be visible */
  
  @media (max-width: 768px) {
    padding: 16px 0;
  }
  
  @media (max-width: 480px) {
    padding: 12px 0;
  }
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 34px;
  max-width: 100%;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
  position: relative;
  
  @media (max-width: 768px) {
    padding: 0 24px;
  }
  
  @media (max-width: 480px) {
    padding: 0 16px;
  }
  
  @media (max-width: 360px) {
    padding: 0 12px;
  }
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
  font-weight: 600;
  
  &:hover {
    color: #007AFF;
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 16px;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  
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
  
  @media (max-width: 480px) {
    padding: 8px 16px;
    font-size: 14px;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  margin-left: 16px;
  
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    padding: 6px;
    margin-left: 12px;
  }
`;

const MobileMenuIcon = styled.div`
  width: 24px;
  height: 18px;
  position: relative;
  
  span {
    display: block;
    position: absolute;
    height: 2px;
    width: 100%;
    background: #333;
    border-radius: 1px;
    opacity: 1;
    left: 0;
    transform: rotate(0deg);
    transition: .25s ease-in-out;
    
    &:nth-child(1) {
      top: 0px;
      transform-origin: left center;
    }
    
    &:nth-child(2) {
      top: 8px;
      transform-origin: left center;
    }
    
    &:nth-child(3) {
      top: 16px;
      transform-origin: left center;
    }
  }
  
  ${props => props.open && `
    span:nth-child(1) {
      transform: rotate(45deg);
      top: 0px;
      left: 4px;
    }
    
    span:nth-child(2) {
      width: 0%;
      opacity: 0;
    }
    
    span:nth-child(3) {
      transform: rotate(-45deg);
      top: 16px;
      left: 4px;
    }
  `}
`;

const MobileMenu = styled.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  z-index: 1001;
  width: 100%;
  box-sizing: border-box;
  
  @media (max-width: 768px) {
    display: ${props => props.open ? 'block' : 'none'};
  }
`;

const MobileNavLink = styled.a`
  display: block;
  padding: 16px 24px;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  text-decoration: none;
  border-bottom: 1px solid #f5f5f5;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #f8f9fa;
    color: #007AFF;
  }
  
  @media (max-width: 480px) {
    padding: 14px 16px;
    font-size: 15px;
  }
`;

const MobileAuthSection = styled.div`
  padding: 16px 24px;
  border-top: 1px solid #e0e0e0;
  
  @media (max-width: 480px) {
    padding: 14px 16px;
  }
`;

const MobileAuthButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  
  @media (max-width: 480px) {
    gap: 10px;
  }
`;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userDisplayName, setUserDisplayName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const subscriptionPlanService = new SubscriptionPlanService();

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
        setUserRole(authService.getUserRole());
      } else {
        setUserDisplayName('');
        setUserRole('');
      }
    };

    // Close mobile menu when clicking outside
    const handleClickOutside = (event) => {
      if (mobileMenuOpen && !event.target.closest('header')) {
        setMobileMenuOpen(false);
      }
    };

    // Close mobile menu on escape key
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    // Initial check
    checkAuth();
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);

    // Listen for storage changes (when user logs in/out from another tab)
    const handleStorageChange = () => {
      checkAuth();
    };

    // Listen for custom auth change events
    const handleAuthChange = () => {
      checkAuth();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('authStateChanged', handleAuthChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authStateChanged', handleAuthChange);
    };
  }, [mobileMenuOpen]);

  const handleGetStarted = async () => {
    try {
      // Fetch subscription plans to find the free plan
      const response = await subscriptionPlanService.getAllSubscriptionPlans({ page: 1, limit: 10 });
      
      if (response.ok) {
        // Find the free plan (price === 0)
        const freePlan = (response.data.subscriptionPlans || [])
          .find(plan => plan.isActive && plan.price === 0);
        
        // Navigate to sign up page with the free plan ID
        navigate('/signup', { 
          state: { 
            selectedPlanId: freePlan ? freePlan._id : null
          } 
        });
      } else {
        // Fallback if plans can't be fetched
        navigate('/signup');
      }
    } catch (error) {
      console.error('Error fetching plans:', error);
      // Fallback if there's an error
      navigate('/signup');
    }
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setUserDisplayName('');
    setUserRole('');
    setMobileMenuOpen(false);
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('authStateChanged'));
    navigate('/');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleMobileNavClick = (href) => {
    setMobileMenuOpen(false);
    if (href.startsWith('/')) {
      navigate(href);
    } else if (href.startsWith('#')) {
      // Handle anchor links
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = href;
    }
  };

  return (
    <>
      <HeaderContainer scrolled={scrolled}>
        <HeaderContent>
          <Logo />

          {!isAuthenticated ? (
            <Nav style={{ gap: '50px' }}>
              <NavLink href="/chat">Ask Qompany</NavLink>
            </Nav>
          ) : (
            <Nav style={{ gap: '50px' }}>
              <NavLink href="/dashboard">Dashboard</NavLink>
              {/* <NavLink href="#pricing">Analytics</NavLink> */}
              <NavLink href="/subscription-history">Subscriptions</NavLink> 
            </Nav>
          )}

          <div style={{ display: 'flex', alignItems: 'center' }}>
            {isAuthenticated ? (
              <UserInfo>
                <LogoutButton variant="default" onClick={handleLogout}>Logout</LogoutButton>
              </UserInfo>
            ) : (
              <AuthButtons>
                <Button variant="secondary" onClick={handleSignIn}>Sign In</Button>
                <Button onClick={handleGetStarted} style={{ background: 'rgb(8 129 255)', color: 'white' }}>Get Started</Button>
              </AuthButtons>
            )}
            
            <MobileMenuButton onClick={toggleMobileMenu}>
              <MobileMenuIcon open={mobileMenuOpen}>
                <span></span>
                <span></span>
                <span></span>
              </MobileMenuIcon>
            </MobileMenuButton>
          </div>
        </HeaderContent>
        
        <MobileMenu open={mobileMenuOpen}>
          {!isAuthenticated ? (
            <>
              <MobileNavLink href="/chat" onClick={() => handleMobileNavClick('/chat')}>
                Ask Qompany
              </MobileNavLink>
              <MobileAuthSection>
                <MobileAuthButtons>
                  <Button variant="secondary" onClick={() => { handleSignIn(); setMobileMenuOpen(false); }}>
                    Sign In
                  </Button>
                  <Button 
                    onClick={() => { handleGetStarted(); setMobileMenuOpen(false); }} 
                    style={{ background: 'rgb(8 129 255)', color: 'white' }}
                  >
                    Get Started
                  </Button>
                </MobileAuthButtons>
              </MobileAuthSection>
            </>
          ) : (
            <>
              <MobileNavLink href="/dashboard" onClick={() => handleMobileNavClick('/dashboard')}>
                Dashboard
              </MobileNavLink>
              {/* <MobileNavLink href="#pricing" onClick={() => handleMobileNavClick('#pricing')}>
                Analytics
              </MobileNavLink> */}
              <MobileNavLink href="/subscription-history" onClick={() => handleMobileNavClick('/subscription-history')}>
                Subscriptions
              </MobileNavLink>
              <MobileAuthSection>
                <LogoutButton variant="default" onClick={handleLogout} style={{ width: '100%' }}>
                  Logout
                </LogoutButton>
              </MobileAuthSection>
            </>
          )}
        </MobileMenu>
      </HeaderContainer>
      
      {/* Only show SideNavigation if user is admin and not on auth pages */}
      {isAuthenticated && userRole === 'admin' && !['/login', '/signup'].includes(location.pathname) && (
        <SideNavigation isAdmin={userRole === 'admin'} />
      )}
    </>
  );
};

export default Header; 