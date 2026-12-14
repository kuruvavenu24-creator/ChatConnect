import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { storageService } from '../services/storageService';
import { createId } from '../utils/idGenerator';
import { useContacts } from './ContactsContext';

const NotificationsContext = createContext(null);

export function NotificationsProvider({ children }) {
  const { addContact } = useContacts();
  const [notifications, setNotifications] = useState(() => storageService.getNotifications());

  useEffect(() => {
    storageService.saveNotifications(notifications);
  }, [notifications]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const addNotification = useCallback((payload) => {
    const newItem = {
      id: createId('notif'),
      type: payload.type || 'message',
      title: payload.title,
      description: payload.description,
      targetPath: payload.targetPath || '/notifications',
      createdAt: new Date().toISOString(),
      read: false,
      ...payload,
    };
    setNotifications((prev) => [newItem, ...prev]);
    return newItem;
  }, []);

  const markAsRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const toggleRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const deleteNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const handleContactRequest = useCallback(
    (notificationId, decision) => {
      const target = notifications.find((n) => n.id === notificationId);
      if (!target) return null;

      if (decision === 'accept') {
        addContact({
          fullName: target.senderName || 'New Contact',
          username: target.senderUsername || 'newcontact',
          email: target.senderEmail || 'contact@example.com',
          role: target.senderRole || 'ChatConnect Member',
        });
      }

      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notificationId
            ? {
                ...n,
                read: true,
                handled: true,
                decision,
                description:
                  decision === 'accept'
                    ? `Accepted contact request from ${n.senderName}.`
                    : `Declined contact request from ${n.senderName}.`,
              }
            : n
        )
      );
      return target;
    },
    [addContact, notifications]
  );

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        toggleRead,
        markAllAsRead,
        deleteNotification,
        handleContactRequest,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider');
  return ctx;
}
