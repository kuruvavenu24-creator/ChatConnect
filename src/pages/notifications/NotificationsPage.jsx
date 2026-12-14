import { useMemo, useState } from 'react';
import { Bell, Check, CheckCheck, ExternalLink, Settings, Trash2, UserCheck, UserX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, EmptyState } from '../../components/common';
import { useNotifications } from '../../context/NotificationsContext';
import { useToast } from '../../context/ToastContext';
import { formatRelativeDateTime } from '../../utils/formatTime';

export function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    markAsRead,
    toggleRead,
    markAllAsRead,
    deleteNotification,
    handleContactRequest,
  } = useNotifications();
  const { addToast } = useToast();

  const [filter, setFilter] = useState('all');

  const counts = useMemo(
    () => ({
      all: notifications.length,
      unread: notifications.filter((n) => !n.read).length,
      message: notifications.filter((n) => n.type === 'message').length,
      group: notifications.filter((n) => n.type === 'group').length,
      'contact-request': notifications.filter((n) => n.type === 'contact-request').length,
    }),
    [notifications]
  );

  const filtered = useMemo(() => {
    return notifications.filter((item) => {
      if (filter === 'unread') return !item.read;
      if (filter !== 'all') return item.type === filter;
      return true;
    });
  }, [filter, notifications]);

  return (
    <>
      <section className="page-intro" aria-labelledby="notifications-heading">
        <div className="flex-between">
          <div>
            <h1 id="notifications-heading">Notifications Center</h1>
            <p className="text-muted">
              Review message alerts, group activity updates, and simulated contact requests.
            </p>
          </div>
          <div className="flex-row">
            {unreadCount > 0 && (
              <Button
                variant="primary"
                onClick={() => {
                  markAllAsRead();
                  addToast({
                    title: 'All Caught Up',
                    message: 'Marked every notification as read.',
                    type: 'success',
                  });
                }}
              >
                <CheckCheck size={15} aria-hidden="true" /> Mark All Read ({unreadCount})
              </Button>
            )}
            <Link to="/settings" className="btn-secondary">
              <Settings size={15} aria-hidden="true" /> Preferences
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Notification list and filters">
        <div className="filter-tabs" role="tablist" aria-label="Filter notifications" style={{ marginBottom: '1rem' }}>
          {[
            { key: 'all', label: `All (${counts.all})` },
            { key: 'unread', label: `Unread (${counts.unread})` },
            { key: 'message', label: `Messages (${counts.message})` },
            { key: 'group', label: `Groups (${counts.group})` },
            { key: 'contact-request', label: `Contact Requests (${counts['contact-request']})` },
          ].map((tab) => (
            <Button
              key={tab.key}
              variant="secondary"
              role="tab"
              aria-selected={filter === tab.key}
              className={`filter-tab ${filter === tab.key ? 'filter-tab-active' : ''}`.trim()}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No Notifications Here"
            description="Notifications matching this filter are clear."
            action={
              filter !== 'all' ? (
                <Button variant="secondary" onClick={() => setFilter('all')}>
                  Show All Notifications
                </Button>
              ) : null
            }
          />
        ) : (
          <ul className="notification-list">
            {filtered.map((item) => (
              <li
                key={item.id}
                className={`notification-item ${!item.read ? 'notification-unread' : ''}`.trim()}
              >
                <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                  <div className="stack-sm">
                    <div className="flex-row">
                      <h2 style={{ margin: 0, fontSize: '1.02rem' }}>{item.title}</h2>
                      {!item.read && <Badge tone="cyan">Unread</Badge>}
                      <Badge tone="neutral">{item.type}</Badge>
                    </div>
                    <p>{item.description}</p>
                    <small className="text-muted">
                      <time dateTime={item.createdAt}>{formatRelativeDateTime(item.createdAt)}</time>
                    </small>
                  </div>

                  <div className="flex-row">
                    <Button
                      variant="ghost"
                      onClick={() => toggleRead(item.id)}
                      aria-label={item.read ? 'Mark notification unread' : 'Mark notification read'}
                      title={item.read ? 'Mark unread' : 'Mark read'}
                    >
                      <Check size={15} aria-hidden="true" />
                      <span>{item.read ? 'Unread' : 'Read'}</span>
                    </Button>

                    <Button
                      variant="ghost"
                      onClick={() => {
                        deleteNotification(item.id);
                        addToast({ title: 'Notification Removed', message: 'Removed from list.', type: 'info' });
                      }}
                      aria-label="Delete notification"
                    >
                      <Trash2 size={15} color="var(--danger-text)" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                <div className="tile-actions">
                  {item.type === 'contact-request' && !item.handled && (
                    <>
                      <Button
                        variant="primary"
                        onClick={() => {
                          handleContactRequest(item.id, 'accept');
                          addToast({
                            title: 'Contact Accepted',
                            message: `${item.senderName} was added to your contacts directory.`,
                            type: 'success',
                          });
                        }}
                      >
                        <UserCheck size={15} aria-hidden="true" /> Accept Invitation
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => {
                          handleContactRequest(item.id, 'decline');
                          addToast({
                            title: 'Invitation Declined',
                            message: `Declined contact invitation from ${item.senderName}.`,
                            type: 'info',
                          });
                        }}
                      >
                        <UserX size={15} aria-hidden="true" /> Decline
                      </Button>
                    </>
                  )}

                  {item.targetPath && (
                    <Link
                      to={item.targetPath}
                      className="btn-secondary"
                      onClick={() => markAsRead(item.id)}
                    >
                      <ExternalLink size={14} aria-hidden="true" /> Open Destination
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default NotificationsPage;
