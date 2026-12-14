import { useEffect, useState } from 'react';
import { Button, Input, Modal } from '../common';
import { isValidEmail, isValidUsername } from '../../utils/validators';

export function ContactFormModal({
  isOpen,
  initialContact = null,
  onClose,
  onSave,
}) {
  const isEditing = Boolean(initialContact);

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    role: '',
    about: '',
    status: 'online',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm({
        fullName: initialContact?.fullName || '',
        username: initialContact?.username || '',
        email: initialContact?.email || '',
        role: initialContact?.role || '',
        about: initialContact?.about || '',
        status: initialContact?.status || 'online',
      });
      setErrors({});
    }
  }, [initialContact, isOpen]);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: '', form: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Full name must be at least 2 characters.';
    }
    if (!isValidUsername(form.username)) {
      next.username = 'Username must be 3–24 valid characters.';
    }
    if (!isValidEmail(form.email)) {
      next.email = 'Enter a valid email address.';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    const result = onSave?.(form);
    if (result && result.ok === false) {
      setErrors({ form: result.error });
      return;
    }
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? `Edit Contact: ${initialContact.fullName}` : 'Add New Contact'}
      subtitle="Saved directly in local browser storage."
      size="md"
    >
      <form onSubmit={handleSubmit} noValidate>
        {errors.form && (
          <p className="field-error-text" role="alert" style={{ marginBottom: '0.75rem' }}>
            {errors.form}
          </p>
        )}

        <Input
          id="contact-full-name"
          label="Full Name"
          value={form.fullName}
          onChange={handleChange('fullName')}
          placeholder="e.g. Maya Kapoor"
          error={errors.fullName}
          required
        />

        <Input
          id="contact-username"
          label="Username"
          value={form.username}
          onChange={handleChange('username')}
          placeholder="e.g. mayakapoor"
          error={errors.username}
          required
        />

        <Input
          id="contact-email"
          type="email"
          label="Email Address"
          value={form.email}
          onChange={handleChange('email')}
          placeholder="maya.kapoor@example.com"
          error={errors.email}
          required
        />

        <Input
          id="contact-role"
          label="Role / Title"
          value={form.role}
          onChange={handleChange('role')}
          placeholder="e.g. Frontend Developer"
        />

        <Input
          id="contact-status"
          as="select"
          label="Availability Status"
          value={form.status}
          onChange={handleChange('status')}
        >
          <option value="online">Online</option>
          <option value="away">Away</option>
          <option value="busy">Busy</option>
          <option value="offline">Offline</option>
        </Input>

        <Input
          id="contact-about"
          as="textarea"
          label="About / Notes"
          value={form.about}
          onChange={handleChange('about')}
          placeholder="Short collaborator bio or project notes…"
          maxLength={240}
        />

        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {isEditing ? 'Save Contact' : 'Add Contact'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
