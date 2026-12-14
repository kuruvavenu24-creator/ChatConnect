import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import defaultAvatar from '../assets/default-avatar.svg';
import defaultGroupAvatar from '../assets/default-group.svg';
import { storageService } from '../services/storageService';
import { createId } from '../utils/idGenerator';
import { useAuth } from './AuthContext';
import { useContacts } from './ContactsContext';
import { useSettings } from './SettingsContext';

const ChatContext = createContext(null);

const SIMULATED_REPLIES = [
  'Got it — that makes total sense for our frontend milestone.',
  'Sounds good! I just saw your message in the local demo thread.',
  'Great update. Let me know once you test it across mobile and tablet views too.',
  'Awesome, keeping everything persisted in browser storage makes testing super smooth.',
];

export function ChatProvider({ children }) {
  const { user } = useAuth();
  const { contacts } = useContacts();
  const { settings } = useSettings();
  const [conversations, setConversations] = useState(() => storageService.getConversations());
  const [messages, setMessages] = useState(() => storageService.getMessages());
  const [typingMap, setTypingMap] = useState({});
  const timersRef = useRef([]);

  useEffect(() => {
    storageService.saveConversations(conversations);
  }, [conversations]);

  useEffect(() => {
    storageService.saveMessages(messages);
  }, [messages]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const currentUserId = user?.id || 'user-101';
  const currentUserName = user?.fullName || 'Alex Morgan';

  const activeConversations = useMemo(
    () => conversations.filter((c) => !c.archived),
    [conversations]
  );

  const archivedConversations = useMemo(
    () => conversations.filter((c) => c.archived),
    [conversations]
  );

  const starredMessages = useMemo(
    () => messages.filter((m) => m.starred && !m.deleted),
    [messages]
  );

  const totalUnreadMessages = useMemo(
    () => activeConversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0),
    [activeConversations]
  );

  const getMessagesForConversation = useCallback(
    (conversationId) =>
      messages
        .filter((m) => m.conversationId === conversationId)
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [messages]
  );

  const getLastMessageForConversation = useCallback(
    (conversationId) => {
      const list = messages
        .filter((m) => m.conversationId === conversationId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return list[0] || null;
    },
    [messages]
  );

  const markConversationRead = useCallback((conversationId) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, unreadCount: 0 } : c))
    );
    setMessages((prev) =>
      prev.map((m) =>
        m.conversationId === conversationId && m.readStatus === 'unread'
          ? { ...m, readStatus: 'read' }
          : m
      )
    );
  }, []);

  const sendMessage = useCallback(
    ({ conversationId, content, replyTo = null, attachment = null }) => {
      const trimmed = String(content || '').trim();
      if (!trimmed && !attachment) return null;

      const now = new Date().toISOString();
      const newMsg = {
        id: createId('msg'),
        conversationId,
        senderId: currentUserId,
        senderName: currentUserName,
        type: replyTo ? 'reply' : 'text',
        replyTo: replyTo
          ? {
              id: replyTo.id,
              senderName: replyTo.senderName,
              content: replyTo.content,
            }
          : null,
        attachment: attachment || null,
        content: trimmed || `Shared attachment: ${attachment?.name}`,
        createdAt: now,
        edited: false,
        deleted: false,
        starred: false,
        deliveryStatus: 'delivered',
        readStatus: settings.privacy.readReceipts ? 'read' : 'delivered',
        reactions: [],
      };

      setMessages((prev) => [...prev, newMsg]);
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId ? { ...c, updatedAt: now, archived: false } : c
        )
      );

      // Simulated interactive reply when recipient is online & setting is enabled
      const conv = conversations.find((c) => c.id === conversationId);
      if (settings.chat.simulatedAutoReply && conv) {
        const partnerId = conv.participantIds.find((pid) => pid !== currentUserId && pid !== 'user-101');
        const partner = contacts.find((ct) => ct.id === partnerId);
        if (partner && partner.status === 'online') {
          if (settings.chat.showTypingIndicator) {
            setTypingMap((prev) => ({ ...prev, [conversationId]: partner.fullName }));
          }
          const timer = window.setTimeout(() => {
            setTypingMap((prev) => {
              const next = { ...prev };
              delete next[conversationId];
              return next;
            });
            const replyText =
              SIMULATED_REPLIES[Math.floor(Math.random() * SIMULATED_REPLIES.length)];
            const replyTime = new Date().toISOString();
            const simulatedMsg = {
              id: createId('msg'),
              conversationId,
              senderId: partner.id,
              senderName: partner.fullName,
              type: 'text',
              content: replyText,
              createdAt: replyTime,
              edited: false,
              deleted: false,
              starred: false,
              deliveryStatus: 'delivered',
              readStatus: 'read',
              reactions: [],
            };
            setMessages((prev) => [...prev, simulatedMsg]);
            setConversations((prev) =>
              prev.map((c) =>
                c.id === conversationId ? { ...c, updatedAt: replyTime } : c
              )
            );
          }, 1150);
          timersRef.current.push(timer);
        }
      }

      return newMsg;
    },
    [contacts, conversations, currentUserId, currentUserName, settings.chat, settings.privacy.readReceipts]
  );

  const editMessage = useCallback((messageId, newContent) => {
    const trimmed = String(newContent || '').trim();
    if (!trimmed) return false;
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId
          ? {
              ...m,
              content: trimmed,
              edited: true,
              editedAt: new Date().toISOString(),
            }
          : m
      )
    );
    return true;
  }, []);

  const deleteMessage = useCallback((messageId) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId
          ? {
              ...m,
              type: 'deleted',
              content: 'This message was deleted.',
              deleted: true,
              starred: false,
              reactions: [],
            }
          : m
      )
    );
  }, []);

  const forwardMessage = useCallback(
    (messageId, targetConversationId) => {
      const source = messages.find((m) => m.id === messageId);
      if (!source || source.deleted) return null;
      const now = new Date().toISOString();
      const forwarded = {
        id: createId('msg'),
        conversationId: targetConversationId,
        senderId: currentUserId,
        senderName: currentUserName,
        type: 'forwarded',
        forwardedFrom: source.senderName,
        content: source.content,
        createdAt: now,
        edited: false,
        deleted: false,
        starred: false,
        deliveryStatus: 'delivered',
        readStatus: 'read',
        reactions: [],
      };
      setMessages((prev) => [...prev, forwarded]);
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetConversationId ? { ...c, updatedAt: now, archived: false } : c
        )
      );
      return forwarded;
    },
    [currentUserId, currentUserName, messages]
  );

  const toggleStarMessage = useCallback((messageId) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, starred: !m.starred } : m))
    );
  }, []);

  const toggleReaction = useCallback((messageId, emoji) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== messageId) return m;
        const existing = (m.reactions || []).find((r) => r.emoji === emoji);
        let nextReactions;
        if (!existing) {
          nextReactions = [...(m.reactions || []), { emoji, count: 1, reactedByMe: true }];
        } else if (existing.reactedByMe) {
          const nextCount = existing.count - 1;
          nextReactions =
            nextCount <= 0
              ? m.reactions.filter((r) => r.emoji !== emoji)
              : m.reactions.map((r) =>
                  r.emoji === emoji ? { ...r, count: nextCount, reactedByMe: false } : r
                );
        } else {
          nextReactions = m.reactions.map((r) =>
            r.emoji === emoji ? { ...r, count: r.count + 1, reactedByMe: true } : r
          );
        }
        return { ...m, reactions: nextReactions };
      })
    );
  }, []);

  const toggleArchiveConversation = useCallback((conversationId) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              archived: !c.archived,
              archivedAt: !c.archived ? new Date().toISOString() : undefined,
            }
          : c
      )
    );
  }, []);

  const deleteConversationPermanently = useCallback((conversationId) => {
    setConversations((prev) => prev.filter((c) => c.id !== conversationId));
    setMessages((prev) => prev.filter((m) => m.conversationId !== conversationId));
  }, []);

  const startDirectConversation = useCallback(
    (contact) => {
      const existing = conversations.find(
        (c) => c.type === 'direct' && c.participantIds.includes(contact.id)
      );
      if (existing) {
        if (existing.archived) {
          setConversations((prev) =>
            prev.map((c) => (c.id === existing.id ? { ...c, archived: false } : c))
          );
        }
        return existing;
      }

      const now = new Date().toISOString();
      const newConv = {
        id: createId('conv'),
        type: 'direct',
        participantIds: [currentUserId, contact.id],
        name: contact.fullName,
        avatar: contact.avatar || defaultAvatar,
        unreadCount: 0,
        archived: false,
        updatedAt: now,
      };
      const welcomeMsg = {
        id: createId('msg'),
        conversationId: newConv.id,
        senderId: 'system',
        senderName: 'System',
        type: 'system',
        content: `Started a local conversation with ${contact.fullName}.`,
        createdAt: now,
        edited: false,
        deleted: false,
        starred: false,
        deliveryStatus: 'delivered',
        readStatus: 'read',
        reactions: [],
      };
      setConversations((prev) => [newConv, ...prev]);
      setMessages((prev) => [...prev, welcomeMsg]);
      return newConv;
    },
    [conversations, currentUserId]
  );

  const createGroupConversation = useCallback(
    ({ name, description, participantIds = [], avatar = defaultGroupAvatar }) => {
      const now = new Date().toISOString();
      const uniqueMembers = Array.from(new Set([currentUserId, ...participantIds]));
      const newGroup = {
        id: createId('conv-grp'),
        type: 'group',
        name: name.trim(),
        description: description.trim(),
        adminId: currentUserId,
        participantIds: uniqueMembers,
        avatar: avatar || defaultGroupAvatar,
        unreadCount: 0,
        archived: false,
        createdAt: now,
        updatedAt: now,
      };
      const initMsg = {
        id: createId('grp-msg'),
        conversationId: newGroup.id,
        senderId: 'system',
        senderName: 'System',
        type: 'system',
        content: `${currentUserName} created the group "${newGroup.name}".`,
        createdAt: now,
        edited: false,
        deleted: false,
        starred: false,
        deliveryStatus: 'delivered',
        readStatus: 'read',
        reactions: [],
      };
      setConversations((prev) => [newGroup, ...prev]);
      setMessages((prev) => [...prev, initMsg]);
      return newGroup;
    },
    [currentUserId, currentUserName]
  );

  const updateGroupDetails = useCallback((groupId, updates) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === groupId ? { ...c, ...updates } : c))
    );
  }, []);

  const addGroupParticipant = useCallback((groupId, userId, memberName) => {
    const now = new Date().toISOString();
    setConversations((prev) =>
      prev.map((c) =>
        c.id === groupId && !c.participantIds.includes(userId)
          ? { ...c, participantIds: [...c.participantIds, userId], updatedAt: now }
          : c
      )
    );
    setMessages((prev) => [
      ...prev,
      {
        id: createId('grp-msg'),
        conversationId: groupId,
        senderId: 'system',
        senderName: 'System',
        type: 'system',
        content: `${memberName} was added to the group.`,
        createdAt: now,
        edited: false,
        deleted: false,
        starred: false,
        deliveryStatus: 'delivered',
        readStatus: 'read',
        reactions: [],
      },
    ]);
  }, []);

  const removeGroupParticipant = useCallback((groupId, userId, memberName) => {
    const now = new Date().toISOString();
    setConversations((prev) =>
      prev.map((c) =>
        c.id === groupId
          ? { ...c, participantIds: c.participantIds.filter((id) => id !== userId), updatedAt: now }
          : c
      )
    );
    setMessages((prev) => [
      ...prev,
      {
        id: createId('grp-msg'),
        conversationId: groupId,
        senderId: 'system',
        senderName: 'System',
        type: 'system',
        content: `${memberName} was removed from the group.`,
        createdAt: now,
        edited: false,
        deleted: false,
        starred: false,
        deliveryStatus: 'delivered',
        readStatus: 'read',
        reactions: [],
      },
    ]);
  }, []);

  const leaveGroup = useCallback(
    (groupId) => {
      setConversations((prev) => prev.filter((c) => c.id !== groupId));
      setMessages((prev) => prev.filter((m) => m.conversationId !== groupId));
    },
    []
  );

  return (
    <ChatContext.Provider
      value={{
        conversations,
        activeConversations,
        archivedConversations,
        messages,
        starredMessages,
        totalUnreadMessages,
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
        createGroupConversation,
        updateGroupDetails,
        addGroupParticipant,
        removeGroupParticipant,
        leaveGroup,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within ChatProvider');
  return ctx;
}
