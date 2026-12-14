import { Mail, MessageSquarePlus, Pencil, Star, UserCheck } from 'lucide-react';
import { Avatar, Button, Modal, StatusBadge } from '../common';
import { formatRelativeDateTime } from '../../utils/formatTime';

export function ContactPreviewModal({
  contact,
  onClose,
  onStartChat,
  onEdit,
  onToggleFavorite,
}) {
  return (
    <Modal
      isOpen={Boolean(contact)}
      onClose={onClose}
      title={contact ? contact.fullName : 'Contact Details'}
      subtitle={contact ? `@${contact.username}` : ''}
      size="sm"
      footer={
        contact && (
          <>
            <Button variant="secondary" onClick={() => onEdit?.(contact)}>
              <Pencil size={15} aria-hidden="true" /> Edit
            </Button>
            <Button variant="primary" onClick={() => onStartChat?.(contact)}>
              <MessageSquarePlus size={15} aria-hidden="true" /> Start Chat
            </Button>
          </>
        )
      }
    >
      {contact && (
        <div className="stack-md">
          <div className="flex-row">
            <Avatar src={contact.avatar} alt={contact.fullName} size="lg" status={contact.status} />
            <div className="stack-sm">
              <StatusBadge status={contact.status} />
              <small className="text-muted">
                Last seen: {contact.lastSeen ? formatRelativeDateTime(contact.lastSeen) : 'Recently'}
              </small>
              <Button
                variant="ghost"
                onClick={() => onToggleFavorite?.(contact.id)}
                style={{ justifyContent: 'flex-start', paddingLeft: 0 }}
              >
                <Star
                  size={15}
                  fill={contact.favorite ? '#F59E0B' : 'none'}
                  color={contact.favorite ? '#F59E0B' : 'currentColor'}
                  aria-hidden="true"
                />
                <span>{contact.favorite ? 'Favorited Contact' : 'Add to Favorites'}</span>
              </Button>
            </div>
          </div>

          <dl>
            <dt>
              <UserCheck size={14} aria-hidden="true" /> Role
            </dt>
            <dd>{contact.role || 'Team Contact'}</dd>
            <dt>
              <Mail size={14} aria-hidden="true" /> Email
            </dt>
            <dd>{contact.email}</dd>
            <dt>About</dt>
            <dd>{contact.about || 'No bio added yet.'}</dd>
          </dl>
        </div>
      )}
    </Modal>
  );
}
