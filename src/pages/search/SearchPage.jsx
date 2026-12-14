import { useEffect, useMemo, useState } from 'react';
import { MessageSquare, Search as SearchIcon, Users } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Avatar, Badge, Button, EmptyState, SearchBar, StatusBadge } from '../../components/common';
import { useChat } from '../../context/ChatContext';
import { useContacts } from '../../context/ContactsContext';
import { formatRelativeDateTime } from '../../utils/formatTime';

const SUGGESTED_TERMS = ['Midnight Frost', 'Sarah', 'Frontend', 'LocalStorage', 'Figma', 'architecture'];

function Highlight({ text, query }) {
  if (!query || !query.trim()) return text;
  const clean = query.trim();
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = String(text).split(new RegExp(`(${escaped})`, 'ig'));
  return parts.map((part, idx) =>
    part.toLowerCase() === clean.toLowerCase() ? <mark key={idx}>{part}</mark> : part
  );
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('all');
  const navigate = useNavigate();

  const { contacts } = useContacts();
  const { conversations, messages, startDirectConversation } = useChat();

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const updateQuery = (next) => {
    setQuery(next);
    if (next.trim()) {
      setSearchParams({ q: next }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return { contacts: [], directConvs: [], groups: [], messages: [] };
    }

    const convMap = new Map(conversations.map((c) => [c.id, c]));

    return {
      contacts: contacts.filter(
        (c) =>
          c.fullName.toLowerCase().includes(q) ||
          c.username.toLowerCase().includes(q) ||
          (c.role || '').toLowerCase().includes(q)
      ),
      directConvs: conversations.filter(
        (c) => c.type === 'direct' && c.name.toLowerCase().includes(q)
      ),
      groups: conversations.filter(
        (c) =>
          c.type === 'group' &&
          (c.name.toLowerCase().includes(q) || (c.description || '').toLowerCase().includes(q))
      ),
      messages: messages
        .filter(
          (m) =>
            !m.deleted &&
            (m.content.toLowerCase().includes(q) || m.senderName.toLowerCase().includes(q))
        )
        .map((m) => ({
          ...m,
          conversation: convMap.get(m.conversationId),
        })),
    };
  }, [contacts, conversations, messages, query]);

  const totalCount =
    results.contacts.length +
    results.directConvs.length +
    results.groups.length +
    results.messages.length;

  return (
    <>
      <section className="page-intro" aria-labelledby="search-page-heading">
        <h1 id="search-page-heading">Global Workspace Search</h1>
        <p className="text-muted">
          Search across local messages, team contacts, direct conversations, and collaborative group channels.
        </p>

        <div style={{ marginTop: '0.5rem' }}>
          <SearchBar
            id="global-page-search"
            value={query}
            onChange={updateQuery}
            placeholder="Type a keyword, contact name, group topic, or message phrase…"
            label="Search ChatConnect data"
            autoFocus
          />
        </div>

        <div className="flex-row" style={{ marginTop: '0.5rem' }}>
          <small className="text-muted">Suggestions:</small>
          {SUGGESTED_TERMS.map((term) => (
            <Button
              key={term}
              variant="secondary"
              className="filter-tab"
              onClick={() => updateQuery(term)}
            >
              {term}
            </Button>
          ))}
        </div>
      </section>

      <section aria-label="Search results">
        <div className="filter-tabs" role="tablist" aria-label="Filter result categories" style={{ marginBottom: '1rem' }}>
          {[
            { key: 'all', label: `All (${totalCount})` },
            { key: 'messages', label: `Messages (${results.messages.length})` },
            { key: 'contacts', label: `Contacts (${results.contacts.length})` },
            { key: 'conversations', label: `Conversations (${results.directConvs.length})` },
            { key: 'groups', label: `Groups (${results.groups.length})` },
          ].map((tab) => (
            <Button
              key={tab.key}
              variant="secondary"
              role="tab"
              aria-selected={category === tab.key}
              className={`filter-tab ${category === tab.key ? 'filter-tab-active' : ''}`.trim()}
              onClick={() => setCategory(tab.key)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {!query.trim() ? (
          <EmptyState
            icon={SearchIcon}
            title="Start Searching ChatConnect"
            description="Enter a query above or click one of the suggested keywords to search local messages, contacts, and groups."
          />
        ) : totalCount === 0 ? (
          <EmptyState
            icon={SearchIcon}
            title={`No results for "${query}"`}
            description="Try a shorter phrase or clear the search input."
            action={
              <Button variant="secondary" onClick={() => updateQuery('')}>
                Clear Search
              </Button>
            }
          />
        ) : (
          <div className="stack-md">
            {(category === 'all' || category === 'messages') && results.messages.length > 0 && (
              <section className="search-category">
                <h3>Messages ({results.messages.length})</h3>
                <ul className="search-results-list">
                  {results.messages.map((msg) => {
                    const targetPath =
                      msg.conversation?.type === 'group'
                        ? `/group-chat/${msg.conversationId}?highlight=${msg.id}`
                        : `/chat/${msg.conversationId}?highlight=${msg.id}`;
                    return (
                      <li key={msg.id} className="search-result-item">
                        <div className="flex-between">
                          <strong>
                            <Highlight text={msg.senderName} query={query} /> in{' '}
                            {msg.conversation?.name || 'Conversation'}
                          </strong>
                          <small className="text-muted">
                            {formatRelativeDateTime(msg.createdAt)}
                          </small>
                        </div>
                        <p className="message-excerpt">
                          <Highlight text={msg.content} query={query} />
                        </p>
                        <div className="tile-actions">
                          <Link to={targetPath} className="btn-secondary">
                            <MessageSquare size={14} aria-hidden="true" /> Open in Thread
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {(category === 'all' || category === 'contacts') && results.contacts.length > 0 && (
              <section className="search-category">
                <h3>Contacts ({results.contacts.length})</h3>
                <ul className="contact-list">
                  {results.contacts.map((c) => (
                    <li key={c.id} className="contact-card" data-status={c.status}>
                      <Avatar src={c.avatar} alt={c.fullName} size="sm" status={c.status} />
                      <div>
                        <strong>
                          <Highlight text={c.fullName} query={query} />
                        </strong>
                        <div>
                          <small>
                            @<Highlight text={c.username} query={query} />
                          </small>{' '}
                          &middot; <StatusBadge status={c.status} />
                        </div>
                        <small className="text-muted">{c.role}</small>
                      </div>
                      <div className="tile-actions" style={{ gridColumn: '1 / -1' }}>
                        <Button
                          variant="secondary"
                          onClick={() => {
                            const conv = startDirectConversation(c);
                            if (conv) navigate(`/chat/${conv.id}`);
                          }}
                        >
                          Open Chat
                        </Button>
                        <Link to={`/contacts?highlight=${c.id}`} className="btn-ghost">
                          View Contact
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(category === 'all' || category === 'conversations') && results.directConvs.length > 0 && (
              <section className="search-category">
                <h3>Direct Conversations ({results.directConvs.length})</h3>
                <ul className="search-results-list">
                  {results.directConvs.map((conv) => (
                    <li key={conv.id} className="search-result-item flex-between">
                      <div className="flex-row">
                        <Avatar src={conv.avatar} alt={conv.name} size="sm" />
                        <div>
                          <strong>
                            <Highlight text={conv.name} query={query} />
                          </strong>
                          {conv.archived && <Badge tone="neutral">Archived</Badge>}
                        </div>
                      </div>
                      <Link to={`/chat/${conv.id}`} className="btn-secondary">
                        Open Thread
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(category === 'all' || category === 'groups') && results.groups.length > 0 && (
              <section className="search-category">
                <h3>Group Channels ({results.groups.length})</h3>
                <ul className="search-results-list">
                  {results.groups.map((grp) => (
                    <li key={grp.id} className="search-result-item">
                      <div className="flex-between">
                        <div className="flex-row">
                          <Avatar src={grp.avatar} alt={grp.name} variant="group" size="sm" />
                          <div>
                            <strong>
                              <Highlight text={grp.name} query={query} />
                            </strong>
                            <p className="text-muted" style={{ margin: 0 }}>
                              <Highlight text={grp.description || ''} query={query} />
                            </p>
                          </div>
                        </div>
                        <Link to={`/group-chat/${grp.id}`} className="btn-secondary">
                          <Users size={14} aria-hidden="true" /> Open Group
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </section>
    </>
  );
}

export default SearchPage;
