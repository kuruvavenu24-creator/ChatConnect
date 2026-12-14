import { useEffect, useRef, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { WifiOff } from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';

export function AppLayout({ pageClass = '', extraAside = null }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const globalSearchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useKeyboardShortcuts({
    'ctrl+k': () => {
      if (globalSearchRef.current) {
        globalSearchRef.current.focus();
      } else {
        navigate('/search');
      }
    },
    escape: () => {
      setSidebarOpen(false);
    },
  });

  return (
    <div className={`page-app ${pageClass}`.trim()}>
      <Header
        isSidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        globalSearchRef={globalSearchRef}
      />

      {sidebarOpen && (
        <div
          className="mobile-sidebar-backdrop"
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className={pageClass.includes('page-chat') ? 'chat-workspace' : undefined}>
        {isOffline && (
          <div className="offline-banner" role="status">
            <WifiOff size={16} aria-hidden="true" />
            <span>
              Offline mode detected — ChatConnect frontend simulation continues working with local browser storage.
            </span>
          </div>
        )}
        <Outlet />
      </main>

      {extraAside}

      <Footer variant="app" />
    </div>
  );
}
