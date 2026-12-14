import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Info, LogIn, Sparkles } from 'lucide-react';
import { PasswordField } from '../../components/auth/PasswordField';
import { Button, Input } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function LoginPage() {
  const { login, loginAsDemo, demoUsers } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/dashboard';

  const [identifier, setIdentifier] = useState('aarav@chatconnect.demo');
  const [password, setPassword] = useState('Demo@1234');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (!identifier.trim() || !password) {
      setError('Please enter your email or username and password.');
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const result = login({ identifier, password, rememberMe });
      setSubmitting(false);

      if (!result.ok) {
        setError(result.error);
        return;
      }

      addToast({
        title: 'Welcome back',
        message: `Signed in locally as ${result.user.fullName}.`,
        type: 'success',
      });
      navigate(redirectTarget, { replace: true });
    }, 280);
  };

  const handleQuickDemo = (userId) => {
    const logged = loginAsDemo(userId, rememberMe);
    addToast({
      title: 'Demo Account Selected',
      message: `Switched to ${logged.fullName}.`,
      type: 'info',
    });
    navigate(redirectTarget, { replace: true });
  };

  return (
    <section className="auth-card" aria-labelledby="login-heading">
      <h1 id="login-heading">Sign In to ChatConnect</h1>
      <p className="auth-subtitle">
        Access your simulated workspace across browser sessions.
      </p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Account Credentials</legend>

          {error && (
            <p className="field-error-text" role="alert" style={{ marginBottom: '0.85rem' }}>
              {error}
            </p>
          )}

          <Input
            id="login-identifier"
            name="identifier"
            type="text"
            label="Email or Username"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            placeholder="aarav@chatconnect.demo or aarav.sharma"
            autoComplete="username"
            required
          />

          <PasswordField
            id="login-password"
            name="password"
            label="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            placeholder="Enter password"
          />

          <div className="form-checkbox">
            <input
              id="login-remember"
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <label htmlFor="login-remember">
              Remember my session on this browser (uses LocalStorage instead of SessionStorage)
            </label>
          </div>
        </fieldset>

        <div className="form-actions">
          <Button type="submit" variant="primary" disabled={submitting}>
            <LogIn size={16} aria-hidden="true" />
            {submitting ? 'Signing In…' : 'Sign In'}
          </Button>
        </div>
      </form>

      <div className="demo-accounts-box" aria-label="Demo accounts">
        <p className="flex-row" style={{ marginBottom: '0.45rem' }}>
          <Info size={15} aria-hidden="true" />
          <strong>Frontend Demo Accounts</strong>
        </p>
        <small className="text-muted" style={{ display: 'block', marginBottom: '0.75rem' }}>
          Simulated authentication for UI evaluation — not server-backed security. Password for preset accounts: <code>Demo@1234</code>
        </small>
        <div className="flex-row">
          {demoUsers.slice(0, 2).map((demo) => (
            <Button
              key={demo.id}
              variant="secondary"
              onClick={() => handleQuickDemo(demo.id)}
            >
              <Sparkles size={14} aria-hidden="true" /> Try as {demo.fullName}
            </Button>
          ))}
        </div>
      </div>

      <nav className="auth-secondary-links" aria-label="Login alternatives">
        <ul>
          <li>
            <Link to="/forgot-password">Forgot your password?</Link>
          </li>
          <li>
            <Link to="/register">Need an account? Create one</Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default LoginPage;
