import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import defaultAvatar from '../assets/default-avatar.svg';
import { storageService } from '../services/storageService';
import { createId } from '../utils/idGenerator';

const ContactsContext = createContext(null);

export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState(() => storageService.getContacts());

  useEffect(() => {
    storageService.saveContacts(contacts);
  }, [contacts]);

  const addContact = useCallback(({ fullName, username, email, role = 'Team Member', about = '' }) => {
    const cleanUsername = String(username || '')
      .trim()
      .replace(/^@/, '')
      .toLowerCase();

    const exists = contacts.find(
      (c) =>
        (cleanUsername && c.username.toLowerCase() === cleanUsername) ||
        (email && c.email.toLowerCase() === email.trim().toLowerCase())
    );
    if (exists) {
      return { ok: false, error: `${exists.fullName} is already in your contacts.`, contact: exists };
    }

    const newContact = {
      id: createId('user'),
      fullName: fullName.trim(),
      username: cleanUsername || fullName.trim().toLowerCase().replace(/[^a-z0-9]/g, ''),
      email: (email || `${cleanUsername}@example.com`).trim().toLowerCase(),
      role: role.trim() || 'ChatConnect Contact',
      about: about.trim() || 'Added to your local ChatConnect contacts.',
      status: 'online',
      lastSeen: new Date().toISOString(),
      favorite: false,
      avatar: defaultAvatar,
    };

    setContacts((prev) => [newContact, ...prev]);
    return { ok: true, contact: newContact };
  }, [contacts]);

  const updateContact = useCallback((contactId, updates) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === contactId ? { ...c, ...updates } : c))
    );
  }, []);

  const removeContact = useCallback((contactId) => {
    setContacts((prev) => prev.filter((c) => c.id !== contactId));
  }, []);

  const toggleFavorite = useCallback((contactId) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === contactId ? { ...c, favorite: !c.favorite } : c))
    );
  }, []);

  const getContactById = useCallback(
    (contactId) => contacts.find((c) => c.id === contactId) || null,
    [contacts]
  );

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        addContact,
        updateContact,
        removeContact,
        toggleFavorite,
        getContactById,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
}

export function useContacts() {
  const ctx = useContext(ContactsContext);
  if (!ctx) throw new Error('useContacts must be used within ContactsProvider');
  return ctx;
}
