import { Link, useNavigate } from 'react-router-dom';
import { LogOut, RotateCcw } from 'lucide-react';
import { Button } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function LogoutPage() {
  const { isAuthenticated, user, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleConfirmLogout = () => {
    logout();
    addToast({
      title: 'Signed Out',
      message: 'Your browser session has been cleared.',
      type: 'info',
    });
  };

  if (isAuthenticated) {
    return (
      <section className="auth-card" aria-labelledby="logout-confirm-heading">
        <h1 id="logout-confirm-heading">Sign Out of ChatConnect?</h1>
        <p className="auth-subtitle">
          Currently signed in locally as <strong>{user?.fullName}</strong> (@{user?.username}). Your messages, contacts, and settings remain saved in LocalStorage.
        </p>

        <div className="form-actions">
          <Button variant="danger" onClick={handleConfirmLogout}>
            <LogOut size={16} aria-hidden="true" /> Confirm Sign Out
          </Button>
          <Button variant="secondary" onClick={() => navigate(-1)}>
            <RotateCcw size={16} aria-hidden="true" /> Stay Signed In
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="auth-card" aria-labelledby="logout-done-heading">
      <h1 id="logout-done-heading">You Are Signed Out</h1>
      <p className="auth-subtitle">
        Your active session was cleared safely from browser storage.
      </p>

      <div className="form-actions">
        <Link to="/login" className="btn-primary">
          Sign In Again
        </Link>
        <Link to="/" className="btn-secondary">
          Return to Homepage
        </Link>
      </div>
    </section>
  );
}

export default LogoutPage;
