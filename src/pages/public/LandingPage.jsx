import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCheck,
  Lock,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import defaultAvatar from '../../assets/default-avatar.svg';
import defaultGroup from '../../assets/default-group.svg';
import { Avatar, Badge, Button, StatusBadge } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const PREVIEW_THREADS = [
  {
    id: 'direct',
    name: 'Sarah Chen',
    role: 'Lead Frontend Architect',
    status: 'online',
    avatar: defaultAvatar,
    messages: [
      { sender: 'Sarah Chen', text: 'Reviewed the Midnight Frost glass contrast — slate and cyan look razor sharp.', time: '10:14 AM', incoming: true },
      { sender: 'Alex Morgan', text: 'Awesome! Ready to demo the workspace responsiveness on mobile and desktop.', time: '10:16 AM', incoming: false },
    ],
  },
  {
    id: 'group',
    name: 'Frontend Architecture Guild',
    role: '6 participants · 4 online',
    status: 'online',
    avatar: defaultGroup,
    isGroup: true,
    messages: [
      { sender: 'Marcus Johnson', text: 'Shared the React Context persistence notes in Starred Messages.', time: '09:42 AM', incoming: true },
      { sender: 'Alex Morgan', text: 'Pinned them! Search and message reactions are also interactive now.', time: '09:45 AM', incoming: false },
    ],
  },
];

export function LandingPage() {
  const { isAuthenticated, loginAsDemo } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [previewTab, setPreviewTab] = useState('direct');

  const activeThread = PREVIEW_THREADS.find((t) => t.id === previewTab) || PREVIEW_THREADS[0];

  const handleLaunchDemo = () => {
    const user = loginAsDemo('user-101', true);
    addToast({
      title: 'Demo Session Active',
      message: `Signed in locally as ${user.fullName}.`,
      type: 'success',
    });
    navigate('/dashboard');
  };

  return (
    <>
      <section className="hero-section" id="hero">
        <Badge tone="cyan">
          <Sparkles size={13} aria-hidden="true" /> Midnight Frost Design System
        </Badge>
        <h1>Modern Team Messaging, Engineered for Speed &amp; Clarity</h1>
        <p className="hero-subtitle">
          A refined real-time chat workspace with direct conversations, collaborative group channels, global search, and local browser persistence.
        </p>
        <p className="product-description">
          ChatConnect demonstrates a complete React frontend architecture with dark navy glassmorphism, keyboard navigation, message reactions, and responsive multi-panel workflows.
        </p>

        <nav className="hero-actions" aria-label="Primary actions">
          <ul>
            {isAuthenticated ? (
              <li>
                <Link to="/dashboard" className="cta-primary">
                  Open Dashboard
                </Link>
              </li>
            ) : (
              <>
                <li>
                  <Button variant="primary" onClick={handleLaunchDemo}>
                    Try Instant Demo
                  </Button>
                </li>
                <li>
                  <Link to="/login" className="cta-secondary">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="cta-secondary">
                    Create Account
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </section>

      <section id="preview" aria-labelledby="preview-heading">
        <div className="flex-between">
          <div>
            <h2 id="preview-heading">Interactive Workspace Preview</h2>
            <p className="text-muted">
              Switch between direct messaging and group threads inside the Midnight Frost interface.
            </p>
          </div>
          <div className="filter-tabs" role="tablist" aria-label="Workspace preview channels">
            <Button
              variant="secondary"
              className={`filter-tab ${previewTab === 'direct' ? 'filter-tab-active' : ''}`}
              onClick={() => setPreviewTab('direct')}
            >
              Direct Chat
            </Button>
            <Button
              variant="secondary"
              className={`filter-tab ${previewTab === 'group' ? 'filter-tab-active' : ''}`}
              onClick={() => setPreviewTab('group')}
            >
              Group Channel
            </Button>
          </div>
        </div>

        <div className="hero-preview-shell">
          <div className="hero-preview-list" aria-label="Sample threads">
            {PREVIEW_THREADS.map((thread) => (
              <button
                key={thread.id}
                type="button"
                className={`conversation-item-button ${previewTab === thread.id ? 'conversation-active' : ''}`}
                onClick={() => setPreviewTab(thread.id)}
              >
                <div className="flex-row">
                  <Avatar
                    src={thread.avatar}
                    alt={thread.name}
                    variant={thread.isGroup ? 'group' : 'user'}
                    size="sm"
                    status={thread.status}
                  />
                  <div>
                    <strong>{thread.name}</strong>
                    <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                      {thread.role}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="hero-preview-thread">
            <div className="flex-between">
              <div className="flex-row">
                <strong>{activeThread.name}</strong>
                <StatusBadge status={activeThread.status} />
              </div>
              <small className="text-muted">Frontend Demo Preview</small>
            </div>
            {activeThread.messages.map((msg, idx) => (
              <article
                key={idx}
                className={`message-item ${msg.incoming ? 'message-received' : 'message-sent'}`}
              >
                <div className="message-header-row">
                  <span className="message-sender-label">{msg.sender}</span>
                  <small>{msg.time}</small>
                </div>
                <p>{msg.text}</p>
                {!msg.incoming && (
                  <div className="message-footer-row">
                    <CheckCheck size={14} aria-hidden="true" /> Read
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" aria-labelledby="capabilities-heading">
        <h2 id="capabilities-heading">Key Platform Capabilities</h2>
        <ul className="capabilities-list">
          <li>
            <article className="capability-card">
              <h3>
                <Zap size={18} aria-hidden="true" /> Instant Message Workflows
              </h3>
              <p>
                Send, reply, edit, delete, copy, forward, react with emojis, and star important messages with immediate UI updates.
              </p>
            </article>
          </li>
          <li>
            <article className="capability-card">
              <h3>
                <Users size={18} aria-hidden="true" /> Group Channels &amp; Contacts
              </h3>
              <p>
                Create project groups, curate participant rosters, inspect online members, and manage your alphabetical contact directory.
              </p>
            </article>
          </li>
          <li>
            <article className="capability-card">
              <h3>
                <Search size={18} aria-hidden="true" /> Unified Global Search
              </h3>
              <p>
                Search across contacts, conversations, group channels, and individual message excerpts with highlighted keyword matches.
              </p>
            </article>
          </li>
          <li>
            <article className="capability-card">
              <h3>
                <MessageSquare size={18} aria-hidden="true" /> Archive, Notifications &amp; Preferences
              </h3>
              <p>
                Keep conversations organized with archives, unread badges, notifications, appearance presets, and JSON state backup.
              </p>
            </article>
          </li>
        </ul>
      </section>

      <section className="feature-highlight" aria-labelledby="rt-messaging-heading">
        <h2 id="rt-messaging-heading">Structured Conversation Experience</h2>
        <ul>
          <li>Date dividers, unread message separators, and delivery/read status tracking.</li>
          <li>Simulated partner typing indicators and realistic reply simulation.</li>
          <li>Keyboard shortcuts (`Enter`, `Shift+Enter`, `Ctrl+K`, `Esc`) built directly into workflows.</li>
        </ul>
      </section>

      <section className="feature-highlight" aria-labelledby="group-comm-heading">
        <h2 id="group-comm-heading">Team Collaboration Controls</h2>
        <ul>
          <li>Group creation with custom description and initial member selection.</li>
          <li>Dedicated group chat workspace with live member roster sidebar.</li>
          <li>Easy contact-to-chat transition and participant management dialogs.</li>
        </ul>
      </section>

      <section className="feature-highlight" id="security" aria-labelledby="security-heading">
        <h2 id="security-heading">
          <ShieldCheck size={18} aria-hidden="true" /> Transparent Demo Boundary
        </h2>
        <ul>
          <li>All data in this phase is simulated client-side using React state and browser storage.</li>
          <li>No backend server, database, or cross-device sync is claimed in this frontend release.</li>
          <li>Architecture includes dedicated service layers prepared for future Socket.io and Express integration.</li>
        </ul>
      </section>

      <section aria-labelledby="directory-heading">
        <h2 id="directory-heading">Platform Architecture Summary</h2>
        <dl className="feature-directory">
          <dt>Design System</dt>
          <dd>Midnight Frost dark navy surface (`#0F172A`), cyan accents (`#06B6D4`), translucent panels, and reduced-motion support.</dd>
          <dt>State Management</dt>
          <dd>Separated React Context providers for Auth, Contacts, Chat &amp; Groups, Notifications, Settings, and Toast alerts.</dd>
          <dt>Browser Storage</dt>
          <dd>Resilient `localStorage` and `sessionStorage` helpers with safe schema fallback and one-click demo data reset.</dd>
          <dt>Accessibility</dt>
          <dd>Semantic landmarks, explicit form labels, ARIA dialog focus management, and high-contrast &amp; large-focus toggles.</dd>
        </dl>
      </section>

      <section className="auth-cta-section" aria-labelledby="cta-heading">
        <h2 id="cta-heading">Explore the ChatConnect Workspace</h2>
        <p className="cta-preview">
          <Lock size={15} aria-hidden="true" /> Launch with pre-seeded demo conversations or create a local profile in seconds.
        </p>
        <nav aria-label="Get started actions">
          <ul>
            <li>
              <Button variant="primary" onClick={handleLaunchDemo}>
                Launch Demo Workspace
              </Button>
            </li>
            <li>
              <Link to="/register" className="cta-secondary">
                Create Local Account
              </Link>
            </li>
            <li>
              <Link to="/login" className="cta-secondary">
                Sign In with Demo Credentials
              </Link>
            </li>
          </ul>
        </nav>
      </section>
    </>
  );
}

export default LandingPage;
