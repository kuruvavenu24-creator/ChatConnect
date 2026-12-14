import { Link, Navigate, Route, Routes } from 'react-router-dom';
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
import HelpPage from '../pages/support/HelpPage';
import { ProtectedRoute } from './ProtectedRoute';

function AdaptiveHelpLayout() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <AppLayout /> : <PublicLayout />;
}

function RouteStagePlaceholder({ title, description, links = [] }) {
  return (
    <section className="page-intro">
      <h1>{title}</h1>
      <p>{description}</p>
      {links.length > 0 && (
        <nav aria-label={`${title} quick navigation`}>
          <ul>
            {links.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={item.primary ? 'cta-primary' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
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

      <Route
        path="/403"
        element={
          <RouteStagePlaceholder
            title="403 — Access Denied"
            description="Permission notice page scheduled for Commit 9."
            links={[{ to: '/', label: 'Return Home' }]}
          />
        }
      />
      <Route
        path="/500"
        element={
          <RouteStagePlaceholder
            title="500 — Interface Error"
            description="Frontend recovery view scheduled for Commit 9."
            links={[{ to: '/', label: 'Return Home' }]}
          />
        }
      />
      <Route
        path="/offline"
        element={
          <RouteStagePlaceholder
            title="Offline Status"
            description="Offline UI page scheduled for Commit 9."
            links={[{ to: '/', label: 'Return Home' }]}
          />
        }
      />
      <Route
        path="*"
        element={
          <RouteStagePlaceholder
            title="404 — Page Not Found"
            description="The requested route does not exist."
            links={[{ to: '/', label: 'Return Home', primary: true }]}
          />
        }
      />
    </Routes>
  );
}

export default AppRouter;
