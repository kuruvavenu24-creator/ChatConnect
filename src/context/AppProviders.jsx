import { AuthProvider } from './AuthContext';
import { ChatProvider } from './ChatContext';
import { ContactsProvider } from './ContactsContext';
import { NotificationsProvider } from './NotificationsContext';
import { SettingsProvider } from './SettingsContext';
import { ToastProvider } from './ToastContext';

export function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <SettingsProvider>
          <ContactsProvider>
            <NotificationsProvider>
              <ChatProvider>{children}</ChatProvider>
            </NotificationsProvider>
          </ContactsProvider>
        </SettingsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
