import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';
import { Footer } from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';

export function PublicLayout() {
  const { isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="page-landing">
      <header className="site-header">
        <p className="brand-identity">
          <Link to="/" className="brand-link">
            <img src={logoSvg} alt="" className="brand-logo" width="34" height="34" />
            <span>ChatConnect</span>
          </Link>
        </p>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle site navigation"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>

        <nav className={`public-nav ${mobileMenuOpen ? 'public-nav-open' : ''}`.trim()} aria-label="Public navigation">
          <ul>
            <li>
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
            </li>
            <li>
              <a href="#preview" onClick={() => setMobileMenuOpen(false)}>
                Preview
              </a>
            </li>
            <li>
              <a href="#security" onClick={() => setMobileMenuOpen(false)}>
                Security
              </a>
            </li>
            <li>
              <NavLink to="/help" onClick={() => setMobileMenuOpen(false)}>
                Support
              </NavLink>
            </li>
            {isAuthenticated ? (
              <li>
                <NavLink to="/dashboard" className="cta-primary" onClick={() => setMobileMenuOpen(false)}>
                  Open Dashboard
                </NavLink>
              </li>
            ) : (
              <>
                <li>
                  <NavLink to="/login" onClick={() => setMobileMenuOpen(false)}>
                    Login
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/register" className="cta-primary" onClick={() => setMobileMenuOpen(false)}>
                    Get Started
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </nav>
      </header>

      <main className="landing-main">
        <Outlet />
      </main>

      <Footer variant="public" />
    </div>
  );
}
