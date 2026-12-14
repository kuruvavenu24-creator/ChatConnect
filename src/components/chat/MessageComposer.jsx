import { useEffect, useRef, useState } from 'react';
import { Paperclip, SendHorizontal, Smile, X } from 'lucide-react';
import { Button, Tooltip } from '../common';
import { useSettings } from '../../context/SettingsContext';
import { storageService } from '../../services/storageService';
import { EmojiPicker } from './EmojiPicker';

export function MessageComposer({
  conversationId,
  replyTo = null,
  onClearReply,
  onSendMessage,
}) {
  const { settings } = useSettings();
  const [content, setContent] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (!conversationId) return;
    const draft = storageService.getSessionDraft(`chat-${conversationId}`, '');
    setContent(draft);
    setAttachment(null);
  }, [conversationId]);

  useEffect(() => {
    if (!conversationId) return;
    storageService.saveSessionDraft(`chat-${conversationId}`, content);
  }, [conversationId, content]);

  useEffect(() => {
    if (replyTo) {
      textareaRef.current?.focus();
    }
  }, [replyTo]);

  const submitMessage = () => {
    if (!content.trim() && !attachment) return;
    onSendMessage?.({
      conversationId,
      content: content.trim(),
      replyTo,
      attachment,
    });
    setContent('');
    setAttachment(null);
    storageService.saveSessionDraft(`chat-${conversationId}`, '');
    onClearReply?.();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitMessage();
  };

  const handleKeyDown = (event) => {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      settings.chat.enterToSend
    ) {
      event.preventDefault();
      submitMessage();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const kb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
    setAttachment({
      name: file.name,
      sizeLabel,
      type: file.type || 'file',
    });
    event.target.value = '';
  };

  return (
    <footer className="message-composer">
      {replyTo && (
        <div className="reply-preview" role="region" aria-label="Replying to message">
          <div style={{ minWidth: 0 }}>
            <strong style={{ color: 'var(--cyan-hi)', fontSize: '0.82rem' }}>
              Replying to {replyTo.senderName}
            </strong>
            <p className="text-muted" style={{ margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {replyTo.content}
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={onClearReply}
            aria-label="Cancel reply"
          >
            <X size={15} aria-hidden="true" />
          </Button>
        </div>
      )}

      {attachment && (
        <div className="attachment-preview-bar" role="status">
          <span className="flex-row" style={{ gap: '0.45rem' }}>
            <Paperclip size={15} aria-hidden="true" />
            <strong>{attachment.name}</strong>
            <small>({attachment.sizeLabel} — simulated local file attachment)</small>
          </span>
          <Button
            variant="ghost"
            onClick={() => setAttachment(null)}
            aria-label="Remove attachment"
          >
            <X size={15} aria-hidden="true" />
          </Button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor={`composer-input-${conversationId}`} className="sr-only">
            Type a message
          </label>
          <textarea
            ref={textareaRef}
            id={`composer-input-${conversationId}`}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              settings.chat.enterToSend
                ? 'Write a message… (Enter to send, Shift+Enter for newline)'
                : 'Write a message…'
            }
            maxLength={2000}
            rows={2}
          />
          <small className="text-muted" style={{ textAlign: 'right' }}>
            {content.length}/2000
          </small>
        </div>

        <div className="composer-actions">
          <input
            ref={fileInputRef}
            type="file"
            className="sr-only"
            aria-label="Choose attachment file"
            onChange={handleFileChange}
          />

          <Tooltip text="Attach file (local preview)">
            <Button
              variant="secondary"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Attach file"
            >
              <Paperclip size={16} aria-hidden="true" />
            </Button>
          </Tooltip>

          <span className="emoji-picker-popover">
            <Tooltip text="Insert emoji">
              <Button
                variant="secondary"
                onClick={() => setEmojiOpen((prev) => !prev)}
                aria-label="Insert emoji"
              >
                <Smile size={16} aria-hidden="true" />
              </Button>
            </Tooltip>
            <EmojiPicker
              isOpen={emojiOpen}
              onClose={() => setEmojiOpen(false)}
              onSelect={(emoji) => {
                setContent((prev) => `${prev}${emoji}`);
                setEmojiOpen(false);
                textareaRef.current?.focus();
              }}
            />
          </span>

          <Button
            type="submit"
            variant="primary"
            disabled={!content.trim() && !attachment}
          >
            <SendHorizontal size={16} aria-hidden="true" />
            <span>Send</span>
          </Button>
        </div>
      </form>
    </footer>
  );
}
