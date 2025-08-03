import styled from 'styled-components';
import { useLocation } from 'react-router-dom';
import authService from '../../api/AuthService';

const LayoutContainer = styled.div`
  margin-left: ${props => props.isAdminRoute ? '280px' : '0'};
  transition: margin-left 0.3s ease;
  min-height: 100vh;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const userRole = authService.getUserRole();
  const isAdmin = userRole === 'admin';

  return (
    <LayoutContainer isAdminRoute={isAdminRoute && isAdmin}>
      {children}
    </LayoutContainer>
  );
};

export default AdminLayout; 