import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Mail } from 'lucide-react';
import { Button, Input } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { isValidEmail } from '../../utils/validators';

export function ForgotPasswordPage() {
  const { demoUsers } = useAuth();
  const [email, setEmail] = useState('alex.morgan@example.com');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    const exists = demoUsers.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!exists) {
      setError('No local demo account matched that email. Try alex.morgan@example.com.');
      return;
    }
    setSubmittedEmail(email.trim().toLowerCase());
  };

  return (
    <section className="auth-card" aria-labelledby="forgot-heading">
      <h1 id="forgot-heading">Recover Password</h1>
      <p className="auth-subtitle">
        Simulated password recovery request for local demo profiles.
      </p>

      {submittedEmail ? (
        <div className="instructions-box">
          <p className="flex-row">
            <Mail size={18} aria-hidden="true" />
            <strong>Recovery Simulation Ready</strong>
          </p>
          <p>
            In a production backend this would email a signed token to <strong>{submittedEmail}</strong>. Proceed directly to the simulated reset form below:
          </p>
          <div className="form-actions">
            <Link
              to={`/reset-password?email=${encodeURIComponent(submittedEmail)}`}
              className="btn-primary"
            >
              Continue to Reset Password
            </Link>
          </div>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="instructions-box" style={{ marginBottom: '1rem' }}>
            <p>
              Enter the registered email for your local account to preview the recovery workflow.
            </p>
          </div>

          <Input
            id="forgot-email"
            name="email"
            type="email"
            label="Registered Email Address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="alex.morgan@example.com"
            error={error}
            required
          />

          <div className="form-actions">
            <Button type="submit" variant="primary">
              <KeyRound size={16} aria-hidden="true" /> Send Recovery Link
            </Button>
          </div>
        </form>
      )}

      <nav className="auth-secondary-links" aria-label="Password recovery links">
        <ul>
          <li>
            <Link to="/login">Back to Login</Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default ForgotPasswordPage;
