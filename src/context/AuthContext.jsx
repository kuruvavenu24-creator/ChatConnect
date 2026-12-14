import { createContext, useCallback, useContext, useState } from 'react';
import defaultAvatar from '../assets/default-avatar.svg';
import { storageService } from '../services/storageService';
import { createId } from '../utils/idGenerator';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => storageService.getRegisteredUsers());
  const [session, setSession] = useState(() => storageService.getSession());

  const persistUsers = useCallback((nextUsers) => {
    setUsers(nextUsers);
    storageService.saveRegisteredUsers(nextUsers);
  }, []);

  const login = useCallback(
    ({ identifier, password, rememberMe = true }) => {
      const normalized = String(identifier || '').trim().toLowerCase().replace(/^@/, '');
      const matched = users.find(
        (u) => u.email.toLowerCase() === normalized || u.username.toLowerCase() === normalized
      );

      if (!matched) {
        return { ok: false, error: 'No demo account matched that email or username.' };
      }
      if (matched.passwordDemo && password !== matched.passwordDemo) {
        return { ok: false, error: 'Incorrect demo password. Use Demo@1234 or your registered password.' };
      }

      const nextSession = {
        user: { ...matched, status: 'online' },
        emailVerified: matched.emailVerified ?? true,
        loggedInAt: new Date().toISOString(),
      };
      storageService.saveSession(nextSession, rememberMe);
      setSession({ ...nextSession, persistence: rememberMe ? 'local' : 'session' });
      return { ok: true, user: nextSession.user };
    },
    [users]
  );

  const loginAsDemo = useCallback(
    (userId = 'user-101', rememberMe = true) => {
      const target = users.find((u) => u.id === userId) || users[0];
      const nextSession = {
        user: { ...target, status: 'online' },
        emailVerified: true,
        loggedInAt: new Date().toISOString(),
      };
      storageService.saveSession(nextSession, rememberMe);
      setSession({ ...nextSession, persistence: rememberMe ? 'local' : 'session' });
      return nextSession.user;
    },
    [users]
  );

  const register = useCallback(
    ({ fullName, username, email, password, rememberMe = true }) => {
      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanUsername = String(username || '').trim().replace(/^@/, '').toLowerCase();

      const conflict = users.find(
        (u) => u.email.toLowerCase() === cleanEmail || u.username.toLowerCase() === cleanUsername
      );
      if (conflict) {
        return { ok: false, error: 'An account with that email or username already exists locally.' };
      }

      const newUser = {
        id: createId('user'),
        fullName: fullName.trim(),
        username: cleanUsername,
        email: cleanEmail,
        passwordDemo: password,
        role: 'ChatConnect Member',
        about: 'New ChatConnect workspace member.',
        status: 'online',
        avatar: defaultAvatar,
        emailVerified: false,
        createdAt: new Date().toISOString(),
      };

      const nextUsers = [...users, newUser];
      persistUsers(nextUsers);

      const nextSession = {
        user: newUser,
        emailVerified: false,
        loggedInAt: new Date().toISOString(),
      };
      storageService.saveSession(nextSession, rememberMe);
      setSession({ ...nextSession, persistence: rememberMe ? 'local' : 'session' });
      return { ok: true, user: newUser };
    },
    [persistUsers, users]
  );

  const verifyEmail = useCallback(
    (code) => {
      if (String(code || '').trim().length < 4) {
        return { ok: false, error: 'Enter the 6-digit demo verification code (e.g. 482910).' };
      }
      if (!session?.user) {
        return { ok: false, error: 'No active registration session found.' };
      }
      const updatedUser = { ...session.user, emailVerified: true };
      const nextUsers = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
      persistUsers(nextUsers);
      const nextSession = { ...session, user: updatedUser, emailVerified: true };
      storageService.saveSession(nextSession, session.persistence !== 'session');
      setSession(nextSession);
      return { ok: true };
    },
    [persistUsers, session, users]
  );

  const updateProfile = useCallback(
    (updates) => {
      if (!session?.user) return null;
      const updatedUser = { ...session.user, ...updates };
      const nextUsers = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
      persistUsers(nextUsers);
      const nextSession = { ...session, user: updatedUser };
      storageService.saveSession(nextSession, session.persistence !== 'session');
      setSession(nextSession);
      return updatedUser;
    },
    [persistUsers, session, users]
  );

  const updatePasswordDemo = useCallback(
    ({ currentPassword, newPassword }) => {
      if (!session?.user) return { ok: false, error: 'Not signed in.' };
      if (session.user.passwordDemo && currentPassword !== session.user.passwordDemo) {
        return { ok: false, error: 'Current password does not match your demo password.' };
      }
      updateProfile({ passwordDemo: newPassword });
      return { ok: true };
    },
    [session, updateProfile]
  );

  const resetPasswordByEmail = useCallback(
    (email, newPassword) => {
      const cleanEmail = String(email || '').trim().toLowerCase();
      const target = users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (!target) {
        return { ok: false, error: 'No local demo account found for that email address.' };
      }
      const nextUsers = users.map((u) =>
        u.id === target.id ? { ...u, passwordDemo: newPassword } : u
      );
      persistUsers(nextUsers);
      return { ok: true };
    },
    [persistUsers, users]
  );

  const logout = useCallback(() => {
    storageService.clearSession();
    setSession(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        session,
        demoUsers: users,
        isAuthenticated: Boolean(session?.user),
        emailVerified: Boolean(session?.emailVerified ?? session?.user?.emailVerified ?? true),
        login,
        loginAsDemo,
        register,
        verifyEmail,
        updateProfile,
        updatePasswordDemo,
        resetPasswordByEmail,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
