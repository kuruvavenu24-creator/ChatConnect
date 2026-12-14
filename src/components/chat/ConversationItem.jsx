import { Avatar, StatusBadge } from '../common';
import { formatRelativeDateTime } from '../../utils/formatTime';

export function ConversationItem({
  conversation,
  lastMessage,
  isActive = false,
  partnerStatus = 'offline',
  onSelect,
}) {
  const unread = conversation.unreadCount || 0;
  const isGroup = conversation.type === 'group';

  return (
    <li
      className="conversation-item"
      data-conversation-id={conversation.id}
      data-unread-count={unread}
      style={{ padding: 0, border: 0, background: 'transparent' }}
    >
      <button
        type="button"
        className={`conversation-item-button ${isActive ? 'conversation-active' : ''}`.trim()}
        onClick={() => onSelect?.(conversation)}
        aria-current={isActive ? 'true' : undefined}
      >
        <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
          <div className="flex-row" style={{ flexWrap: 'nowrap', minWidth: 0 }}>
            <Avatar
              src={conversation.avatar}
              alt={conversation.name}
              variant={isGroup ? 'group' : 'user'}
              size="sm"
              status={!isGroup ? partnerStatus : undefined}
            />
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {conversation.name}
              </strong>
              <span className="conversation-status">
                {isGroup ? (
                  `${conversation.participantIds?.length || 0} members`
                ) : (
                  <StatusBadge status={partnerStatus} />
                )}
              </span>
            </div>
          </div>

          <div style={{ textAlign: 'right', flex: 'none' }}>
            {lastMessage && (
              <small style={{ display: 'block', marginBottom: '0.2rem' }}>
                {formatRelativeDateTime(lastMessage.createdAt)}
              </small>
            )}
            {unread > 0 && <span className="unread-badge">{unread}</span>}
          </div>
        </div>

        <p className="conversation-preview" style={{ marginTop: '0.45rem', marginBottom: 0 }}>
          {lastMessage
            ? lastMessage.deleted
              ? 'This message was deleted.'
              : `${lastMessage.type === 'system' ? '' : `${lastMessage.senderName}: `}${lastMessage.content}`
            : 'No messages yet — say hello!'}
        </p>
      </button>
    </li>
  );
}
