import { useState } from 'react';
import {
  Check,
  CheckCheck,
  Copy,
  Forward,
  Paperclip,
  Pencil,
  Reply,
  SmilePlus,
  Star,
  Trash2,
} from 'lucide-react';
import { Button } from '../common';
import { formatTimeOnly } from '../../utils/formatTime';
import { EmojiPicker } from './EmojiPicker';

function highlightText(text, query) {
  if (!query || !query.trim()) return text;
  const clean = query.trim();
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'ig');
  const parts = String(text).split(regex);
  return parts.map((part, idx) =>
    part.toLowerCase() === clean.toLowerCase() ? <mark key={idx}>{part}</mark> : part
  );
}

export function MessageBubble({
  message,
  isOwn,
  isHighlighted = false,
  searchQuery = '',
  showSenderName = true,
  onReply,
  onEdit,
  onDelete,
  onCopy,
  onForward,
  onToggleStar,
  onToggleReaction,
  onJumpToMessage,
}) {
  const [editing, setEditing] = useState(false);
  const [draftText, setDraftText] = useState(message.content);
  const [pickerOpen, setPickerOpen] = useState(false);

  if (message.type === 'system') {
    return (
      <li id={message.id}>
        <article className="message-item message-system" data-message-id={message.id}>
          <p>{highlightText(message.content, searchQuery)}</p>
          <small>
            <time dateTime={message.createdAt}>{formatTimeOnly(message.createdAt)}</time>
          </small>
        </article>
      </li>
    );
  }

  const handleSaveEdit = (event) => {
    event.preventDefault();
    if (!draftText.trim()) return;
    onEdit?.(message.id, draftText.trim());
    setEditing(false);
  };

  const bubbleClasses = [
    'message-item',
    isOwn ? 'message-sent' : 'message-received',
    message.deleted ? 'message-deleted' : '',
    message.type === 'forwarded' ? 'message-forwarded' : '',
    message.readStatus === 'unread' ? 'message-unread' : '',
    isHighlighted ? 'message-highlight' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li id={message.id}>
      <article className={bubbleClasses} data-message-id={message.id}>
        {message.type === 'forwarded' && (
          <span className="forwarded-label">
            <Forward size={12} aria-hidden="true" /> Forwarded from {message.forwardedFrom || 'another chat'}
          </span>
        )}

        {showSenderName && (
          <div className="message-header-row">
            <span className="message-sender-label">
              {isOwn ? 'You' : message.senderName}
            </span>
            {message.starred && (
              <Star size={13} fill="#F59E0B" color="#F59E0B" aria-label="Starred message" />
            )}
          </div>
        )}

        {message.replyTo && !message.deleted && (
          <blockquote>
            <a
              href={`#${message.replyTo.id}`}
              onClick={(event) => {
                event.preventDefault();
                onJumpToMessage?.(message.replyTo.id);
              }}
            >
              Replying to {message.replyTo.senderName}
            </a>
            <p>{message.replyTo.content}</p>
          </blockquote>
        )}

        {editing ? (
          <form onSubmit={handleSaveEdit} className="stack-sm">
            <label htmlFor={`edit-${message.id}`} className="sr-only">
              Edit message content
            </label>
            <textarea
              id={`edit-${message.id}`}
              value={draftText}
              onChange={(event) => setDraftText(event.target.value)}
              maxLength={2000}
              rows={2}
              autoFocus
            />
            <div className="flex-row">
              <Button type="submit" variant="primary">
                Save
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setDraftText(message.content);
                  setEditing(false);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <p>{highlightText(message.content, searchQuery)}</p>
        )}

        {message.attachment && !message.deleted && (
          <div className="attachment-preview-bar" style={{ marginTop: '0.45rem', marginBottom: 0 }}>
            <span className="flex-row" style={{ gap: '0.4rem' }}>
              <Paperclip size={14} aria-hidden="true" />
              <strong>{message.attachment.name}</strong>
              {message.attachment.sizeLabel && <small>({message.attachment.sizeLabel})</small>}
            </span>
          </div>
        )}

        {!message.deleted && message.reactions && message.reactions.length > 0 && (
          <div className="message-reactions" aria-label="Message reactions">
            {message.reactions.map((react) => (
              <button
                key={react.emoji}
                type="button"
                className={`reaction-pill ${react.reactedByMe ? 'reaction-pill-active' : ''}`.trim()}
                onClick={() => onToggleReaction?.(message.id, react.emoji)}
                aria-label={`Reaction ${react.emoji}, count ${react.count}`}
              >
                {react.emoji} {react.count}
              </button>
            ))}
          </div>
        )}

        <div className="message-footer-row">
          {message.edited && !message.deleted && (
            <span className="edited-indicator">(edited)</span>
          )}
          <time dateTime={message.createdAt}>{formatTimeOnly(message.createdAt)}</time>
          {isOwn && !message.deleted && (
            <data
              value={message.readStatus || 'delivered'}
              className="read-receipt flex-row"
              style={{ gap: '0.2rem' }}
            >
              {message.readStatus === 'read' ? (
                <CheckCheck size={14} aria-label="Read" />
              ) : (
                <Check size={14} aria-label="Delivered" />
              )}
            </data>
          )}
        </div>

        {!message.deleted && !editing && (
          <div className="message-actions-row" aria-label="Message actions">
            <button
              type="button"
              className="msg-mini-btn"
              onClick={() => onReply?.(message)}
              title="Reply"
              aria-label="Reply to message"
            >
              <Reply size={13} aria-hidden="true" />
            </button>

            <span className="emoji-picker-popover">
              <button
                type="button"
                className="msg-mini-btn"
                onClick={() => setPickerOpen((prev) => !prev)}
                title="React"
                aria-label="React with emoji"
              >
                <SmilePlus size={13} aria-hidden="true" />
              </button>
              <EmojiPicker
                isOpen={pickerOpen}
                onClose={() => setPickerOpen(false)}
                onSelect={(emoji) => {
                  onToggleReaction?.(message.id, emoji);
                  setPickerOpen(false);
                }}
              />
            </span>

            <button
              type="button"
              className="msg-mini-btn"
              onClick={() => onToggleStar?.(message.id)}
              title={message.starred ? 'Unstar' : 'Star'}
              aria-label={message.starred ? 'Remove star' : 'Star message'}
            >
              <Star
                size={13}
                fill={message.starred ? '#F59E0B' : 'none'}
                color={message.starred ? '#F59E0B' : 'currentColor'}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              className="msg-mini-btn"
              onClick={() => onCopy?.(message.content)}
              title="Copy"
              aria-label="Copy message text"
            >
              <Copy size={13} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="msg-mini-btn"
              onClick={() => onForward?.(message)}
              title="Forward"
              aria-label="Forward message"
            >
              <Forward size={13} aria-hidden="true" />
            </button>

            {isOwn && (
              <>
                <button
                  type="button"
                  className="msg-mini-btn"
                  onClick={() => {
                    setDraftText(message.content);
                    setEditing(true);
                  }}
                  title="Edit"
                  aria-label="Edit message"
                >
                  <Pencil size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="msg-mini-btn"
                  onClick={() => onDelete?.(message.id)}
                  title="Delete"
                  aria-label="Delete message"
                >
                  <Trash2 size={13} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        )}
      </article>
    </li>
  );
}
