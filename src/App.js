import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GlobalStyles from './styles/GlobalStyles';
import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import VerifyTokenPage from './pages/VerifyTokenPage';
import DashboardPage from './pages/DashboardPage';
import CreateCompanyPage from './pages/CreateCompanyPage';
import UploadKnowledgeBasePage from './pages/UploadKnowledgeBasePage';
import AboutUsPage from './pages/AboutUsPage';
import CompanyChatsPage from './pages/CompanyChatsPage';
import authService from './api/AuthService';

function App() {
  // Simple protection for /create-company
  const RequireAuth = ({ children }) => {
    if (!authService.isAuthenticated()) {
      window.location.href = '/login';
      return null;
    }
    return children;
  };

  return (
    <BrowserRouter>
      <GlobalStyles />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/verify-token/:userId" element={<VerifyTokenPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/create-company" element={<RequireAuth><CreateCompanyPage /></RequireAuth>} />
        <Route path="/upload-knowledge-base/:companyId" element={<UploadKnowledgeBasePage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/company-chats/:companyId" element={<CompanyChatsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; 