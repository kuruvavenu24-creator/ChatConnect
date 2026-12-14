import { Link, NavLink } from 'react-router-dom';
import {
  Archive,
  Bell,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Search,
  Settings,
  Star,
  User,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { useNotifications } from '../../context/NotificationsContext';

export function Sidebar({ isOpen = false, onClose }) {
  const { user } = useAuth();
  const { totalUnreadMessages } = useChat();
  const { unreadCount } = useNotifications();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/chat', label: 'All Chats', icon: MessageSquare, badge: totalUnreadMessages },
    { to: '/contacts', label: 'Contacts', icon: UserCheck },
    { to: '/groups', label: 'Groups', icon: Users },
    { to: '/search', label: 'Search', icon: Search },
    { to: '/archived', label: 'Archived Chats', icon: Archive },
    { to: '/starred', label: 'Starred Messages', icon: Star },
    { to: '/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { to: '/profile', label: 'Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
    { to: '/help', label: 'Help & Support', icon: HelpCircle },
    { to: '/logout', label: 'Logout', icon: LogOut },
  ];

  return (
    <aside
      id="app-sidebar-nav"
      className={`app-sidebar ${isOpen ? 'app-sidebar-open' : ''}`.trim()}
      aria-label="Primary workspace navigation"
    >
      <div className="sidebar-mobile-header">
        <strong>ChatConnect Menu</strong>
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={onClose}
          aria-label="Close navigation drawer"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div
        className="instructions-box"
        style={{ padding: '0.65rem 0.85rem', marginBottom: '1rem' }}
      >
        <Link to="/profile" onClick={onClose} style={{ display: 'block', color: 'var(--white)' }}>
          <strong style={{ display: 'block', fontSize: '0.9rem' }}>
            {user?.fullName || 'Alex Morgan'}
          </strong>
          <small>@{user?.username || 'alexmorgan'}</small>
        </Link>
      </div>

      <nav aria-label="Workspace navigation">
        <ul className="sidebar-nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink to={item.to} onClick={onClose}>
                  <Icon size={16} aria-hidden="true" />
                  <span className="sidebar-nav-label">{item.label}</span>
                  {item.badge > 0 && <span className="unread-badge">{item.badge}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
