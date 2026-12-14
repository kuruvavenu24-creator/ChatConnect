import { Link } from 'react-router-dom';
import { ArrowLeft, Home, LayoutDashboard } from 'lucide-react';
import { Badge } from '../../components/common';
import { useAuth } from '../../context/AuthContext';

export function ErrorView({
  code,
  icon: Icon,
  title,
  description,
  extraAction = null,
}) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="page-error">
      <main className="error-main">
        <section aria-labelledby="error-heading">
          {code && <Badge tone="danger">{code}</Badge>}
          {Icon && (
            <div className="empty-state-icon" style={{ margin: '1rem auto' }} aria-hidden="true">
              <Icon size={28} />
            </div>
          )}
          <h1 id="error-heading">{title}</h1>
          <p className="text-muted">{description}</p>

          <nav aria-label="Error recovery navigation" style={{ marginTop: '1.5rem' }}>
            <ul>
              {isAuthenticated && (
                <li>
                  <Link to="/dashboard" className="cta-primary">
                    <LayoutDashboard size={15} aria-hidden="true" /> Return to Dashboard
                  </Link>
                </li>
              )}
              <li>
                <Link to="/" className={isAuthenticated ? 'cta-secondary' : 'cta-primary'}>
                  <Home size={15} aria-hidden="true" /> Homepage
                </Link>
              </li>
              <li>
                <Link to="/help" className="cta-secondary">
                  <ArrowLeft size={15} aria-hidden="true" /> Help Center
                </Link>
              </li>
              {extraAction && <li>{extraAction}</li>}
            </ul>
          </nav>
        </section>
      </main>
    </div>
  );
}

export default ErrorView;
