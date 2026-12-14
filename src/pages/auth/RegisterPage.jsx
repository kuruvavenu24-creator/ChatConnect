import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { PasswordField } from '../../components/auth/PasswordField';
import { Button, Input } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  isValidEmail,
  isValidUsername,
  passwordsMatch,
} from '../../utils/validators';

export function RegisterPage() {
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '', form: '' }));
  };

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Full name must be at least 2 characters.';
    }
    if (!isValidUsername(form.username)) {
      next.username = 'Username must be 3–24 characters (letters, numbers, periods, underscores).';
    }
    if (!isValidEmail(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters long.';
    }
    if (!passwordsMatch(form.password, form.confirmPassword)) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!form.acceptTerms) {
      next.acceptTerms = 'Please accept the demo terms to continue.';
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const result = register({
        fullName: form.fullName,
        username: form.username,
        email: form.email,
        password: form.password,
        rememberMe: true,
      });
      setSubmitting(false);

      if (!result.ok) {
        setErrors({ form: result.error });
        return;
      }

      addToast({
        title: 'Local Profile Created',
        message: 'Complete the simulated email verification step to finish setup.',
        type: 'success',
      });
      navigate('/verify-email');
    }, 300);
  };

  return (
    <section className="auth-card" aria-labelledby="register-heading">
      <h1 id="register-heading">Create Your ChatConnect Account</h1>
      <p className="auth-subtitle">
        Stored locally in your browser for interactive frontend testing.
      </p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Profile Details</legend>

          {errors.form && (
            <p className="field-error-text" role="alert" style={{ marginBottom: '0.85rem' }}>
              {errors.form}
            </p>
          )}

          <Input
            id="reg-fullname"
            name="fullName"
            type="text"
            label="Full Name"
            value={form.fullName}
            onChange={handleChange('fullName')}
            placeholder="e.g. Rohan Mehta"
            minLength={2}
            maxLength={60}
            error={errors.fullName}
            required
          />

          <Input
            id="reg-username"
            name="username"
            type="text"
            label="Username"
            value={form.username}
            onChange={handleChange('username')}
            placeholder="e.g. rohan.mehta"
            minLength={3}
            maxLength={24}
            hint="Letters, numbers, dots, or underscores."
            error={errors.username}
            required
          />

          <Input
            id="reg-email"
            name="email"
            type="email"
            label="Email Address"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="rohan@chatconnect.demo"
            error={errors.email}
            required
          />
        </fieldset>

        <fieldset>
          <legend>Password Setup</legend>

          <PasswordField
            id="reg-password"
            name="password"
            label="Password"
            value={form.password}
            onChange={handleChange('password')}
            autoComplete="new-password"
            placeholder="Minimum 8 characters"
            error={errors.password}
            showStrength
          />

          <PasswordField
            id="reg-confirm"
            name="confirmPassword"
            label="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange('confirmPassword')}
            autoComplete="new-password"
            placeholder="Re-enter password"
            error={errors.confirmPassword}
          />

          <div className="form-checkbox">
            <input
              id="reg-terms"
              type="checkbox"
              checked={form.acceptTerms}
              onChange={handleChange('acceptTerms')}
            />
            <label htmlFor="reg-terms">
              I understand this frontend saves account data in local browser storage for demonstration only.
            </label>
          </div>
          {errors.acceptTerms && (
            <small className="field-error-text" role="alert">
              {errors.acceptTerms}
            </small>
          )}
        </fieldset>

        <div className="form-actions">
          <Button type="submit" variant="primary" disabled={submitting}>
            <UserPlus size={16} aria-hidden="true" />
            {submitting ? 'Creating Account…' : 'Create Account'}
          </Button>
        </div>
      </form>

      <nav className="auth-secondary-links" aria-label="Registration links">
        <ul>
          <li>
            <Link to="/login">Already have an account? Sign in</Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default RegisterPage;
