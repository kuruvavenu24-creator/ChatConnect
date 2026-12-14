import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { PublicLayout } from '../layouts/PublicLayout';
import { ProtectedRoute } from './ProtectedRoute';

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
        <Route
          path="/"
          element={
            <RouteStagePlaceholder
              title="ChatConnect Foundation Ready"
              description="Modular React + Vite frontend architecture, state providers, browser persistence helpers, and route guards initialized."
              links={[
                { to: '/login', label: 'Login', primary: true },
                { to: '/register', label: 'Create Account' },
                { to: '/dashboard', label: 'Open Workspace' },
              ]}
            />
          }
        />
        <Route
          path="/help"
          element={
            <RouteStagePlaceholder
              title="Help & Support"
              description="Help center and FAQ module prepared in the router architecture."
              links={[{ to: '/', label: 'Return Home' }]}
            />
          }
        />
      </Route>

      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={
            <RouteStagePlaceholder
              title="Sign In to ChatConnect"
              description="Authentication views and validation flows ready for Commit 3 implementation."
              links={[
                { to: '/register', label: 'Register' },
                { to: '/forgot-password', label: 'Forgot Password' },
              ]}
            />
          }
        />
        <Route
          path="/register"
          element={
            <RouteStagePlaceholder
              title="Create ChatConnect Account"
              description="Registration view ready for Commit 3 implementation."
              links={[{ to: '/login', label: 'Back to Login' }]}
            />
          }
        />
        <Route
          path="/forgot-password"
          element={
            <RouteStagePlaceholder
              title="Forgot Password"
              description="Password recovery request screen ready for Commit 3."
              links={[{ to: '/login', label: 'Back to Login' }]}
            />
          }
        />
        <Route
          path="/reset-password"
          element={
            <RouteStagePlaceholder
              title="Reset Password"
              description="Password reset screen ready for Commit 3."
              links={[{ to: '/login', label: 'Back to Login' }]}
            />
          }
        />
        <Route
          path="/verify-email"
          element={
            <RouteStagePlaceholder
              title="Verify Email"
              description="Simulated email verification screen ready for Commit 3."
              links={[{ to: '/login', label: 'Back to Login' }]}
            />
          }
        />
        <Route
          path="/logout"
          element={
            <RouteStagePlaceholder
              title="Signed Out"
              description="Session cleared safely from browser storage."
              links={[{ to: '/login', label: 'Sign In Again', primary: true }]}
            />
          }
        />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route
            path="/dashboard"
            element={
              <RouteStagePlaceholder
                title="Dashboard"
                description="Workspace metrics and live activity module scheduled for Commit 4."
                links={[{ to: '/chat', label: 'Open Chat', primary: true }]}
              />
            }
          />
          <Route
            path="/contacts"
            element={
              <RouteStagePlaceholder
                title="Contacts"
                description="Contacts directory module scheduled for Commit 6."
              />
            }
          />
          <Route
            path="/groups"
            element={
              <RouteStagePlaceholder
                title="Groups"
                description="Group management module scheduled for Commit 6."
              />
            }
          />
          <Route
            path="/notifications"
            element={
              <RouteStagePlaceholder
                title="Notifications"
                description="Notification center module scheduled for Commit 7."
              />
            }
          />
          <Route
            path="/search"
            element={
              <RouteStagePlaceholder
                title="Global Search"
                description="Application-wide search module scheduled for Commit 7."
              />
            }
          />
          <Route
            path="/archived"
            element={
              <RouteStagePlaceholder
                title="Archived Chats"
                description="Archived conversations module scheduled for Commit 7."
              />
            }
          />
          <Route
            path="/starred"
            element={
              <RouteStagePlaceholder
                title="Starred Messages"
                description="Starred messages module scheduled for Commit 7."
              />
            }
          />
          <Route
            path="/profile"
            element={
              <RouteStagePlaceholder
                title="User Profile"
                description="Editable profile module scheduled for Commit 8."
              />
            }
          />
          <Route
            path="/settings"
            element={
              <RouteStagePlaceholder
                title="Settings"
                description="Preferences and privacy controls scheduled for Commit 8."
              />
            }
          />
        </Route>

        <Route element={<AppLayout pageClass="page-chat" />}>
          <Route
            path="/chat"
            element={
              <RouteStagePlaceholder
                title="Messages"
                description="Interactive chat workspace scheduled for Commit 5."
              />
            }
          />
          <Route
            path="/chat/:conversationId"
            element={
              <RouteStagePlaceholder
                title="Conversation"
                description="Interactive conversation thread scheduled for Commit 5."
              />
            }
          />
        </Route>

        <Route element={<AppLayout pageClass="page-group-chat" />}>
          <Route
            path="/group-chat"
            element={<Navigate to="/groups" replace />}
          />
          <Route
            path="/group-chat/:groupId"
            element={
              <RouteStagePlaceholder
                title="Group Chat"
                description="Group messaging thread scheduled for Commit 6."
              />
            }
          />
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
