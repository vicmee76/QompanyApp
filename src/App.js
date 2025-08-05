import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import GlobalStyles from './styles/GlobalStyles';
import Header from './components/layout/Header';
import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import VerifyTokenPage from './pages/VerifyTokenPage';
import DashboardPage from './pages/DashboardPage';
import CreateCompanyPage from './pages/CreateCompanyPage';
import UploadKnowledgeBasePage from './pages/UploadKnowledgeBasePage';
import AboutUsPage from './pages/AboutUsPage';
import CompanyChatsPage from './pages/CompanyChatsPage';
import PricingPage from './pages/UpgradePlan';
import VerifyPaymentPage from './pages/VerifyPaymentPage';
import UserSubscriptionHistoryPage from './pages/UserSubscriptionHistoryPage';
import AdminSubscriptionPlansPage from './pages/AdminSubscriptionPlansPage';
import AdminPaymentsPage from './pages/AdminPaymentsPage';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminCompaniesPage from './pages/AdminCompaniesPage';
import AdminChatsPage from './pages/AdminChatsPage';
import AdminUserSubscriptionsPage from './pages/AdminUserSubscriptionsPage';
import AdminRoute from './components/auth/AdminRoute';
import AdminLayout from './components/layout/AdminLayout';
import authService from './api/AuthService';

// Component to conditionally render header
const ConditionalHeader = () => {
  const location = useLocation();
  const shouldShowHeader = location.pathname !== '/about-us';
  return shouldShowHeader ? <Header /> : null;
};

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
      <ConditionalHeader />
      <AdminLayout>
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
          <Route path="/upgrade-plan" element={<PricingPage />} />
          <Route path="/verify-payment" element={<VerifyPaymentPage />} />
          <Route path="/subscription-history" element={<UserSubscriptionHistoryPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin/subscription-plans" element={<AdminRoute><AdminSubscriptionPlansPage /></AdminRoute>} />
          <Route path="/admin/payments" element={<AdminRoute><AdminPaymentsPage /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsersPage /></AdminRoute>} />
          <Route path="/admin/companies" element={<AdminRoute><AdminCompaniesPage /></AdminRoute>} />
          <Route path="/admin/chats" element={<AdminRoute><AdminChatsPage /></AdminRoute>} />
          <Route path="/admin/user-subscriptions" element={<AdminRoute><AdminUserSubscriptionsPage /></AdminRoute>} />
        </Routes>
      </AdminLayout>
    </BrowserRouter>
  );
}

export default App; 