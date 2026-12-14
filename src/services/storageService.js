import {
  DEFAULT_SETTINGS,
  DEMO_USERS,
  INITIAL_CONVERSATIONS,
  INITIAL_CONTACTS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';
import {
  clearAppStorage,
  getStorageStats,
  readStorage,
  removeStorage,
  writeStorage,
} from '../utils/storage';

const KEYS = {
  AUTH_SESSION: 'auth_session',
  USERS: 'users',
  CONTACTS: 'contacts',
  CONVERSATIONS: 'conversations',
  MESSAGES: 'messages',
  NOTIFICATIONS: 'notifications',
  SETTINGS: 'settings',
  UI_DRAFT: 'ui_draft',
};

function getLocal() {
  return typeof window !== 'undefined' ? window.localStorage : null;
}

function getSession() {
  return typeof window !== 'undefined' ? window.sessionStorage : null;
}

export const storageService = {
  // Users & Session (Remember Me -> localStorage, Temporary -> sessionStorage)
  getRegisteredUsers() {
    return readStorage(getLocal(), KEYS.USERS, DEMO_USERS);
  },
  saveRegisteredUsers(users) {
    return writeStorage(getLocal(), KEYS.USERS, users);
  },
  getSession() {
    const persistent = readStorage(getLocal(), KEYS.AUTH_SESSION, null);
    if (persistent) return { ...persistent, persistence: 'local' };
    const temp = readStorage(getSession(), KEYS.AUTH_SESSION, null);
    if (temp) return { ...temp, persistence: 'session' };
    return null;
  },
  saveSession(sessionData, rememberMe = true) {
    removeStorage(getLocal(), KEYS.AUTH_SESSION);
    removeStorage(getSession(), KEYS.AUTH_SESSION);
    const engine = rememberMe ? getLocal() : getSession();
    return writeStorage(engine, KEYS.AUTH_SESSION, sessionData);
  },
  clearSession() {
    removeStorage(getLocal(), KEYS.AUTH_SESSION);
    removeStorage(getSession(), KEYS.AUTH_SESSION);
  },

  // Application Entities
  getContacts() {
    return readStorage(getLocal(), KEYS.CONTACTS, INITIAL_CONTACTS);
  },
  saveContacts(contacts) {
    return writeStorage(getLocal(), KEYS.CONTACTS, contacts);
  },

  getConversations() {
    return readStorage(getLocal(), KEYS.CONVERSATIONS, INITIAL_CONVERSATIONS);
  },
  saveConversations(conversations) {
    return writeStorage(getLocal(), KEYS.CONVERSATIONS, conversations);
  },

  getMessages() {
    return readStorage(getLocal(), KEYS.MESSAGES, INITIAL_MESSAGES);
  },
  saveMessages(messages) {
    return writeStorage(getLocal(), KEYS.MESSAGES, messages);
  },

  getNotifications() {
    return readStorage(getLocal(), KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  },
  saveNotifications(notifications) {
    return writeStorage(getLocal(), KEYS.NOTIFICATIONS, notifications);
  },

  getSettings() {
    const saved = readStorage(getLocal(), KEYS.SETTINGS, null);
    if (!saved) return DEFAULT_SETTINGS;
    return {
      account: { ...DEFAULT_SETTINGS.account, ...saved.account },
      appearance: { ...DEFAULT_SETTINGS.appearance, ...saved.appearance },
      notifications: { ...DEFAULT_SETTINGS.notifications, ...saved.notifications },
      privacy: { ...DEFAULT_SETTINGS.privacy, ...saved.privacy },
      chat: { ...DEFAULT_SETTINGS.chat, ...saved.chat },
      accessibility: { ...DEFAULT_SETTINGS.accessibility, ...saved.accessibility },
    };
  },
  saveSettings(settings) {
    return writeStorage(getLocal(), KEYS.SETTINGS, settings);
  },

  // Ephemeral session UI draft state
  getSessionDraft(scope, fallback = '') {
    const drafts = readStorage(getSession(), KEYS.UI_DRAFT, {});
    return drafts[scope] ?? fallback;
  },
  saveSessionDraft(scope, value) {
    const drafts = readStorage(getSession(), KEYS.UI_DRAFT, {});
    drafts[scope] = value;
    return writeStorage(getSession(), KEYS.UI_DRAFT, drafts);
  },

  // Storage Inspection & Reset
  getStorageStats,
  exportSnapshot() {
    return {
      exportedAt: new Date().toISOString(),
      note: 'ChatConnect simulated frontend-only browser data export.',
      contacts: this.getContacts(),
      conversations: this.getConversations(),
      messages: this.getMessages(),
      notifications: this.getNotifications(),
      settings: this.getSettings(),
    };
  },
  resetAllData() {
    clearAppStorage();
  },
};
