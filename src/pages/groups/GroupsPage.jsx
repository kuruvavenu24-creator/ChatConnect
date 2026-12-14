import { useEffect, useMemo, useState } from 'react';
import { FolderPlus, MessageSquare, Pencil, Users } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Avatar, Badge, Button, EmptyState, SearchBar } from '../../components/common';
import { GroupFormModal } from '../../components/groups/GroupFormModal';
import { useChat } from '../../context/ChatContext';
import { useContacts } from '../../context/ContactsContext';
import { useToast } from '../../context/ToastContext';
import { formatRelativeDateTime } from '../../utils/formatTime';

export function GroupsPage() {
  const {
    activeConversations,
    createGroupConversation,
    updateGroupDetails,
    getLastMessageForConversation,
  } = useChat();
  const { contacts } = useContacts();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [modalState, setModalState] = useState({ open: false, group: null });

  useEffect(() => {
    if (searchParams.get('create') === '1') {
      setModalState({ open: true, group: null });
      searchParams.delete('create');
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeConversations
      .filter((c) => c.type === 'group')
      .filter(
        (g) =>
          !q ||
          g.name.toLowerCase().includes(q) ||
          (g.description || '').toLowerCase().includes(q)
      )
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [activeConversations, query]);

  return (
    <>
      <section className="page-intro" aria-labelledby="groups-heading">
        <div className="flex-between">
          <div>
            <h1 id="groups-heading">Group Channels</h1>
            <p className="text-muted">
              Create project workspaces, configure participants, and launch full-featured group discussions.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => setModalState({ open: true, group: null })}
          >
            <FolderPlus size={16} aria-hidden="true" /> Create Group
          </Button>
        </div>
      </section>

      <section aria-label="Group directory">
        <div style={{ marginBottom: '1rem', maxWidth: '420px' }}>
          <SearchBar
            id="groups-search-input"
            value={query}
            onChange={setQuery}
            placeholder="Filter group channels…"
            label="Filter group channels"
          />
        </div>

        {groups.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No Group Channels Found"
            description="Create a new project channel to organize multi-participant discussions."
            action={
              <Button variant="primary" onClick={() => setModalState({ open: true, group: null })}>
                <FolderPlus size={16} aria-hidden="true" /> Create First Group
              </Button>
            }
          />
        ) : (
          <ul className="groups-list">
            {groups.map((group) => {
              const lastMsg = getLastMessageForConversation(group.id);
              const onlineCount = (group.participantIds || []).filter((id) =>
                id === 'user-101' ? true : contacts.find((c) => c.id === id)?.status === 'online'
              ).length;

              return (
                <li key={group.id} className="group-card">
                  <div className="flex-between">
                    <div className="flex-row">
                      <Avatar src={group.avatar} alt={group.name} variant="group" size="md" />
                      <div>
                        <h2 style={{ fontSize: '1.05rem', margin: 0 }}>{group.name}</h2>
                        <div className="flex-row" style={{ gap: '0.4rem', marginTop: '0.2rem' }}>
                          <Badge tone="cyan">{group.participantIds?.length || 0} members</Badge>
                          <Badge tone="success">{onlineCount} online</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="group-description" style={{ marginTop: '0.65rem' }}>
                    {group.description || 'Collaborative ChatConnect group thread.'}
                  </p>

                  {lastMsg && (
                    <p className="last-message-preview" style={{ fontSize: '0.83rem' }}>
                      <strong>{lastMsg.senderName}:</strong> {lastMsg.content} &middot;{' '}
                      {formatRelativeDateTime(lastMsg.createdAt)}
                    </p>
                  )}

                  <div className="tile-actions">
                    <Link to={`/group-chat/${group.id}`} className="btn-primary">
                      <MessageSquare size={15} aria-hidden="true" /> Open Group Chat
                    </Link>
                    <Button
                      variant="secondary"
                      onClick={() => setModalState({ open: true, group })}
                    >
                      <Pencil size={14} aria-hidden="true" /> Edit Details
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <GroupFormModal
        isOpen={modalState.open}
        initialGroup={modalState.group}
        contacts={contacts}
        onClose={() => setModalState({ open: false, group: null })}
        onSave={(payload) => {
          if (modalState.group) {
            updateGroupDetails(modalState.group.id, {
              name: payload.name,
              description: payload.description,
              avatar: payload.avatar,
            });
            addToast({
              title: 'Group Updated',
              message: `${payload.name} details updated locally.`,
              type: 'success',
            });
            return;
          }

          const created = createGroupConversation(payload);
          addToast({
            title: 'Group Created',
            message: `${created.name} is ready for team discussion.`,
            type: 'success',
          });
          navigate(`/group-chat/${created.id}`);
        }}
      />
    </>
  );
}

export default GroupsPage;
