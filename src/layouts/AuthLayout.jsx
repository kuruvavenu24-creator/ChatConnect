import { Link, Outlet, useLocation } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';
import { Footer } from '../components/layout/Footer';

export function AuthLayout({ pageClass = '' }) {
  const location = useLocation();
  const routeClass = location.pathname === '/register' ? 'page-register' : '';

  return (
    <div className={`page-auth ${routeClass} ${pageClass}`.trim()}>
      <header className="auth-header">
        <p className="brand-identity">
          <Link to="/" className="brand-link">
            <img src={logoSvg} alt="" className="brand-logo" width="34" height="34" />
            <span>ChatConnect</span>
          </Link>
        </p>
        <nav aria-label="Authentication navigation">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
            <li>
              <Link to="/help">Help</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main className="auth-main">
        <Outlet />
      </main>

      <Footer variant="public" />
    </div>
  );
}
