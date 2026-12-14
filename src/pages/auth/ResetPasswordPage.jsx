import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { PasswordField } from '../../components/auth/PasswordField';
import { Button, Input } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, passwordsMatch } from '../../utils/validators';

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const initialEmail = searchParams.get('email') || 'alex.morgan@example.com';

  const { resetPasswordByEmail } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState(initialEmail);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid account email.';
    }
    if (newPassword.length < 8) {
      nextErrors.newPassword = 'New password must be at least 8 characters.';
    }
    if (!passwordsMatch(newPassword, confirmPassword)) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const res = resetPasswordByEmail(email, newPassword);
    if (!res.ok) {
      setErrors({ form: res.error });
      return;
    }

    addToast({
      title: 'Demo Password Updated',
      message: 'You can now sign in with your updated local demo password.',
      type: 'success',
    });
    navigate('/login');
  };

  return (
    <section className="auth-card" aria-labelledby="reset-heading">
      <h1 id="reset-heading">Reset Password</h1>
      <p className="auth-subtitle">
        Update the password stored for your simulated ChatConnect profile.
      </p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>New Credentials</legend>

          {errors.form && (
            <p className="field-error-text" role="alert" style={{ marginBottom: '0.85rem' }}>
              {errors.form}
            </p>
          )}

          <Input
            id="reset-email"
            type="email"
            label="Account Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={errors.email}
            required
          />

          <PasswordField
            id="reset-new-password"
            label="New Password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            autoComplete="new-password"
            error={errors.newPassword}
            showStrength
          />

          <PasswordField
            id="reset-confirm-password"
            label="Confirm New Password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            autoComplete="new-password"
            error={errors.confirmPassword}
          />
        </fieldset>

        <div className="form-actions">
          <Button type="submit" variant="primary">
            <ShieldCheck size={16} aria-hidden="true" /> Update Password
          </Button>
        </div>
      </form>

      <nav className="auth-secondary-links" aria-label="Reset links">
        <ul>
          <li>
            <Link to="/login">Back to Login</Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default ResetPasswordPage;
