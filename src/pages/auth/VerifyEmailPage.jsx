import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, MailCheck, RefreshCw } from 'lucide-react';
import { Button, Input } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function VerifyEmailPage() {
  const { user, emailVerified, verifyEmail } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [code, setCode] = useState('482910');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    const res = verifyEmail(code);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    addToast({
      title: 'Email Verified (Demo)',
      message: 'Your simulated account verification is complete.',
      type: 'success',
    });
    navigate('/dashboard', { replace: true });
  };

  const handleResend = () => {
    addToast({
      title: 'Verification Code Refreshed',
      message: 'Simulated 6-digit demo code: 482910',
      type: 'info',
    });
  };

  return (
    <section className="auth-card" aria-labelledby="verify-heading">
      <h1 id="verify-heading">Verify Your Email</h1>
      <p className="auth-subtitle">
        Simulated verification step for {user?.email || 'your registered email address'}.
      </p>

      {emailVerified ? (
        <div className="instructions-box">
          <p className="flex-row">
            <CheckCircle2 size={18} aria-hidden="true" />
            <strong>Your email status is already verified.</strong>
          </p>
          <div className="form-actions">
            <Link to="/dashboard" className="btn-primary">
              Go to Dashboard
            </Link>
          </div>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="instructions-box" style={{ marginBottom: '1rem' }}>
            <p>
              <strong>Frontend Demo Hint:</strong> No real email is sent. Enter the sample code{' '}
              <code>482910</code> (or any 4–6 digit code) to verify your session.
            </p>
          </div>

          <Input
            id="verify-code"
            name="code"
            type="text"
            label="6-Digit Verification Code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            minLength={4}
            maxLength={8}
            error={error}
            required
          />

          <div className="form-actions">
            <Button type="submit" variant="primary">
              <MailCheck size={16} aria-hidden="true" /> Verify &amp; Continue
            </Button>
            <Button type="button" variant="secondary" onClick={handleResend}>
              <RefreshCw size={15} aria-hidden="true" /> Resend Code
            </Button>
          </div>
        </form>
      )}

      <nav className="auth-secondary-links" aria-label="Verification navigation">
        <ul>
          <li>
            <Link to="/login">Return to Login</Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default VerifyEmailPage;
