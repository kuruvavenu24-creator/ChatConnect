import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AppLayout } from '../layouts/AppLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { PublicLayout } from '../layouts/PublicLayout';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import LoginPage from '../pages/auth/LoginPage';
import LogoutPage from '../pages/auth/LogoutPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';
import VerifyEmailPage from '../pages/auth/VerifyEmailPage';
import ArchivedChatsPage from '../pages/chat/ArchivedChatsPage';
import ChatPage from '../pages/chat/ChatPage';
import StarredMessagesPage from '../pages/chat/StarredMessagesPage';
import ContactsPage from '../pages/contacts/ContactsPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import GroupChatPage from '../pages/groups/GroupChatPage';
import GroupsPage from '../pages/groups/GroupsPage';
import NotificationsPage from '../pages/notifications/NotificationsPage';
import ProfilePage from '../pages/profile/ProfilePage';
import LandingPage from '../pages/public/LandingPage';
import SearchPage from '../pages/search/SearchPage';
import SettingsPage from '../pages/settings/SettingsPage';
import ForbiddenPage from '../pages/support/ForbiddenPage';
import HelpPage from '../pages/support/HelpPage';
import NotFoundPage from '../pages/support/NotFoundPage';
import OfflinePage from '../pages/support/OfflinePage';
import ServerErrorPage from '../pages/support/ServerErrorPage';
import { ProtectedRoute } from './ProtectedRoute';

function AdaptiveHelpLayout() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <AppLayout /> : <PublicLayout />;
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
      </Route>

      <Route element={<AdaptiveHelpLayout />}>
        <Route path="/help" element={<HelpPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/logout" element={<LogoutPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/groups" element={<GroupsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/archived" element={<ArchivedChatsPage />} />
          <Route path="/starred" element={<StarredMessagesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        <Route element={<AppLayout pageClass="page-chat" />}>
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/chat/:conversationId" element={<ChatPage />} />
        </Route>

        <Route element={<AppLayout pageClass="page-group-chat" />}>
          <Route path="/group-chat" element={<Navigate to="/groups" replace />} />
          <Route path="/group-chat/:groupId" element={<GroupChatPage />} />
          <Route path="/groups/:groupId" element={<GroupChatPage />} />
        </Route>
      </Route>

      <Route path="/403" element={<ForbiddenPage />} />
      <Route path="/500" element={<ServerErrorPage />} />
      <Route path="/offline" element={<OfflinePage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRouter;
