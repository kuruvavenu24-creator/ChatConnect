import { useMemo, useState } from 'react';
import { ExternalLink, Star, StarOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, EmptyState, SearchBar } from '../../components/common';
import { useChat } from '../../context/ChatContext';
import { useToast } from '../../context/ToastContext';
import { formatFullTimestamp } from '../../utils/formatTime';

export function StarredMessagesPage() {
  const { starredMessages, conversations, toggleStarMessage } = useChat();
  const { addToast } = useToast();
  const [query, setQuery] = useState('');

  const convMap = useMemo(
    () => new Map(conversations.map((c) => [c.id, c])),
    [conversations]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...starredMessages]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .filter((msg) => {
        if (!q) return true;
        const convName = convMap.get(msg.conversationId)?.name || '';
        return (
          msg.content.toLowerCase().includes(q) ||
          msg.senderName.toLowerCase().includes(q) ||
          convName.toLowerCase().includes(q)
        );
      });
  }, [convMap, query, starredMessages]);

  return (
    <>
      <section className="page-intro" aria-labelledby="starred-heading">
        <div className="flex-between">
          <div>
            <h1 id="starred-heading">Starred Messages</h1>
            <p className="text-muted">
              Quick reference to key notes, decisions, and links bookmarked across your conversations.
            </p>
          </div>
          <Link to="/chat" className="btn-secondary">
            Back to Messages
          </Link>
        </div>
      </section>

      <section aria-label="Starred messages list">
        <div style={{ marginBottom: '1rem', maxWidth: '420px' }}>
          <SearchBar
            id="starred-search-input"
            value={query}
            onChange={setQuery}
            placeholder="Search starred messages, senders, or channels…"
            label="Search starred messages"
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No Starred Messages"
            description="Click the Star icon on any message inside Chat or Group Chat to save it here."
          />
        ) : (
          <ul className="starred-messages-list">
            {filtered.map((msg) => {
              const conv = convMap.get(msg.conversationId);
              const targetPath =
                conv?.type === 'group'
                  ? `/group-chat/${msg.conversationId}?highlight=${msg.id}`
                  : `/chat/${msg.conversationId}?highlight=${msg.id}`;

              return (
                <li key={msg.id} className="starred-message-item">
                  <div className="flex-between">
                    <div className="flex-row">
                      <strong>{msg.senderName}</strong>
                      <Badge tone="cyan">{conv?.name || 'Conversation'}</Badge>
                    </div>
                    <small className="text-muted">
                      <time dateTime={msg.createdAt}>{formatFullTimestamp(msg.createdAt)}</time>
                    </small>
                  </div>

                  <p style={{ marginTop: '0.55rem' }}>{msg.content}</p>

                  <div className="tile-actions">
                    <Link to={targetPath} className="btn-primary">
                      <ExternalLink size={14} aria-hidden="true" /> Open Original Conversation
                    </Link>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        toggleStarMessage(msg.id);
                        addToast({
                          title: 'Star Removed',
                          message: 'Removed bookmark from message.',
                          type: 'info',
                        });
                      }}
                    >
                      <StarOff size={14} aria-hidden="true" /> Remove Star
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}

export default StarredMessagesPage;
