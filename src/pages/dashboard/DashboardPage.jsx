import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  MessageSquarePlus,
  Search,
  Settings,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import { Avatar, Badge, Button, StatusBadge } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { useContacts } from '../../context/ContactsContext';
import { useNotifications } from '../../context/NotificationsContext';
import { useToast } from '../../context/ToastContext';
import { formatRelativeDateTime } from '../../utils/formatTime';

export function DashboardPage() {
  const { user, updateProfile } = useAuth();
  const {
    activeConversations,
    archivedConversations,
    starredMessages,
    totalUnreadMessages,
    getLastMessageForConversation,
    startDirectConversation,
  } = useChat();
  const { contacts } = useContacts();
  const { notifications, unreadCount, markAllAsRead } = useNotifications();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const onlineContacts = contacts.filter((c) => c.status === 'online');
  const groupCount = activeConversations.filter((c) => c.type === 'group').length;
  const recentConversations = [...activeConversations]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 4);
  const recentNotifications = notifications.slice(0, 4);

  const handleOpenContactChat = (contact) => {
    const conv = startDirectConversation(contact);
    if (conv) {
      navigate(`/chat/${conv.id}`);
    }
  };

  return (
    <>
      <section className="page-intro" aria-labelledby="dashboard-welcome-heading">
        <div className="flex-between">
          <div>
            <h1 id="dashboard-welcome-heading">
              Welcome back, {user?.fullName || 'Alex Morgan'}
            </h1>
            <p className="text-muted">
              Manage your active direct messages, collaborative groups, contacts, and browser-persisted preferences.
            </p>
          </div>
          <Link to="/chat" className="cta-primary">
            <MessageSquarePlus size={16} aria-hidden="true" /> Open Messages
          </Link>
        </div>
      </section>

      <section className="profile-summary-card" aria-labelledby="dashboard-profile-heading">
        <h2 id="dashboard-profile-heading">Your Workspace Profile</h2>
        <figure>
          <Avatar
            src={user?.avatar}
            alt={user?.fullName || 'Profile avatar'}
            size="lg"
            status={user?.status || 'online'}
          />
          <figcaption style={{ marginTop: '0.6rem' }}>
            <StatusBadge status={user?.status || 'online'} />
          </figcaption>
        </figure>

        <div className="stack-sm">
          <dl>
            <dt>Full Name</dt>
            <dd>{user?.fullName}</dd>
            <dt>Username</dt>
            <dd>@{user?.username}</dd>
            <dt>Role</dt>
            <dd>{user?.role || 'Workspace Member'}</dd>
            <dt>Bio</dt>
            <dd>{user?.about || 'Available for team collaboration.'}</dd>
          </dl>

          <div className="flex-row" style={{ marginTop: '0.5rem' }}>
            <label htmlFor="dashboard-status-select" style={{ margin: 0 }}>
              Availability:
            </label>
            <select
              id="dashboard-status-select"
              value={user?.status || 'online'}
              onChange={(event) => {
                updateProfile({ status: event.target.value });
                addToast({
                  title: 'Status Updated',
                  message: `Availability changed to ${event.target.value}.`,
                  type: 'info',
                });
              }}
              style={{ width: 'auto', minWidth: '140px' }}
            >
              <option value="online">Online</option>
              <option value="away">Away</option>
              <option value="busy">Busy</option>
              <option value="offline">Offline</option>
            </select>
            <Link to="/profile" className="btn-secondary">
              Edit Profile
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="dashboard-metrics-heading">
        <h2 id="dashboard-metrics-heading">Workspace Overview</h2>
        <dl className="metrics-list">
          <dt>
            <data value={activeConversations.length}>{activeConversations.length}</data>
            Active Conversations
          </dt>
          <dd>{archivedConversations.length} archived in storage</dd>

          <dt>
            <data value={totalUnreadMessages}>{totalUnreadMessages}</data>
            Unread Messages
          </dt>
          <dd>{starredMessages.length} starred messages saved</dd>

          <dt>
            <data value={contacts.length}>{contacts.length}</data>
            Total Contacts
          </dt>
          <dd>{onlineContacts.length} currently online</dd>

          <dt>
            <data value={groupCount}>{groupCount}</data>
            Active Group Channels
          </dt>
          <dd>{unreadCount} unread notifications</dd>
        </dl>
      </section>

      <section aria-labelledby="dashboard-quick-actions-heading">
        <h2 id="dashboard-quick-actions-heading">Quick Actions</h2>
        <div className="quick-actions-grid">
          <Link to="/chat?new=1" className="btn-secondary">
            <MessageSquarePlus size={16} aria-hidden="true" /> Start New Chat
          </Link>
          <Link to="/groups?create=1" className="btn-secondary">
            <Users size={16} aria-hidden="true" /> Create Group Channel
          </Link>
          <Link to="/contacts?add=1" className="btn-secondary">
            <UserPlus size={16} aria-hidden="true" /> Add New Contact
          </Link>
          <Link to="/search" className="btn-secondary">
            <Search size={16} aria-hidden="true" /> Global Search
          </Link>
          <Link to="/settings" className="btn-secondary">
            <Settings size={16} aria-hidden="true" /> Customize Theme
          </Link>
        </div>
      </section>

      <section aria-labelledby="recent-conv-heading">
        <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
          <h2 id="recent-conv-heading" style={{ margin: 0 }}>
            Recent Conversations
          </h2>
          <Link to="/chat">View all conversations</Link>
        </div>

        <ul className="conversation-list">
          {recentConversations.map((conv) => {
            const lastMsg = getLastMessageForConversation(conv.id);
            const targetPath =
              conv.type === 'group' ? `/group-chat/${conv.id}` : `/chat/${conv.id}`;

            return (
              <li
                key={conv.id}
                className="conversation-item"
                data-unread-count={conv.unreadCount || 0}
              >
                <div className="flex-between">
                  <Link to={targetPath} className="flex-row" style={{ color: '#F1F5F9' }}>
                    <Avatar
                      src={conv.avatar}
                      alt={conv.name}
                      variant={conv.type === 'group' ? 'group' : 'user'}
                      size="sm"
                    />
                    <div>
                      <strong>{conv.name}</strong>
                      <div className="conversation-meta">
                        <span>
                          {conv.type === 'group'
                            ? `${conv.participantIds?.length || 0} members`
                            : 'Direct message'}
                        </span>
                        {lastMsg && <span>&middot; {formatRelativeDateTime(lastMsg.createdAt)}</span>}
                      </div>
                    </div>
                  </Link>

                  <div className="flex-row">
                    {conv.unreadCount > 0 && (
                      <span className="unread-badge">{conv.unreadCount} unread</span>
                    )}
                    <Link to={targetPath} className="btn-secondary">
                      Open
                    </Link>
                  </div>
                </div>

                {lastMsg && (
                  <p className="conversation-preview" style={{ marginTop: '0.45rem' }}>
                    <strong>{lastMsg.senderName}:</strong>{' '}
                    {lastMsg.deleted ? 'Message deleted' : lastMsg.content}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="online-contacts-heading">
        <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
          <h2 id="online-contacts-heading" style={{ margin: 0 }}>
            Online Contacts ({onlineContacts.length})
          </h2>
          <Link to="/contacts">Manage contacts</Link>
        </div>

        <ul className="contact-suggestions-list">
          {onlineContacts.slice(0, 4).map((contact) => (
            <li key={contact.id} className="contact-card" data-status={contact.status}>
              <Avatar src={contact.avatar} alt={contact.fullName} size="md" status={contact.status} />
              <div>
                <h3 style={{ margin: 0 }}>{contact.fullName}</h3>
                <small>@{contact.username}</small>
                <div style={{ marginTop: '0.25rem' }}>
                  <StatusBadge status={contact.status} />
                </div>
              </div>
              <div className="tile-actions" style={{ gridColumn: '1 / -1' }}>
                <Button variant="secondary" onClick={() => handleOpenContactChat(contact)}>
                  Message
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recent-activity-heading">
        <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
          <h2 id="recent-activity-heading" style={{ margin: 0 }}>
            Recent Activity &amp; Notifications
          </h2>
          <div className="flex-row">
            {unreadCount > 0 && (
              <Button
                variant="secondary"
                onClick={() => {
                  markAllAsRead();
                  addToast({
                    title: 'All Caught Up',
                    message: 'Marked all notifications as read.',
                    type: 'success',
                  });
                }}
              >
                <CheckCheck size={15} aria-hidden="true" /> Mark All Read ({unreadCount})
              </Button>
            )}
            <Link to="/notifications" className="btn-secondary">
              <Bell size={15} aria-hidden="true" /> Notification Center
            </Link>
          </div>
        </div>

        <ul className="activity-feed">
          {recentNotifications.map((item) => (
            <li key={item.id}>
              <p className="flex-row">
                <strong>{item.title}</strong>
                {!item.read && <Badge tone="cyan">Unread</Badge>}
              </p>
              <p className="text-muted">{item.description || item.body}</p>
              <time dateTime={item.createdAt}>{formatRelativeDateTime(item.createdAt)}</time>
            </li>
          ))}
        </ul>

        <p className="text-muted flex-row" style={{ marginTop: '1rem', fontSize: '0.84rem' }}>
          <Sparkles size={14} aria-hidden="true" />
          All dashboard counters reflect live client-side state persisted in LocalStorage.
        </p>
      </section>
    </>
  );
}

export default DashboardPage;
