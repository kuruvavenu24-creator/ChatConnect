import { Archive, MoreVertical, Phone, Search, Star, Trash2, User, Users, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Button, Dropdown, SearchBar, StatusBadge, Tooltip } from '../common';
import { formatRelativeDateTime } from '../../utils/formatTime';

export function ChatHeader({
  conversation,
  partner,
  showSearch,
  inChatQuery,
  onToggleSearch,
  onChangeSearch,
  onOpenCall,
  onArchiveConversation,
  onRequestDeleteConversation,
}) {
  const navigate = useNavigate();

  if (!conversation) return null;

  const isGroup = conversation.type === 'group';
  const partnerStatus = isGroup ? 'online' : partner?.status || 'offline';

  const menuItems = [
    ...(isGroup
      ? [
          {
            id: 'open-group-view',
            label: 'Open Group Workspace',
            icon: Users,
            onClick: () => navigate(`/group-chat/${conversation.id}`),
          },
        ]
      : partner
        ? [
            {
              id: 'view-contacts',
              label: 'View in Contacts',
              icon: User,
              onClick: () => navigate(`/contacts?highlight=${partner.id}`),
            },
          ]
        : []),
    {
      id: 'view-starred',
      label: 'Starred Messages',
      icon: Star,
      onClick: () => navigate('/starred'),
    },
    {
      id: 'archive-thread',
      label: conversation.archived ? 'Restore from Archive' : 'Archive Conversation',
      icon: Archive,
      onClick: onArchiveConversation,
    },
    { divider: true },
    {
      id: 'delete-thread',
      label: 'Delete Local Conversation',
      icon: Trash2,
      danger: true,
      onClick: onRequestDeleteConversation,
    },
  ];

  return (
    <header className="chat-header">
      <div className="chat-partner-identity">
        <Avatar
          src={conversation.avatar}
          alt={conversation.name}
          variant={isGroup ? 'group' : 'user'}
          size="md"
          status={!isGroup ? partnerStatus : undefined}
        />
      </div>

      <h2>{conversation.name}</h2>

      <p className="chat-partner-username">
        {isGroup
          ? `${conversation.participantIds?.length || 0} participants`
          : `@${partner?.username || 'member'}`}
      </p>

      <div className="chat-partner-status">
        {isGroup ? (
          <span>Group channel &middot; Locally synced</span>
        ) : (
          <>
            <StatusBadge status={partnerStatus} />
            {partner?.lastSeen && partnerStatus !== 'online' && (
              <span>&middot; Last seen {formatRelativeDateTime(partner.lastSeen)}</span>
            )}
          </>
        )}
      </div>

      <div className="chat-header-controls">
        <Tooltip text="Voice Call Preview">
          <Button
            variant="secondary"
            className="btn-call"
            onClick={() => onOpenCall?.('voice')}
            aria-label="Start voice call preview"
          >
            <Phone size={15} aria-hidden="true" />
          </Button>
        </Tooltip>

        <Tooltip text="Video Call Preview">
          <Button
            variant="secondary"
            className="btn-call"
            onClick={() => onOpenCall?.('video')}
            aria-label="Start video call preview"
          >
            <Video size={15} aria-hidden="true" />
          </Button>
        </Tooltip>

        <Tooltip text="Search in conversation (/)">
          <Button
            variant="secondary"
            onClick={onToggleSearch}
            aria-expanded={showSearch}
            aria-label="Toggle in-conversation search"
          >
            <Search size={15} aria-hidden="true" />
          </Button>
        </Tooltip>
      </div>

      {showSearch && (
        <div className="in-chat-search-bar">
          <SearchBar
            id="in-conversation-search"
            value={inChatQuery}
            onChange={onChangeSearch}
            placeholder="Filter messages in this thread…"
            label="Search within active conversation"
            autoFocus
          />
        </div>
      )}

      <div className="chat-header-more">
        <Dropdown
          label="More conversation options"
          trigger={
            <>
              <MoreVertical size={15} aria-hidden="true" />
              <span className="hide-on-compact">Options</span>
            </>
          }
          items={menuItems}
        />
      </div>
    </header>
  );
}
