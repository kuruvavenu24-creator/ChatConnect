import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Menu, Search, Settings, User, X } from 'lucide-react';
import { useState } from 'react';
import logoSvg from '../../assets/logo.svg';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationsContext';
import { Avatar } from '../common/Avatar';
import { StatusBadge } from '../common/StatusBadge';

export function Header({ onToggleSidebar, isSidebarOpen = false, globalSearchRef = null }) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleGlobalSearch = (event) => {
    event.preventDefault();
    const clean = searchQuery.trim();
    navigate(clean ? `/search?q=${encodeURIComponent(clean)}` : '/search');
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
          <li>
            <NavLink
              to="/notifications"
              className="notification-link"
              data-unread-notifications={unreadCount}
            >
              <Bell size={15} aria-hidden="true" />
              <span>Notifications</span>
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
          <strong>{user?.fullName || 'Aarav Sharma'}</strong>{' '}
          <StatusBadge status={user?.status || 'online'} showLabel={false} />
        </p>
        <nav aria-label="Account menu">
          <ul>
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
