import { Forward } from 'lucide-react';
import { Avatar, Button, EmptyState, Modal } from '../common';

export function ForwardModal({
  isOpen,
  message,
  conversations = [],
  onClose,
  onForwardToConversation,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Forward Message"
      subtitle="Select a destination conversation or group channel."
      size="sm"
    >
      {message && (
        <blockquote style={{ marginBottom: '1rem' }}>
          <p>{message.content}</p>
        </blockquote>
      )}

      {conversations.length === 0 ? (
        <EmptyState
          title="No available destinations"
          description="Create or restore a conversation first to forward messages."
        />
      ) : (
        <ul className="conversation-list">
          {conversations.map((conv) => (
            <li key={conv.id} className="conversation-item">
              <div className="flex-between">
                <div className="flex-row">
                  <Avatar
                    src={conv.avatar}
                    alt={conv.name}
                    variant={conv.type === 'group' ? 'group' : 'user'}
                    size="sm"
                  />
                  <div>
                    <strong>{conv.name}</strong>
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                      {conv.type === 'group'
                        ? `${conv.participantIds?.length || 0} members`
                        : 'Direct thread'}
                    </div>
                  </div>
                </div>
                <Button
                  variant="primary"
                  onClick={() => onForwardToConversation?.(message.id, conv)}
                >
                  <Forward size={14} aria-hidden="true" /> Send
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}
