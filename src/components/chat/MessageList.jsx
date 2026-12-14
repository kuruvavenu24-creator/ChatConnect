import { Fragment, useEffect, useRef } from 'react';
import { MessageSquare } from 'lucide-react';
import { EmptyState } from '../common';
import { formatDateSeparator, getDateKey } from '../../utils/formatTime';
import { MessageBubble } from './MessageBubble';

export function MessageList({
  messages = [],
  currentUserId,
  typingPartnerName = '',
  highlightMessageId = '',
  searchQuery = '',
  onReply,
  onEdit,
  onDelete,
  onCopy,
  onForward,
  onToggleStar,
  onToggleReaction,
  onJumpToMessage,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (highlightMessageId) {
      const target = document.getElementById(highlightMessageId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages.length, typingPartnerName, highlightMessageId]);

  const filteredMessages = searchQuery.trim()
    ? messages.filter((msg) =>
        msg.content.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        msg.senderName.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : messages;

  let firstUnreadRendered = false;

  return (
    <div ref={containerRef} className="message-history" aria-label="Conversation messages">
      {filteredMessages.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title={searchQuery.trim() ? 'No matching messages' : 'No messages yet'}
          description={
            searchQuery.trim()
              ? 'No messages inside this thread matched your search.'
              : 'Send the first message below to start the conversation.'
          }
        />
      ) : (
        <ol className="messages-list">
          {filteredMessages.map((msg, index) => {
            const currentDayKey = getDateKey(msg.createdAt);
            const prevDayKey = index > 0 ? getDateKey(filteredMessages[index - 1].createdAt) : null;
            const showDateDivider = currentDayKey !== prevDayKey;

            const showUnreadDivider =
              !firstUnreadRendered &&
              msg.readStatus === 'unread' &&
              msg.senderId !== currentUserId;
            if (showUnreadDivider) {
              firstUnreadRendered = true;
            }

            return (
              <Fragment key={msg.id}>
                {showDateDivider && (
                  <li className="date-separator" aria-label={`Messages from ${formatDateSeparator(msg.createdAt)}`}>
                    <span>{formatDateSeparator(msg.createdAt)}</span>
                  </li>
                )}

                {showUnreadDivider && (
                  <li className="unread-separator" aria-label="Unread messages separator">
                    <span>Unread Messages</span>
                  </li>
                )}

                <MessageBubble
                  message={msg}
                  isOwn={msg.senderId === currentUserId || msg.senderId === 'user-101'}
                  isHighlighted={msg.id === highlightMessageId}
                  searchQuery={searchQuery}
                  onReply={onReply}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onCopy={onCopy}
                  onForward={onForward}
                  onToggleStar={onToggleStar}
                  onToggleReaction={onToggleReaction}
                  onJumpToMessage={onJumpToMessage}
                />
              </Fragment>
            );
          })}
        </ol>
      )}

      {typingPartnerName && (
        <div className="typing-indicator" role="status" aria-live="polite">
          <span>{typingPartnerName} is typing…</span>
        </div>
      )}

    </div>
  );
}
