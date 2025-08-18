import styled from 'styled-components';
import Container from '../ui/Container';

const PageContainer = styled.div`
  padding-top: 30px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
`;

const UserPageLayout = ({ children }) => {
  return (
    <PageContainer>
      <Container>
        {children}
      </Container>
    </PageContainer>
  );
};

export default UserPageLayout; 