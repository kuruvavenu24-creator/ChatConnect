import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { Badge } from './Badge';
import { Modal } from './Modal';

const TITLE_MAP = [
  { prefix: '/chat', title: 'Messages — ChatConnect' },
  { prefix: '/group-chat', title: 'Group Chat — ChatConnect' },
  { prefix: '/groups', title: 'Group Channels — ChatConnect' },
  { prefix: '/contacts', title: 'Contacts — ChatConnect' },
  { prefix: '/notifications', title: 'Notifications — ChatConnect' },
  { prefix: '/search', title: 'Global Search — ChatConnect' },
  { prefix: '/archived', title: 'Archived Chats — ChatConnect' },
  { prefix: '/starred', title: 'Starred Messages — ChatConnect' },
  { prefix: '/profile', title: 'Profile — ChatConnect' },
  { prefix: '/settings', title: 'Settings — ChatConnect' },
  { prefix: '/help', title: 'Help & Support — ChatConnect' },
  { prefix: '/dashboard', title: 'Dashboard — ChatConnect' },
  { prefix: '/login', title: 'Sign In — ChatConnect' },
  { prefix: '/register', title: 'Create Account — ChatConnect' },
  { prefix: '/verify-email', title: 'Verify Email — ChatConnect' },
  { prefix: '/forgot-password', title: 'Recover Password — ChatConnect' },
  { prefix: '/reset-password', title: 'Reset Password — ChatConnect' },
  { prefix: '/logout', title: 'Signed Out — ChatConnect' },
  { prefix: '/403', title: '403 Access Denied — ChatConnect' },
  { prefix: '/500', title: '500 Error — ChatConnect' },
  { prefix: '/offline', title: 'Offline Mode — ChatConnect' },
];

export function RouteTitleManager() {
  const { pathname, hash } = useLocation();
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useEffect(() => {
    const match = TITLE_MAP.find((item) => pathname.startsWith(item.prefix));
    document.title = pathname === '/' ? 'ChatConnect — Modern Messaging Frontend' : match?.title || 'ChatConnect';

    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  useKeyboardShortcuts({
    '?': () => setShortcutsOpen((prev) => !prev),
  });

  return (
    <Modal
      isOpen={shortcutsOpen}
      onClose={() => setShortcutsOpen(false)}
      title="Keyboard Shortcuts"
      subtitle="Press Esc anytime to close this dialog."
      size="sm"
    >
      <dl>
        <dt>
          <Badge tone="cyan">Ctrl + K</Badge>
        </dt>
        <dd>Jump to Global Search or focus header search.</dd>
        <dt>
          <Badge tone="cyan">/</Badge>
        </dt>
        <dd>Search inside the active chat conversation.</dd>
        <dt>
          <Badge tone="cyan">Enter</Badge>
        </dt>
        <dd>Send message inside the composer.</dd>
        <dt>
          <Badge tone="cyan">Shift + Enter</Badge>
        </dt>
        <dd>Insert a newline without sending.</dd>
        <dt>
          <Badge tone="cyan">Esc</Badge>
        </dt>
        <dd>Close open dialogs or cancel active reply.</dd>
        <dt>
          <Badge tone="cyan">?</Badge>
        </dt>
        <dd>Toggle this shortcuts helper.</dd>
      </dl>
    </Modal>
  );
}
