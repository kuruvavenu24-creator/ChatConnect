import { useState } from 'react';
import {
  Accessibility,
  Bell,
  Database,
  Download,
  Keyboard,
  Lock,
  MessageSquare,
  Palette,
  RotateCcw,
  Shield,
  Trash2,
  User,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PasswordField } from '../../components/auth/PasswordField';
import { Badge, Button, ConfirmDialog, Input } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';
import { storageService } from '../../services/storageService';
import { getStorageStats } from '../../utils/storage';

const SETTINGS_SECTIONS = [
  { key: 'all', label: 'All Sections', icon: Shield },
  { key: 'account', label: 'Account', icon: Lock },
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'appearance', label: 'Appearance', icon: Palette },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'privacy', label: 'Privacy', icon: Shield },
  { key: 'chat', label: 'Chat', icon: MessageSquare },
  { key: 'accessibility', label: 'Accessibility', icon: Accessibility },
  { key: 'shortcuts', label: 'Shortcuts', icon: Keyboard },
  { key: 'storage', label: 'Data & Storage', icon: Database },
];

export function SettingsPage() {
  const { user, updatePasswordDemo, updateProfile, logout } = useAuth();
  const { settings, updateSettingsSection, resetSettings } = useSettings();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('all');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwdError, setPwdError] = useState('');
  const [storageStats, setStorageStats] = useState(() => getStorageStats());
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [confirmDeleteAccount, setConfirmDeleteAccount] = useState(false);

  const showSection = (key) => activeTab === 'all' || activeTab === key;

  const handlePasswordChange = (event) => {
    event.preventDefault();
    setPwdError('');
    if (newPassword.length < 8) {
      setPwdError('New password must be at least 8 characters.');
      return;
    }
    const res = updatePasswordDemo({ currentPassword, newPassword });
    if (!res.ok) {
      setPwdError(res.error);
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    addToast({
      title: 'Demo Password Updated',
      message: 'Your local account password was updated.',
      type: 'success',
    });
  };

  const handleDownloadSnapshot = () => {
    const data = storageService.exportSnapshot();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chatconnect-snapshot-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    addToast({
      title: 'Snapshot Exported',
      message: 'Downloaded your local ChatConnect browser data as JSON.',
      type: 'success',
    });
  };

  return (
    <>
      <section className="page-intro" aria-labelledby="settings-heading">
        <div className="flex-between">
          <div>
            <h1 id="settings-heading">Settings &amp; Preferences</h1>
            <p className="text-muted">
              Customize Midnight Frost appearance, privacy, chat controls, accessibility, and local storage data.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              resetSettings();
              addToast({
                title: 'Preferences Reset',
                message: 'Restored default appearance, chat, and privacy preferences.',
                type: 'info',
              });
            }}
          >
            <RotateCcw size={15} aria-hidden="true" /> Reset Preferences
          </Button>
        </div>

        <div className="settings-tabs" role="tablist" aria-label="Settings sections" style={{ marginTop: '0.6rem' }}>
          {SETTINGS_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <Button
                key={sec.key}
                variant="secondary"
                role="tab"
                aria-selected={activeTab === sec.key}
                className={`filter-tab ${activeTab === sec.key ? 'filter-tab-active' : ''}`.trim()}
                onClick={() => setActiveTab(sec.key)}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{sec.label}</span>
              </Button>
            );
          })}
        </div>
      </section>

      {showSection('account') && (
        <section className="settings-section" aria-labelledby="acc-settings-heading">
          <h2 id="acc-settings-heading">Account Settings</h2>
          <div className="settings-preference-row">
            <div>
              <strong>Simulated 2FA Badge</strong>
              <div className="text-muted">Display demo two-factor verification status on session checks.</div>
            </div>
            <input
              type="checkbox"
              aria-label="Enable simulated 2FA badge"
              checked={settings.account.twoFactorDemoEnabled}
              onChange={(event) =>
                updateSettingsSection('account', { twoFactorDemoEnabled: event.target.checked })
              }
            />
          </div>

          <div className="settings-preference-row">
            <label htmlFor="session-timeout-select">Demo Session Timeout Reminder (minutes)</label>
            <select
              id="session-timeout-select"
              style={{ width: 'auto', minWidth: '140px' }}
              value={settings.account.sessionTimeoutMinutes}
              onChange={(event) =>
                updateSettingsSection('account', {
                  sessionTimeoutMinutes: Number(event.target.value),
                })
              }
            >
              <option value={15}>15 minutes</option>
              <option value={60}>60 minutes</option>
              <option value={180}>3 hours</option>
            </select>
          </div>

          <form onSubmit={handlePasswordChange} style={{ marginTop: '1.25rem' }}>
            <fieldset>
              <legend>Update Local Demo Password</legend>
              {pwdError && (
                <p className="field-error-text" role="alert">
                  {pwdError}
                </p>
              )}
              <PasswordField
                id="settings-current-pw"
                label="Current Demo Password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                minLength={4}
              />
              <PasswordField
                id="settings-new-pw"
                label="New Demo Password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                autoComplete="new-password"
                showStrength
              />
              <Button type="submit" variant="primary">
                Update Password
              </Button>
            </fieldset>
          </form>
        </section>
      )}

      {showSection('profile') && (
        <section className="settings-section" aria-labelledby="prof-settings-heading">
          <h2 id="prof-settings-heading">Profile Settings</h2>
          <div className="settings-preference-row">
            <div>
              <strong>Signed in as {user?.fullName}</strong>
              <div className="text-muted">@{user?.username} &middot; {user?.email}</div>
            </div>
            <Link to="/profile" className="btn-secondary">
              Edit Full Profile
            </Link>
          </div>

          <div className="settings-preference-row">
            <label htmlFor="settings-availability">Quick Availability Status</label>
            <select
              id="settings-availability"
              style={{ width: 'auto', minWidth: '150px' }}
              value={user?.status || 'online'}
              onChange={(event) => {
                updateProfile({ status: event.target.value });
                addToast({
                  title: 'Presence Updated',
                  message: `Status changed to ${event.target.value}.`,
                  type: 'info',
                });
              }}
            >
              <option value="online">Online</option>
              <option value="away">Away</option>
              <option value="busy">Busy</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </section>
      )}

      {showSection('appearance') && (
        <section className="settings-section" aria-labelledby="app-settings-heading">
          <h2 id="app-settings-heading">Appearance Settings (Midnight Frost)</h2>

          <div className="settings-preference-row">
            <label htmlFor="density-select">Layout Spacing Density</label>
            <select
              id="density-select"
              style={{ width: 'auto', minWidth: '160px' }}
              value={settings.appearance.density}
              onChange={(event) =>
                updateSettingsSection('appearance', { density: event.target.value })
              }
            >
              <option value="comfortable">Comfortable</option>
              <option value="compact">Compact</option>
            </select>
          </div>

          <div className="settings-preference-row">
            <label htmlFor="glow-select">Cyan Glass Glow Intensity</label>
            <select
              id="glow-select"
              style={{ width: 'auto', minWidth: '160px' }}
              value={settings.appearance.cyanGlowIntensity}
              onChange={(event) =>
                updateSettingsSection('appearance', { cyanGlowIntensity: event.target.value })
              }
            >
              <option value="subtle">Subtle</option>
              <option value="balanced">Balanced (Default)</option>
              <option value="bright">Bright</option>
            </select>
          </div>

          <div className="settings-preference-row">
            <div>
              <strong>Reduce Interface Motion</strong>
              <div className="text-muted">Disables hover transitions and animations immediately.</div>
            </div>
            <input
              type="checkbox"
              aria-label="Reduce interface motion"
              checked={settings.appearance.reducedMotion}
              onChange={(event) =>
                updateSettingsSection('appearance', { reducedMotion: event.target.checked })
              }
            />
          </div>
        </section>
      )}

      {showSection('notifications') && (
        <section className="settings-section" aria-labelledby="notif-settings-heading">
          <h2 id="notif-settings-heading">Notification Settings</h2>
          {[
            { key: 'directMessages', title: 'Direct Message Notifications', desc: 'Highlight new direct conversation alerts.' },
            { key: 'groupMessages', title: 'Group Channel Notifications', desc: 'Show unread badges and group mentions.' },
            { key: 'soundEnabled', title: 'UI Sound Cue Preference', desc: 'Persist alert sound preference locally.' },
            { key: 'toastPreviews', title: 'Action Toast Confirmations', desc: 'Show live status toasts when saving or messaging.' },
          ].map((item) => (
            <div key={item.key} className="settings-preference-row">
              <div>
                <strong>{item.title}</strong>
                <div className="text-muted">{item.desc}</div>
              </div>
              <input
                type="checkbox"
                aria-label={item.title}
                checked={Boolean(settings.notifications[item.key])}
                onChange={(event) =>
                  updateSettingsSection('notifications', { [item.key]: event.target.checked })
                }
              />
            </div>
          ))}
        </section>
      )}

      {showSection('privacy') && (
        <section className="settings-section" aria-labelledby="priv-settings-heading">
          <h2 id="priv-settings-heading">Privacy Settings</h2>

          <div className="settings-preference-row">
            <label htmlFor="last-seen-vis">Last Seen Visibility</label>
            <select
              id="last-seen-vis"
              style={{ width: 'auto', minWidth: '160px' }}
              value={settings.privacy.lastSeenVisibility}
              onChange={(event) =>
                updateSettingsSection('privacy', { lastSeenVisibility: event.target.value })
              }
            >
              <option value="everyone">Everyone</option>
              <option value="contacts">Contacts Only</option>
              <option value="nobody">Nobody</option>
            </select>
          </div>

          <div className="settings-preference-row">
            <label htmlFor="online-vis">Online Status Visibility</label>
            <select
              id="online-vis"
              style={{ width: 'auto', minWidth: '160px' }}
              value={settings.privacy.onlineStatusVisibility}
              onChange={(event) =>
                updateSettingsSection('privacy', { onlineStatusVisibility: event.target.value })
              }
            >
              <option value="everyone">Everyone</option>
              <option value="contacts">Contacts Only</option>
              <option value="nobody">Hidden</option>
            </select>
          </div>

          <div className="settings-preference-row">
            <label htmlFor="profile-vis">Profile Info Visibility</label>
            <select
              id="profile-vis"
              style={{ width: 'auto', minWidth: '160px' }}
              value={settings.privacy.profileVisibility}
              onChange={(event) =>
                updateSettingsSection('privacy', { profileVisibility: event.target.value })
              }
            >
              <option value="everyone">Everyone</option>
              <option value="contacts">Contacts Only</option>
            </select>
          </div>

          <div className="settings-preference-row">
            <div>
              <strong>Read Receipts</strong>
              <div className="text-muted">Mark sent messages with double-check read indicators.</div>
            </div>
            <input
              type="checkbox"
              aria-label="Enable read receipts"
              checked={settings.privacy.readReceipts}
              onChange={(event) =>
                updateSettingsSection('privacy', { readReceipts: event.target.checked })
              }
            />
          </div>
        </section>
      )}

      {showSection('chat') && (
        <section className="settings-section" aria-labelledby="chat-settings-heading">
          <h2 id="chat-settings-heading">Chat Preferences</h2>

          <div className="settings-preference-row">
            <div>
              <strong>Press Enter to Send</strong>
              <div className="text-muted">Use Shift+Enter for a multi-line break inside the composer.</div>
            </div>
            <input
              type="checkbox"
              aria-label="Press Enter to send messages"
              checked={settings.chat.enterToSend}
              onChange={(event) =>
                updateSettingsSection('chat', { enterToSend: event.target.checked })
              }
            />
          </div>

          <div className="settings-preference-row">
            <div>
              <strong>Simulated Online Auto-Reply</strong>
              <div className="text-muted">Automatically simulates a response after messaging an online contact.</div>
            </div>
            <input
              type="checkbox"
              aria-label="Simulated auto-reply"
              checked={settings.chat.simulatedAutoReply}
              onChange={(event) =>
                updateSettingsSection('chat', { simulatedAutoReply: event.target.checked })
              }
            />
          </div>

          <div className="settings-preference-row">
            <div>
              <strong>Simulated Typing Indicator</strong>
              <div className="text-muted">Displays animated typing status before simulated replies arrive.</div>
            </div>
            <input
              type="checkbox"
              aria-label="Show typing indicator"
              checked={settings.chat.showTypingIndicator}
              onChange={(event) =>
                updateSettingsSection('chat', { showTypingIndicator: event.target.checked })
              }
            />
          </div>

          <div className="settings-preference-row">
            <label htmlFor="chat-font-select">Message Font Size</label>
            <select
              id="chat-font-select"
              style={{ width: 'auto', minWidth: '160px' }}
              value={settings.chat.fontSize}
              onChange={(event) =>
                updateSettingsSection('chat', { fontSize: event.target.value })
              }
            >
              <option value="sm">Compact Small</option>
              <option value="medium">Medium (Default)</option>
              <option value="lg">Comfortable Large</option>
            </select>
          </div>
        </section>
      )}

      {showSection('accessibility') && (
        <section className="settings-section" aria-labelledby="a11y-settings-heading">
          <h2 id="a11y-settings-heading">Accessibility Settings</h2>

          <div className="settings-preference-row">
            <div>
              <strong>High-Contrast Cyan Borders</strong>
              <div className="text-muted">Increases panel border and muted text contrast across all screens.</div>
            </div>
            <input
              type="checkbox"
              aria-label="High contrast borders"
              checked={settings.accessibility.highContrastBorders}
              onChange={(event) =>
                updateSettingsSection('accessibility', {
                  highContrastBorders: event.target.checked,
                })
              }
            />
          </div>

          <div className="settings-preference-row">
            <div>
              <strong>Larger Keyboard Focus Ring</strong>
              <div className="text-muted">Thickens `:focus-visible` outlines for keyboard navigation clarity.</div>
            </div>
            <input
              type="checkbox"
              aria-label="Larger keyboard focus ring"
              checked={settings.accessibility.largerFocusRing}
              onChange={(event) =>
                updateSettingsSection('accessibility', { largerFocusRing: event.target.checked })
              }
            />
          </div>
        </section>
      )}

      {showSection('shortcuts') && (
        <section className="settings-section" aria-labelledby="shortcuts-heading">
          <h2 id="shortcuts-heading">Keyboard Shortcuts</h2>
          <dl>
            <dt>
              <Badge tone="cyan">Ctrl + K</Badge>
            </dt>
            <dd>Focus global header search or jump directly to Global Search.</dd>
            <dt>
              <Badge tone="cyan">/</Badge>
            </dt>
            <dd>Open in-conversation message search inside the Chat Workspace.</dd>
            <dt>
              <Badge tone="cyan">Enter</Badge>
            </dt>
            <dd>Send message when &ldquo;Press Enter to Send&rdquo; is enabled.</dd>
            <dt>
              <Badge tone="cyan">Shift + Enter</Badge>
            </dt>
            <dd>Insert a line break inside the message composer.</dd>
            <dt>
              <Badge tone="cyan">Esc</Badge>
            </dt>
            <dd>Close open modals, dropdowns, emoji pickers, or cancel reply mode.</dd>
          </dl>
        </section>
      )}

      {showSection('storage') && (
        <section className="settings-section" aria-labelledby="storage-heading">
          <h2 id="storage-heading">Data &amp; Local Browser Storage</h2>
          <dl style={{ marginBottom: '1rem' }}>
            <dt>Stored Namespaced Keys</dt>
            <dd>{storageStats.itemCount} active `chatconnect_v1_*` entries</dd>
            <dt>Estimated Local Footprint</dt>
            <dd>{storageStats.totalKB} KB ({storageStats.totalBytes} bytes) stored locally in your browser</dd>
          </dl>

          <div className="form-actions">
            <Button variant="primary" onClick={handleDownloadSnapshot}>
              <Download size={15} aria-hidden="true" /> Export JSON Snapshot
            </Button>
            <Button
              variant="secondary"
              onClick={() => setStorageStats(getStorageStats())}
            >
              Refresh Usage
            </Button>
            <Button variant="danger" onClick={() => setConfirmResetAll(true)}>
              <Trash2 size={15} aria-hidden="true" /> Reset Demo Data
            </Button>
            <Button variant="danger" onClick={() => setConfirmDeleteAccount(true)}>
              Sign Out &amp; Clear Demo Account
            </Button>
          </div>
        </section>
      )}

      <ConfirmDialog
        isOpen={confirmResetAll}
        onClose={() => setConfirmResetAll(false)}
        onConfirm={() => {
          storageService.resetAllData();
          addToast({
            title: 'Demo Data Reset',
            message: 'Reloading workspace with fresh seeded mock data…',
            type: 'warning',
          });
          window.setTimeout(() => window.location.reload(), 650);
        }}
        title="Reset All Local Demo Data?"
        message="This clears customized contacts, messages, groups, and settings in LocalStorage and restores the initial seed dataset."
        confirmLabel="Reset Everything"
      />

      <ConfirmDialog
        isOpen={confirmDeleteAccount}
        onClose={() => setConfirmDeleteAccount(false)}
        onConfirm={() => {
          logout();
          storageService.resetAllData();
          navigate('/');
        }}
        title="Delete Demo Session?"
        message="This signs you out and resets local browser storage back to the public homepage."
        confirmLabel="Confirm & Exit"
      />
    </>
  );
}

export default SettingsPage;
