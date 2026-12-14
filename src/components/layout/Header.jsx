import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Menu, Search, Settings, ShieldAlert, User, X } from 'lucide-react';
import logoSvg from '../../assets/logo.svg';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationsContext';
import { Avatar } from '../common/Avatar';
import { StatusBadge } from '../common/StatusBadge';

export function Header({ onToggleSidebar, isSidebarOpen = false, globalSearchRef = null }) {
  const { user, emailVerified, updateProfile, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (location.pathname === '/search') {
      setSearchQuery(params.get('q') || '');
    }
  }, [location.pathname, location.search]);

  const handleGlobalSearch = (event) => {
    event.preventDefault();
    const clean = searchQuery.trim();
    navigate(clean ? `/search?q=${encodeURIComponent(clean)}` : '/search');
  };

  const cycleStatus = () => {
    const order = ['online', 'away', 'busy', 'offline'];
    const current = user?.status || 'online';
    const next = order[(order.indexOf(current) + 1) % order.length];
    updateProfile({ status: next });
  };

  return (
    <header className="app-header">
      <div className="app-header-left">
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={onToggleSidebar}
          aria-expanded={isSidebarOpen}
          aria-controls="app-sidebar-nav"
          aria-label={isSidebarOpen ? 'Close navigation sidebar' : 'Open navigation sidebar'}
        >
          {isSidebarOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>

        <p className="brand-identity">
          <Link to="/dashboard" className="brand-link">
            <img src={logoSvg} alt="" className="brand-logo" width="34" height="34" />
            <span>ChatConnect</span>
          </Link>
        </p>
      </div>

      <form className="global-search-form" role="search" onSubmit={handleGlobalSearch}>
        <label htmlFor="global-header-search" className="sr-only">
          Search ChatConnect
        </label>
        <input
          ref={globalSearchRef}
          id="global-header-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search messages, contacts, groups… (Ctrl+K)"
        />
        <button type="submit" aria-label="Run global search">
          <Search size={16} aria-hidden="true" />
          <span className="hide-on-compact">Search</span>
        </button>
      </form>

      <nav className="header-utility-nav" aria-label="Utility navigation">
        <ul>
          {!emailVerified && (
            <li>
              <Link to="/verify-email" className="ui-badge ui-badge-warning">
                <ShieldAlert size={13} aria-hidden="true" /> Verify Demo Email
              </Link>
            </li>
          )}
          <li>
            <NavLink
              to="/notifications"
              className="notification-link"
              data-unread-notifications={unreadCount}
            >
              <Bell size={15} aria-hidden="true" />
              <span className="hide-on-compact">Notifications</span>
              {unreadCount > 0 && <span className="unread-badge">{unreadCount}</span>}
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="header-user-profile">
        <p tabIndex={0}>
          <Avatar
            src={user?.avatar}
            alt={user?.fullName || 'Demo User'}
            size="sm"
            status={user?.status || 'online'}
          />
          <strong>{user?.fullName || 'Alex Morgan'}</strong>
          <StatusBadge status={user?.status || 'online'} showLabel={false} />
        </p>
        <nav aria-label="Account menu">
          <ul>
            <li>
              <button type="button" className="header-menu-logout" style={{ color: 'var(--cyan-hi)' }} onClick={cycleStatus}>
                Switch Status ({user?.status || 'online'})
              </button>
            </li>
            <li>
              <Link to="/profile">
                <User size={14} aria-hidden="true" /> Profile
              </Link>
            </li>
            <li>
              <Link to="/settings">
                <Settings size={14} aria-hidden="true" /> Settings
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="header-menu-logout"
                onClick={() => {
                  logout();
                  navigate('/logout');
                }}
              >
                <LogOut size={14} aria-hidden="true" /> Log Out
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
