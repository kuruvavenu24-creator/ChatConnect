import { useEffect, useMemo, useState } from 'react';
import { MessageSquarePlus, Pencil, Star, Trash2, UserPlus, Users } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Avatar, Badge, Button, ConfirmDialog, EmptyState, SearchBar, StatusBadge } from '../../components/common';
import { ContactFormModal } from '../../components/contacts/ContactFormModal';
import { ContactPreviewModal } from '../../components/contacts/ContactPreviewModal';
import { useChat } from '../../context/ChatContext';
import { useContacts } from '../../context/ContactsContext';
import { useToast } from '../../context/ToastContext';

export function ContactsPage() {
  const { contacts, addContact, updateContact, removeContact, toggleFavorite } = useContacts();
  const { startDirectConversation } = useChat();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [formModalState, setFormModalState] = useState({ open: false, contact: null });
  const [previewContactId, setPreviewContactId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (searchParams.get('add') === '1') {
      setFormModalState({ open: true, contact: null });
      searchParams.delete('add');
      setSearchParams(searchParams, { replace: true });
    }
    const hl = searchParams.get('highlight');
    if (hl) {
      setPreviewContactId(hl);
    }
  }, [searchParams, setSearchParams]);

  const previewContact = useMemo(
    () => contacts.find((c) => c.id === previewContactId) || null,
    [contacts, previewContactId]
  );

  const counts = useMemo(
    () => ({
      all: contacts.length,
      online: contacts.filter((c) => c.status === 'online').length,
      offline: contacts.filter((c) => c.status !== 'online').length,
      favorites: contacts.filter((c) => c.favorite).length,
    }),
    [contacts]
  );

  const groupedContacts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = contacts
      .filter((c) => {
        if (filter === 'online' && c.status !== 'online') return false;
        if (filter === 'offline' && c.status === 'online') return false;
        if (filter === 'favorites' && !c.favorite) return false;
        if (!q) return true;
        return (
          c.fullName.toLowerCase().includes(q) ||
          c.username.toLowerCase().includes(q) ||
          (c.email || '').toLowerCase().includes(q) ||
          (c.role || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.fullName.localeCompare(b.fullName));

    const groups = new Map();
    filtered.forEach((contact) => {
      const letter = (contact.fullName[0] || '#').toUpperCase();
      if (!groups.has(letter)) groups.set(letter, []);
      groups.get(letter).push(contact);
    });
    return Array.from(groups.entries());
  }, [contacts, filter, query]);

  const handleStartChat = (contact) => {
    const conv = startDirectConversation(contact);
    if (conv) {
      navigate(`/chat/${conv.id}`);
    }
  };

  return (
    <>
      <section className="page-intro" aria-labelledby="contacts-heading">
        <div className="flex-between">
          <div>
            <h1 id="contacts-heading">Contacts Directory</h1>
            <p className="text-muted">
              Browse team collaborators alphabetically, inspect online presence, or start a direct chat.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => setFormModalState({ open: true, contact: null })}
          >
            <UserPlus size={16} aria-hidden="true" /> Add Contact
          </Button>
        </div>
      </section>

      <section aria-label="Contact filters and search">
        <div className="flex-between" style={{ marginBottom: '1rem' }}>
          <div className="filter-tabs" role="tablist" aria-label="Filter contacts">
            {[
              { key: 'all', label: `All (${counts.all})` },
              { key: 'online', label: `Online (${counts.online})` },
              { key: 'offline', label: `Offline / Other (${counts.offline})` },
              { key: 'favorites', label: `Favorites (${counts.favorites})` },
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

          <SearchBar
            id="contacts-search-input"
            value={query}
            onChange={setQuery}
            placeholder="Search contacts by name, @username, or role…"
            label="Search contacts"
          />
        </div>

        {groupedContacts.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No Contacts Match Your View"
            description="Adjust your search filter or add a new contact to your local directory."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
              >
                Reset Filters
              </Button>
            }
          />
        ) : (
          groupedContacts.map(([letter, list]) => (
            <div key={letter} className="alphabet-group">
              <h2 className="alphabet-heading">{letter}</h2>
              <ul className="contact-list">
                {list.map((contact) => (
                  <li key={contact.id} className="contact-card" data-status={contact.status}>
                    <Avatar
                      src={contact.avatar}
                      alt={contact.fullName}
                      size="md"
                      status={contact.status}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div className="flex-between">
                        <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {contact.fullName}
                        </strong>
                        <button
                          type="button"
                          className="msg-mini-btn"
                          onClick={() => toggleFavorite(contact.id)}
                          aria-label={contact.favorite ? `Unfavorite ${contact.fullName}` : `Favorite ${contact.fullName}`}
                          title={contact.favorite ? 'Remove favorite' : 'Favorite'}
                        >
                          <Star
                            size={14}
                            fill={contact.favorite ? '#F59E0B' : 'none'}
                            color={contact.favorite ? '#F59E0B' : 'currentColor'}
                          />
                        </button>
                      </div>
                      <small className="text-muted">@{contact.username}</small>
                      <div className="flex-row" style={{ marginTop: '0.25rem' }}>
                        <StatusBadge status={contact.status} />
                        {contact.role && <Badge tone="neutral">{contact.role}</Badge>}
                      </div>
                    </div>

                    <p style={{ gridColumn: '1 / -1', color: 'var(--grey-hi)', fontSize: '0.86rem', margin: '0.4rem 0 0' }}>
                      {contact.about}
                    </p>

                    <div className="tile-actions" style={{ gridColumn: '1 / -1' }}>
                      <Button variant="primary" onClick={() => handleStartChat(contact)}>
                        <MessageSquarePlus size={14} aria-hidden="true" /> Chat
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => setPreviewContactId(contact.id)}
                      >
                        Profile
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => setFormModalState({ open: true, contact })}
                        aria-label={`Edit ${contact.fullName}`}
                      >
                        <Pencil size={14} aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => setDeleteTarget(contact)}
                        aria-label={`Remove ${contact.fullName}`}
                      >
                        <Trash2 size={14} color="var(--danger-text)" aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </section>

      <ContactFormModal
        isOpen={formModalState.open}
        initialContact={formModalState.contact}
        onClose={() => setFormModalState({ open: false, contact: null })}
        onSave={(payload) => {
          if (formModalState.contact) {
            updateContact(formModalState.contact.id, payload);
            addToast({
              title: 'Contact Updated',
              message: `${payload.fullName} updated locally.`,
              type: 'success',
            });
            return { ok: true };
          }
          const res = addContact(payload);
          if (res.ok) {
            addToast({
              title: 'Contact Added',
              message: `${res.contact.fullName} added to your directory.`,
              type: 'success',
            });
          }
          return res;
        }}
      />

      <ContactPreviewModal
        contact={previewContact}
        onClose={() => setPreviewContactId(null)}
        onStartChat={(c) => {
          setPreviewContactId(null);
          handleStartChat(c);
        }}
        onEdit={(c) => {
          setPreviewContactId(null);
          setFormModalState({ open: true, contact: c });
        }}
        onToggleFavorite={(id) => toggleFavorite(id)}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            removeContact(deleteTarget.id);
            addToast({
              title: 'Contact Removed',
              message: `${deleteTarget.fullName} removed from your local contacts.`,
              type: 'info',
            });
          }
        }}
        title="Remove Contact?"
        message={`Remove "${deleteTarget?.fullName || ''}" from your local browser contacts list?`}
        confirmLabel="Remove Contact"
      />
    </>
  );
}

export default ContactsPage;
