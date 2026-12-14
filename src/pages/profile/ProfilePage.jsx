import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, RotateCcw, Save, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import defaultAvatar from '../../assets/default-avatar.svg';
import { Avatar, Badge, Button, Input, StatusBadge } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatFullTimestamp } from '../../utils/formatTime';
import { isValidEmail, isValidUsername } from '../../utils/validators';

export function ProfilePage() {
  const { user, emailVerified, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    role: '',
    status: 'online',
    about: '',
    avatar: defaultAvatar,
  });
  const [errors, setErrors] = useState({});

  const resetFormFromUser = () => {
    if (!user) return;
    setForm({
      fullName: user.fullName || '',
      username: user.username || '',
      email: user.email || '',
      role: user.role || '',
      status: user.status || 'online',
      about: user.about || '',
      avatar: user.avatar || defaultAvatar,
    });
    setErrors({});
  };

  useEffect(() => {
    resetFormFromUser();
  }, [user]);

  const handleAvatarUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      addToast({
        title: 'File Too Large',
        message: 'Please select an image smaller than 1 MB for browser storage.',
        type: 'warning',
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, avatar: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Display name must be at least 2 characters.';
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

    updateProfile({
      fullName: form.fullName.trim(),
      username: form.username.trim().replace(/^@/, '').toLowerCase(),
      email: form.email.trim().toLowerCase(),
      role: form.role.trim(),
      status: form.status,
      about: form.about.trim(),
      avatar: form.avatar,
    });
    addToast({
      title: 'Profile Updated',
      message: 'Your local profile changes were saved to browser storage.',
      type: 'success',
    });
  };

  return (
    <>
      <section className="page-intro" aria-labelledby="profile-page-heading">
        <div className="flex-between">
          <div>
            <h1 id="profile-page-heading">User Profile</h1>
            <p className="text-muted">
              Update your avatar preview, contact information, status indicator, and workspace bio.
            </p>
          </div>
          <Link to="/settings" className="btn-secondary">
            Workspace Settings
          </Link>
        </div>
      </section>

      <section className="profile-overview" aria-labelledby="profile-overview-heading">
        <h2 id="profile-overview-heading">Account Summary</h2>
        <figure>
          <Avatar src={form.avatar} alt={form.fullName || 'Avatar preview'} size="lg" status={form.status} />
          <figcaption style={{ marginTop: '0.6rem' }}>
            <StatusBadge status={form.status} />
          </figcaption>
        </figure>

        <div className="stack-sm">
          <div className="flex-row">
            <h3 style={{ margin: 0 }}>{user?.fullName}</h3>
            {emailVerified ? (
              <Badge tone="success">
                <CheckCircle2 size={12} aria-hidden="true" /> Verified Demo Account
              </Badge>
            ) : (
              <Link to="/verify-email" className="ui-badge ui-badge-warning">
                Pending Email Verification
              </Link>
            )}
          </div>
          <dl>
            <dt>Username</dt>
            <dd>@{user?.username}</dd>
            <dt>Email</dt>
            <dd>{user?.email}</dd>
            <dt>
              <Calendar size={13} aria-hidden="true" /> Member Since
            </dt>
            <dd>{user?.createdAt ? formatFullTimestamp(user.createdAt) : 'Demo Workspace'}</dd>
          </dl>
        </div>
      </section>

      <section aria-labelledby="edit-profile-heading">
        <h2 id="edit-profile-heading">Edit Profile Details</h2>
        <form onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Avatar Preview</legend>
            <div className="flex-row">
              <Avatar src={form.avatar} alt="Selected avatar preview" size="md" status={form.status} />
              <div className="form-field" style={{ flex: 1, margin: 0 }}>
                <label htmlFor="profile-avatar-upload">
                  <Upload size={14} aria-hidden="true" /> Upload Local Image (PNG/JPG/SVG &lt; 1 MB)
                </label>
                <input
                  id="profile-avatar-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                />
              </div>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setForm((prev) => ({ ...prev, avatar: defaultAvatar }))}
              >
                Reset Avatar
              </Button>
            </div>
          </fieldset>

          <fieldset>
            <legend>Identity &amp; Presence</legend>
            <Input
              id="profile-full-name"
              label="Display Name"
              value={form.fullName}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, fullName: event.target.value }));
                setErrors((prev) => ({ ...prev, fullName: '' }));
              }}
              error={errors.fullName}
              required
            />

            <Input
              id="profile-username"
              label="Username"
              value={form.username}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, username: event.target.value }));
                setErrors((prev) => ({ ...prev, username: '' }));
              }}
              error={errors.username}
              required
            />

            <Input
              id="profile-email"
              type="email"
              label="Email Address"
              value={form.email}
              onChange={(event) => {
                setForm((prev) => ({ ...prev, email: event.target.value }));
                setErrors((prev) => ({ ...prev, email: '' }));
              }}
              error={errors.email}
              required
            />

            <Input
              id="profile-role"
              label="Role / Job Title"
              value={form.role}
              onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
            />

            <Input
              id="profile-status"
              as="select"
              label="Availability Status"
              value={form.status}
              onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
            >
              <option value="online">Online</option>
              <option value="away">Away</option>
              <option value="busy">Busy</option>
              <option value="offline">Offline</option>
            </Input>

            <Input
              id="profile-about"
              as="textarea"
              label="About / Bio"
              value={form.about}
              onChange={(event) => setForm((prev) => ({ ...prev, about: event.target.value }))}
              maxLength={300}
            />
          </fieldset>

          <div className="form-actions">
            <Button type="submit" variant="primary">
              <Save size={16} aria-hidden="true" /> Save Profile Changes
            </Button>
            <Button type="button" variant="secondary" onClick={resetFormFromUser}>
              <RotateCcw size={15} aria-hidden="true" /> Cancel Changes
            </Button>
          </div>
        </form>
      </section>
    </>
  );
}

export default ProfilePage;
