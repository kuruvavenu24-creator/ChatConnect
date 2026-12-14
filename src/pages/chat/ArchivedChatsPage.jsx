import { useMemo, useState } from 'react';
import { Archive, ArchiveRestore, MessageSquare, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Avatar, Badge, Button, ConfirmDialog, EmptyState, SearchBar } from '../../components/common';
import { useChat } from '../../context/ChatContext';
import { useToast } from '../../context/ToastContext';
import { formatFullTimestamp } from '../../utils/formatTime';

export function ArchivedChatsPage() {
  const {
    archivedConversations,
    getLastMessageForConversation,
    toggleArchiveConversation,
    deleteConversationPermanently,
  } = useChat();
  const { addToast } = useToast();

  const [query, setQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return archivedConversations.filter((c) => {
      if (!q) return true;
      const last = getLastMessageForConversation(c.id);
      return (
        c.name.toLowerCase().includes(q) ||
        (last?.content || '').toLowerCase().includes(q)
      );
    });
  }, [archivedConversations, getLastMessageForConversation, query]);

  return (
    <>
      <section className="page-intro" aria-labelledby="archived-heading">
        <div className="flex-between">
          <div>
            <h1 id="archived-heading">Archived Conversations</h1>
            <p className="text-muted">
              Restore archived discussions to your active inbox or remove them permanently from local storage.
            </p>
          </div>
          <Link to="/chat" className="btn-secondary">
            <MessageSquare size={15} aria-hidden="true" /> Back to Active Chats
          </Link>
        </div>
      </section>

      <section aria-label="Archived conversations list">
        <div style={{ marginBottom: '1rem', maxWidth: '420px' }}>
          <SearchBar
            id="archived-search-input"
            value={query}
            onChange={setQuery}
            placeholder="Search archived conversations…"
            label="Search archived conversations"
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Archive}
            title="No Archived Conversations"
            description="Conversations you archive from the chat options menu appear here."
          />
        ) : (
          <ul className="archived-conversation-list">
            {filtered.map((conv) => {
              const lastMsg = getLastMessageForConversation(conv.id);
              const targetPath =
                conv.type === 'group' ? `/group-chat/${conv.id}` : `/chat/${conv.id}`;

              return (
                <li key={conv.id} className="archived-conversation-item">
                  <div className="flex-between">
                    <div className="flex-row">
                      <Avatar
                        src={conv.avatar}
                        alt={conv.name}
                        variant={conv.type === 'group' ? 'group' : 'user'}
                        size="md"
                      />
                      <div>
                        <div className="flex-row">
                          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>{conv.name}</h2>
                          <Badge tone="neutral">
                            {conv.type === 'group' ? 'Group' : 'Direct'}
                          </Badge>
                        </div>
                        <small className="text-muted">
                          Archived / updated:{' '}
                          {formatFullTimestamp(conv.archivedAt || conv.updatedAt)}
                        </small>
                      </div>
                    </div>
                  </div>

                  {lastMsg && (
                    <p className="last-message-preview" style={{ marginTop: '0.6rem' }}>
                      <strong>{lastMsg.senderName}:</strong> {lastMsg.content}
                    </p>
                  )}

                  <div className="archived-actions">
                    <Button
                      variant="primary"
                      onClick={() => {
                        toggleArchiveConversation(conv.id);
                        addToast({
                          title: 'Conversation Restored',
                          message: `${conv.name} restored to your active inbox.`,
                          type: 'success',
                        });
                      }}
                    >
                      <ArchiveRestore size={15} aria-hidden="true" /> Restore to Inbox
                    </Button>

                    <Link to={targetPath} className="btn-secondary">
                      Open Thread
                    </Link>

                    <Button
                      variant="danger"
                      onClick={() => setDeleteTarget(conv)}
                    >
                      <Trash2 size={15} aria-hidden="true" /> Remove Permanently
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteConversationPermanently(deleteTarget.id);
            addToast({
              title: 'Removed Permanently',
              message: `${deleteTarget.name} and its messages were cleared from local browser storage.`,
              type: 'warning',
            });
          }
        }}
        title="Delete Archived Conversation?"
        message={`Permanently delete "${deleteTarget?.name || ''}" and all its local messages? This cannot be undone.`}
        confirmLabel="Delete Permanently"
      />
    </>
  );
}

export default ArchivedChatsPage;
