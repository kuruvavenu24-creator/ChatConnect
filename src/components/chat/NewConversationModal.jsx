import { useMemo, useState } from 'react';
import { MessageSquarePlus, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Avatar, Button, EmptyState, Modal, SearchBar, StatusBadge } from '../common';

export function NewConversationModal({
  isOpen,
  contacts = [],
  onClose,
  onSelectContact,
}) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.fullName.toLowerCase().includes(q) ||
        c.username.toLowerCase().includes(q) ||
        (c.role || '').toLowerCase().includes(q)
    );
  }, [contacts, query]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Start New Conversation"
      subtitle="Pick a contact or launch a new group workspace."
      size="md"
      footer={
        <Link to="/groups?create=1" className="btn-secondary" onClick={onClose}>
          <Users size={15} aria-hidden="true" /> Create Group Instead
        </Link>
      }
    >
      <div className="stack-md">
        <SearchBar
          id="new-conversation-contact-search"
          value={query}
          onChange={setQuery}
          placeholder="Search contacts by name, @username, or role…"
          label="Search contacts"
          autoFocus
        />

        {filtered.length === 0 ? (
          <EmptyState
            title="No contacts matched"
            description="Try a different search term or add a new contact first."
          />
        ) : (
          <ul className="conversation-list">
            {filtered.map((contact) => (
              <li key={contact.id} className="conversation-item">
                <div className="flex-between">
                  <div className="flex-row">
                    <Avatar
                      src={contact.avatar}
                      alt={contact.fullName}
                      size="sm"
                      status={contact.status}
                    />
                    <div>
                      <strong>{contact.fullName}</strong>
                      <div className="text-muted" style={{ fontSize: '0.82rem' }}>
                        @{contact.username} &middot; <StatusBadge status={contact.status} />
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    onClick={() => onSelectContact?.(contact)}
                  >
                    <MessageSquarePlus size={15} aria-hidden="true" /> Chat
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
}
