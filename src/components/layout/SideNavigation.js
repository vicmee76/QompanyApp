import styled from 'styled-components';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const SideNavContainer = styled.div`
  position: fixed;
  left: 0;
  top: 80px;
  height: calc(100vh - 80px);
  width: 280px;
  background: #ffffff;
  border-right: 1px solid #e0e0e0;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  z-index: 999;
  overflow-y: auto;
  transition: transform 0.3s ease;
  transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  
  @media (min-width: 769px) {
    transform: translateX(0);
  }
  
  @media (max-width: 768px) {
    top: 64px;
    height: calc(100vh - 64px);
    width: 100%;
    max-width: 320px;
    box-shadow: 4px 0 12px rgba(0, 0, 0, 0.15);
  }
  
  @media (max-width: 480px) {
    top: 60px;
    height: calc(100vh - 60px);
    max-width: 280px;
  }
`;

const SideNavHeader = styled.div`
  padding: 24px 20px 20px;
  border-bottom: 1px solid #f0f0f0;
  background: #fafbfc;
`;

const SideNavTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

const SideNavSubtitle = styled.p`
  font-size: 14px;
  color: #666;
  margin: 4px 0 0 0;
`;

const MenuSection = styled.div`
  padding: 20px 0;
  
  @media (max-width: 768px) {
    padding: 16px 0;
  }
  
  @media (max-width: 480px) {
    padding: 12px 0;
  }
`;

const MenuTitle = styled.div`
  padding: 0 20px 12px;
  font-size: 12px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const MenuItem = styled.div`
  padding: 14px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  background: ${props => props.isActive ? '#f8f9ff' : 'transparent'};
  border-left-color: ${props => props.isActive ? '#007AFF' : 'transparent'};
  margin: 2px 0;
  
  &:hover {
    background: #f8f9ff;
    border-left-color: #007AFF;
  }
  
  @media (max-width: 768px) {
    padding: 16px 20px;
    margin: 1px 0;
  }
  
  @media (max-width: 480px) {
    padding: 14px 16px;
  }
`;

const MenuItemText = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.isActive ? '#007AFF' : '#333'};
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const MenuItemIcon = styled.span`
  margin-right: 12px;
  font-size: 16px;
  color: ${props => props.isActive ? '#007AFF' : '#666'};
`;

const ToggleButton = styled.button`
  position: fixed;
  left: 20px;
  top: 100px;
  z-index: 1001;
  background: #007AFF;
  color: white;
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
  transition: all 0.3s ease;
  font-size: 16px;
  
  &:hover {
    background: #0056cc;
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (min-width: 769px) {
    display: none;
  }
  
  @media (max-width: 768px) {
    left: 16px;
    top: 84px;
    width: 44px;
    height: 44px;
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    left: 12px;
    top: 80px;
    width: 40px;
    height: 40px;
    font-size: 13px;
  }
  
  @media (max-width: 360px) {
    left: 8px;
    top: 76px;
    width: 36px;
    height: 36px;
    font-size: 12px;
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 998;
  opacity: ${props => props.isOpen ? 1 : 0};
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
  
  @media (min-width: 769px) {
    display: none;
  }
`;

const SideNavigation = ({ isAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const configurationMenuItems = [
    { id: 'users', label: 'Users', icon: '👥', path: '/admin/users' },
    { id: 'companies', label: 'Companies', icon: '🏢', path: '/admin/companies' },
    { id: 'chats', label: 'Chats', icon: '💬', path: '/admin/chats' },
    { id: 'subscription-plans', label: 'Subscription Plans', icon: '📋', path: '/admin/subscription-plans' },
    { id: 'payments', label: 'Payments', icon: '💳', path: '/admin/payments' },
    { id: 'user-subscriptions', label: 'User Subscriptions', icon: '🔗', path: '/admin/user-subscriptions' }
  ];

  const handleMenuItemClick = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  const isActiveMenuItem = (path) => {
    return location.pathname === path;
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <>
      <ToggleButton onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </ToggleButton>

      <Overlay isOpen={isOpen} onClick={() => setIsOpen(false)} />

      <SideNavContainer isOpen={isOpen}>

        <MenuSection>
          <br></br>
          <MenuTitle>Dashboard</MenuTitle>
          <MenuItem isActive={isActiveMenuItem('/dashboard')} onClick={() => handleMenuItemClick('/dashboard')}>
            <MenuItemIcon>🏠</MenuItemIcon>
            <MenuItemText isActive={isActiveMenuItem('/dashboard')} onClick={() => handleMenuItemClick('/dashboard')}>Dashboard</MenuItemText>
          </MenuItem>
          <br></br>

          <MenuTitle>Configurations</MenuTitle>
          {configurationMenuItems.map((item) => (
            <MenuItem
              key={item.id}
              isActive={isActiveMenuItem(item.path)}
              onClick={() => handleMenuItemClick(item.path)}
            >
              <MenuItemIcon isActive={isActiveMenuItem(item.path)}>
                {item.icon}
              </MenuItemIcon>
              <MenuItemText isActive={isActiveMenuItem(item.path)}>
                {item.label}
              </MenuItemText>
            </MenuItem>
          ))}
        </MenuSection>
      </SideNavContainer>
    </>
  );
};

export default SideNavigation; 