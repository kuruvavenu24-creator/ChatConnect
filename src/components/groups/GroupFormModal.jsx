import { useEffect, useState } from 'react';
import defaultGroupAvatar from '../../assets/default-group.svg';
import { Avatar, Button, Input, Modal } from '../common';

export function GroupFormModal({
  isOpen,
  initialGroup = null,
  contacts = [],
  onClose,
  onSave,
}) {
  const isEditing = Boolean(initialGroup);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [avatar, setAvatar] = useState(defaultGroupAvatar);
  const [selectedIds, setSelectedIds] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(initialGroup?.name || '');
      setDescription(initialGroup?.description || '');
      setAvatar(initialGroup?.avatar || defaultGroupAvatar);
      setSelectedIds(initialGroup?.participantIds || []);
      setError('');
    }
  }, [initialGroup, isOpen]);

  const toggleParticipant = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAvatarUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError('Group name must be at least 2 characters.');
      return;
    }
    onSave?.({
      name: name.trim(),
      description: description.trim() || 'Collaborative ChatConnect group workspace.',
      avatar,
      participantIds: selectedIds,
    });
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? `Edit Group: ${initialGroup.name}` : 'Create Group Channel'}
      subtitle="Saved persistently in your browser workspace."
      size="md"
    >
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <p className="field-error-text" role="alert" style={{ marginBottom: '0.75rem' }}>
            {error}
          </p>
        )}

        <div className="flex-row" style={{ marginBottom: '1rem' }}>
          <Avatar src={avatar} alt="Group avatar preview" variant="group" size="md" />
          <div className="form-field" style={{ margin: 0, flex: 1 }}>
            <label htmlFor="group-avatar-upload">Group Icon (optional local preview)</label>
            <input
              id="group-avatar-upload"
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
            />
          </div>
        </div>

        <Input
          id="group-name-input"
          label="Group Name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError('');
          }}
          placeholder="e.g. Sprint 4 Frontend Sync"
          maxLength={60}
          required
        />

        <Input
          id="group-description-input"
          as="textarea"
          label="Group Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Purpose, sprint focus, or guidelines for members…"
          maxLength={240}
        />

        {!isEditing && (
          <fieldset>
            <legend>Select Initial Participants</legend>
            <div className="stack-sm" style={{ maxHeight: '180px', overflowY: 'auto' }}>
              {contacts.map((contact) => (
                <label key={contact.id} className="form-checkbox" style={{ marginBottom: '0.25rem' }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(contact.id)}
                    onChange={() => toggleParticipant(contact.id)}
                  />
                  <span>
                    {contact.fullName} <small className="text-muted">(@{contact.username})</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {isEditing ? 'Save Changes' : 'Create Group'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
