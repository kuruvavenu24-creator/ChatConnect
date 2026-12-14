import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, LogOut, Pencil, Shield, UserMinus, UserPlus, Users } from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ForwardModal } from '../../components/chat/ForwardModal';
import { MessageComposer } from '../../components/chat/MessageComposer';
import { MessageList } from '../../components/chat/MessageList';
import { Avatar, Badge, Button, ConfirmDialog, EmptyState, StatusBadge } from '../../components/common';
import { GroupFormModal } from '../../components/groups/GroupFormModal';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { useContacts } from '../../context/ContactsContext';
import { useToast } from '../../context/ToastContext';

export function GroupChatPage() {
  const { groupId } = useParams();
  const [searchParams] = useSearchParams();
  const highlightMessageId = searchParams.get('highlight') || '';
  const navigate = useNavigate();
  const { user } = useAuth();
  const { contacts } = useContacts();
  const { addToast } = useToast();
  const {
    conversations,
    activeConversations,
    getMessagesForConversation,
    markConversationRead,
    sendMessage,
    editMessage,
    deleteMessage,
    forwardMessage,
    toggleStarMessage,
    toggleReaction,
    updateGroupDetails,
    addGroupParticipant,
    removeGroupParticipant,
    leaveGroup,
  } = useChat();

  const [replyTo, setReplyTo] = useState(null);
  const [forwardMsg, setForwardMsg] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [selectedContactToAdd, setSelectedContactToAdd] = useState('');

  const group = useMemo(
    () => conversations.find((c) => c.id === groupId && c.type === 'group') || null,
    [conversations, groupId]
  );

  useEffect(() => {
    if (group?.id && group.unreadCount > 0) {
      markConversationRead(group.id);
    }
  }, [group?.id, group?.unreadCount, markConversationRead]);

  const members = useMemo(() => {
    if (!group) return [];
    return (group.participantIds || []).map((pid) => {
      if (pid === user?.id || pid === 'user-101') {
        return {
          id: pid,
          fullName: `${user?.fullName || 'Alex Morgan'} (You)`,
          username: user?.username || 'alexmorgan',
          status: user?.status || 'online',
          avatar: user?.avatar,
          isSelf: true,
        };
      }
      const match = contacts.find((c) => c.id === pid);
      return (
        match || {
          id: pid,
          fullName: `Member ${pid}`,
          username: pid,
          status: 'offline',
          avatar: null,
        }
      );
    });
  }, [contacts, group, user]);

  const availableContactsToAdd = useMemo(() => {
    if (!group) return [];
    return contacts.filter((c) => !(group.participantIds || []).includes(c.id));
  }, [contacts, group]);

  if (!group) {
    return (
      <section className="page-intro">
        <EmptyState
          icon={Users}
          title="Group Channel Not Found"
          description="This group conversation may have been deleted or left locally."
          action={
            <Link to="/groups" className="btn-primary">
              <ArrowLeft size={15} aria-hidden="true" /> Back to Groups
            </Link>
          }
        />
      </section>
    );
  }

  const messages = getMessagesForConversation(group.id);
  const onlineCount = members.filter((m) => m.status === 'online').length;

  const handleCopyMessage = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      addToast({ title: 'Copied', message: 'Message text copied.', type: 'success' });
    } catch {
      addToast({ title: 'Notice', message: 'Clipboard access blocked.', type: 'warning' });
    }
  };

  return (
    <>
      <section className="group-thread-shell" aria-label="Group message workspace">
        <header>
          <p>
            <Avatar src={group.avatar} alt={group.name} variant="group" size="md" />
          </p>
          <h1>{group.name}</h1>
          <p className="group-description">{group.description}</p>
          <p className="group-stats">
            {members.length} participants &middot; {onlineCount} currently online
          </p>
          <nav aria-label="Group actions navigation">
            <ul>
              <li>
                <Link to="/groups">
                  <ArrowLeft size={14} aria-hidden="true" /> All Groups
                </Link>
              </li>
              <li>
                <Link to={`/chat/${group.id}`}>Split-Pane View</Link>
              </li>
            </ul>
          </nav>
        </header>

        <MessageList
          messages={messages}
          currentUserId={user?.id || 'user-101'}
          highlightMessageId={highlightMessageId}
          onReply={(msg) => setReplyTo(msg)}
          onEdit={(msgId, txt) => {
            editMessage(msgId, txt);
            addToast({ title: 'Message Updated', message: 'Edited message locally.', type: 'info' });
          }}
          onDelete={(msgId) => {
            deleteMessage(msgId);
            addToast({ title: 'Message Deleted', message: 'Replaced with deleted placeholder.', type: 'info' });
          }}
          onCopy={handleCopyMessage}
          onForward={(msg) => setForwardMsg(msg)}
          onToggleStar={(msgId) => {
            toggleStarMessage(msgId);
            addToast({ title: 'Star Updated', message: 'Toggled message star status.', type: 'info' });
          }}
          onToggleReaction={(msgId, emoji) => toggleReaction(msgId, emoji)}
          onJumpToMessage={(targetId) =>
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }
        />

        <MessageComposer
          conversationId={group.id}
          replyTo={replyTo}
          onClearReply={() => setReplyTo(null)}
          onSendMessage={(payload) => sendMessage(payload)}
        />
      </section>

      <aside className="group-info-panel" aria-labelledby="group-info-heading">
        <h2 id="group-info-heading">Group Information</h2>

        <section className="stack-sm">
          <dl>
            <dt>Channel Admin</dt>
            <dd className="flex-row">
              <Shield size={14} color="var(--cyan)" aria-hidden="true" />
              <span>{group.adminId === 'user-101' || group.adminId === user?.id ? user?.fullName || 'Alex Morgan' : 'Team Lead'}</span>
            </dd>
            <dt>Participants</dt>
            <dd>{members.length} active members</dd>
          </dl>

          <div className="form-actions">
            <Button variant="secondary" onClick={() => setEditOpen(true)}>
              <Pencil size={14} aria-hidden="true" /> Edit Settings
            </Button>
            <Button variant="danger" onClick={() => setLeaveOpen(true)}>
              <LogOut size={14} aria-hidden="true" /> Leave Group
            </Button>
          </div>
        </section>

        <section>
          <h3>Members ({members.length})</h3>
          <ul className="group-members-list">
            {members.map((member) => (
              <li key={member.id}>
                <div className="flex-row" style={{ minWidth: 0 }}>
                  <Avatar src={member.avatar} alt={member.fullName} size="sm" status={member.status} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: '0.85rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {member.fullName}
                    </strong>
                    <StatusBadge status={member.status} />
                  </div>
                </div>

                {!member.isSelf ? (
                  <button
                    type="button"
                    className="msg-mini-btn"
                    title={`Remove ${member.fullName}`}
                    aria-label={`Remove ${member.fullName}`}
                    onClick={() => {
                      removeGroupParticipant(group.id, member.id, member.fullName);
                      addToast({
                        title: 'Participant Removed',
                        message: `${member.fullName} removed from ${group.name}.`,
                        type: 'info',
                      });
                    }}
                  >
                    <UserMinus size={14} color="var(--danger-text)" aria-hidden="true" />
                  </button>
                ) : (
                  <Badge tone="cyan">Admin</Badge>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>Add Participant</h3>
          {availableContactsToAdd.length === 0 ? (
            <small className="text-muted">All directory contacts are already in this group.</small>
          ) : (
            <div className="stack-sm">
              <label htmlFor="add-group-member-select" className="sr-only">
                Select contact to add
              </label>
              <select
                id="add-group-member-select"
                value={selectedContactToAdd}
                onChange={(event) => setSelectedContactToAdd(event.target.value)}
              >
                <option value="">Choose contact…</option>
                {availableContactsToAdd.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.fullName} (@{c.username})
                  </option>
                ))}
              </select>
              <Button
                variant="primary"
                disabled={!selectedContactToAdd}
                onClick={() => {
                  const contact = contacts.find((c) => c.id === selectedContactToAdd);
                  if (contact) {
                    addGroupParticipant(group.id, contact.id, contact.fullName);
                    setSelectedContactToAdd('');
                    addToast({
                      title: 'Participant Added',
                      message: `${contact.fullName} joined ${group.name}.`,
                      type: 'success',
                    });
                  }
                }}
              >
                <UserPlus size={15} aria-hidden="true" /> Add Member
              </Button>
            </div>
          )}
        </section>
      </aside>

      <GroupFormModal
        isOpen={editOpen}
        initialGroup={group}
        contacts={contacts}
        onClose={() => setEditOpen(false)}
        onSave={(payload) => {
          updateGroupDetails(group.id, {
            name: payload.name,
            description: payload.description,
            avatar: payload.avatar,
          });
          addToast({
            title: 'Group Settings Saved',
            message: `${payload.name} updated in local storage.`,
            type: 'success',
          });
        }}
      />

      <ForwardModal
        isOpen={Boolean(forwardMsg)}
        message={forwardMsg}
        conversations={activeConversations.filter((c) => c.id !== group.id)}
        onClose={() => setForwardMsg(null)}
        onForwardToConversation={(msgId, conv) => {
          forwardMessage(msgId, conv.id);
          setForwardMsg(null);
          addToast({ title: 'Forwarded', message: `Sent to ${conv.name}.`, type: 'success' });
        }}
      />

      <ConfirmDialog
        isOpen={leaveOpen}
        onClose={() => setLeaveOpen(false)}
        onConfirm={() => {
          leaveGroup(group.id);
          addToast({
            title: 'Left Group',
            message: `You left "${group.name}".`,
            type: 'warning',
          });
          navigate('/groups');
        }}
        title="Leave Group Channel?"
        message={`Are you sure you want to leave "${group.name}"? This removes the group from your local workspace list.`}
        confirmLabel="Leave Group"
      />
    </>
  );
}

export default GroupChatPage;
