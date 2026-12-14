import { useMemo, useState } from 'react';
import { MessageSquarePlus } from 'lucide-react';
import { Button, EmptyState, SearchBar } from '../common';
import { ConversationItem } from './ConversationItem';

export function ConversationSidebar({
  conversations = [],
  contacts = [],
  activeConversationId,
  getLastMessage,
  onSelectConversation,
  onNewConversation,
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const contactStatusMap = useMemo(() => {
    const map = {};
    contacts.forEach((c) => {
      map[c.id] = c.status || 'offline';
    });
    return map;
  }, [contacts]);

  const filteredConversations = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...conversations]
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .filter((conv) => {
        if (filter === 'unread' && !(conv.unreadCount > 0)) return false;
        if (filter === 'groups' && conv.type !== 'group') return false;
        if (!query) return true;
        const lastMsg = getLastMessage(conv.id);
        return (
          conv.name.toLowerCase().includes(query) ||
          (lastMsg?.content || '').toLowerCase().includes(query)
        );
      });
  }, [conversations, filter, getLastMessage, search]);

  return (
    <section className="conversation-sidebar" aria-labelledby="conversations-heading">
      <div className="conversation-sidebar-header">
        <h2 id="conversations-heading">Conversations</h2>
        <Button variant="primary" onClick={onNewConversation} aria-label="Start new conversation">
          <MessageSquarePlus size={15} aria-hidden="true" /> New
        </Button>
      </div>

      <SearchBar
        id="conversation-filter-search"
        value={search}
        onChange={setSearch}
        label="Search conversations"
        placeholder="Filter threads…"
      />

      <div className="filter-tabs" role="tablist" aria-label="Filter conversations">
        {[
          { key: 'all', label: 'All' },
          { key: 'unread', label: 'Unread' },
          { key: 'groups', label: 'Groups' },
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

      {filteredConversations.length === 0 ? (
        <EmptyState
          title="No matching conversations"
          description="Try clearing your filter or start a brand new conversation."
          action={
            <Button variant="secondary" onClick={() => { setSearch(''); setFilter('all'); }}>
              Reset Filters
            </Button>
          }
        />
      ) : (
        <ul className="conversation-list">
          {filteredConversations.map((conv) => {
            const partnerId = conv.participantIds?.find((id) => contactStatusMap[id]);
            return (
              <ConversationItem
                key={conv.id}
                conversation={conv}
                lastMessage={getLastMessage(conv.id)}
                isActive={conv.id === activeConversationId}
                partnerStatus={partnerId ? contactStatusMap[partnerId] : 'offline'}
                onSelect={onSelectConversation}
              />
            );
          })}
        </ul>
      )}
    </section>
  );
}
