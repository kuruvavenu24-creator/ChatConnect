import { useEffect, useMemo, useState } from 'react';
import { MessageSquare, MessageSquarePlus } from 'lucide-react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CallPreviewModal } from '../../components/chat/CallPreviewModal';
import { ChatHeader } from '../../components/chat/ChatHeader';
import { ConversationSidebar } from '../../components/chat/ConversationSidebar';
import { ForwardModal } from '../../components/chat/ForwardModal';
import { MessageComposer } from '../../components/chat/MessageComposer';
import { MessageList } from '../../components/chat/MessageList';
import { NewConversationModal } from '../../components/chat/NewConversationModal';
import { Button, ConfirmDialog, EmptyState } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { useContacts } from '../../context/ContactsContext';
import { useToast } from '../../context/ToastContext';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';

export function ChatPage() {
  const { conversationId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const highlightMessageId = searchParams.get('highlight') || '';
  const openNewParam = searchParams.get('new') === '1';

  const navigate = useNavigate();
  const { user } = useAuth();
  const { contacts } = useContacts();
  const { addToast } = useToast();
  const {
    activeConversations,
    conversations,
    typingMap,
    getMessagesForConversation,
    getLastMessageForConversation,
    markConversationRead,
    sendMessage,
    editMessage,
    deleteMessage,
    forwardMessage,
    toggleStarMessage,
    toggleReaction,
    toggleArchiveConversation,
    deleteConversationPermanently,
    startDirectConversation,
  } = useChat();

  const [showSearch, setShowSearch] = useState(false);
  const [inChatQuery, setInChatQuery] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [forwardTargetMsg, setForwardTargetMsg] = useState(null);
  const [newChatOpen, setNewChatOpen] = useState(openNewParam);
  const [callState, setCallState] = useState({ open: false, mode: 'voice' });
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteMsgId, setDeleteMsgId] = useState(null);

  const selectedConversation = useMemo(() => {
    if (conversationId) {
      return conversations.find((c) => c.id === conversationId) || null;
    }
    return activeConversations[0] || null;
  }, [activeConversations, conversationId, conversations]);

  useEffect(() => {
    if (openNewParam) {
      setNewChatOpen(true);
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
  }, [openNewParam, searchParams, setSearchParams]);

  useEffect(() => {
    if (selectedConversation?.id && selectedConversation.unreadCount > 0) {
      markConversationRead(selectedConversation.id);
    }
    setReplyTo(null);
    setInChatQuery('');
  }, [markConversationRead, selectedConversation?.id]);

  useKeyboardShortcuts({
    '/': () => {
      if (selectedConversation) {
        setShowSearch(true);
      }
    },
    escape: () => {
      setShowSearch(false);
      setReplyTo(null);
    },
  });

  const partner = useMemo(() => {
    if (!selectedConversation || selectedConversation.type === 'group') return null;
    const pid = selectedConversation.participantIds?.find(
      (id) => id !== user?.id && id !== 'user-101'
    );
    return contacts.find((c) => c.id === pid) || null;
  }, [contacts, selectedConversation, user?.id]);

  const threadMessages = selectedConversation
    ? getMessagesForConversation(selectedConversation.id)
    : [];

  const handleCopyMessage = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      addToast({ title: 'Copied', message: 'Message text copied to clipboard.', type: 'success' });
    } catch {
      addToast({ title: 'Copy Notice', message: 'Clipboard access blocked by browser settings.', type: 'warning' });
    }
  };

  const handleSelectConversation = (conv) => {
    navigate(`/chat/${conv.id}`);
  };

  return (
    <>
      <h1 className="sr-only">ChatConnect Messaging Workspace</h1>

      <ConversationSidebar
        conversations={activeConversations}
        contacts={contacts}
        activeConversationId={selectedConversation?.id}
        getLastMessage={getLastMessageForConversation}
        onSelectConversation={handleSelectConversation}
        onNewConversation={() => setNewChatOpen(true)}
      />

      <section className="active-conversation" aria-label="Active conversation thread">
        {!selectedConversation ? (
          <div style={{ padding: '2rem', margin: 'auto' }}>
            <EmptyState
              icon={MessageSquare}
              title="No Conversation Selected"
              description="Choose a conversation from the sidebar or start a new chat with any team contact."
              action={
                <Button variant="primary" onClick={() => setNewChatOpen(true)}>
                  <MessageSquarePlus size={16} aria-hidden="true" /> Start New Conversation
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <ChatHeader
              conversation={selectedConversation}
              partner={partner}
              showSearch={showSearch}
              inChatQuery={inChatQuery}
              onToggleSearch={() => setShowSearch((prev) => !prev)}
              onChangeSearch={setInChatQuery}
              onOpenCall={(mode) => setCallState({ open: true, mode })}
              onArchiveConversation={() => {
                toggleArchiveConversation(selectedConversation.id);
                addToast({
                  title: selectedConversation.archived ? 'Conversation Restored' : 'Conversation Archived',
                  message: `${selectedConversation.name} moved ${selectedConversation.archived ? 'back to inbox' : 'to Archived Chats'}.`,
                  type: 'info',
                });
                if (!selectedConversation.archived) {
                  navigate('/chat');
                }
              }}
              onRequestDeleteConversation={() => setDeleteDialogOpen(true)}
            />

            <MessageList
              messages={threadMessages}
              currentUserId={user?.id || 'user-101'}
              typingPartnerName={typingMap[selectedConversation.id] || ''}
              highlightMessageId={highlightMessageId}
              searchQuery={inChatQuery}
              onReply={(msg) => setReplyTo(msg)}
              onEdit={(msgId, nextText) => {
                editMessage(msgId, nextText);
                addToast({ title: 'Message Updated', message: 'Your message was edited locally.', type: 'info' });
              }}
              onDelete={(msgId) => setDeleteMsgId(msgId)}
              onCopy={handleCopyMessage}
              onForward={(msg) => setForwardTargetMsg(msg)}
              onToggleStar={(msgId) => {
                toggleStarMessage(msgId);
                addToast({
                  title: 'Star Updated',
                  message: 'Updated starred message status.',
                  type: 'info',
                });
              }}
              onToggleReaction={(msgId, emoji) => toggleReaction(msgId, emoji)}
              onJumpToMessage={(targetId) => {
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            />

            <MessageComposer
              conversationId={selectedConversation.id}
              replyTo={replyTo}
              onClearReply={() => setReplyTo(null)}
              onSendMessage={(payload) => sendMessage(payload)}
            />
          </>
        )}
      </section>

      <ForwardModal
        isOpen={Boolean(forwardTargetMsg)}
        message={forwardTargetMsg}
        conversations={activeConversations.filter((c) => c.id !== selectedConversation?.id)}
        onClose={() => setForwardTargetMsg(null)}
        onForwardToConversation={(msgId, targetConv) => {
          forwardMessage(msgId, targetConv.id);
          setForwardTargetMsg(null);
          addToast({
            title: 'Message Forwarded',
            message: `Forwarded to ${targetConv.name}.`,
            type: 'success',
          });
        }}
      />

      <NewConversationModal
        isOpen={newChatOpen}
        contacts={contacts}
        onClose={() => setNewChatOpen(false)}
        onSelectContact={(contact) => {
          const conv = startDirectConversation(contact);
          setNewChatOpen(false);
          if (conv) navigate(`/chat/${conv.id}`);
        }}
      />

      <CallPreviewModal
        isOpen={callState.open}
        mode={callState.mode}
        targetName={selectedConversation?.name || 'Contact'}
        avatar={selectedConversation?.avatar}
        onClose={() => setCallState((prev) => ({ ...prev, open: false }))}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteMsgId)}
        onClose={() => setDeleteMsgId(null)}
        onConfirm={() => {
          deleteMessage(deleteMsgId);
          addToast({ title: 'Message Deleted', message: 'Removed content from local message history.', type: 'info' });
        }}
        title="Delete Message?"
        message="This replaces the message text with a deleted placeholder in local browser storage."
        confirmLabel="Delete Message"
      />

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={() => {
          if (selectedConversation) {
            deleteConversationPermanently(selectedConversation.id);
            addToast({
              title: 'Conversation Deleted',
              message: `${selectedConversation.name} removed from local browser storage.`,
              type: 'warning',
            });
            navigate('/chat');
          }
        }}
        title="Delete Local Conversation?"
        message={`All messages inside "${selectedConversation?.name || ''}" will be removed from local browser storage.`}
        confirmLabel="Delete Conversation"
      />
    </>
  );
}

export default ChatPage;
