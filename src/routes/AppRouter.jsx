import { Link, Route, Routes } from 'react-router-dom';
import logo from '../assets/logo.svg';

function BootstrapPlaceholder() {
  return (
    <div id="react-bootstrap-page" className="page-auth">
      <header className="auth-header">
        <p className="brand-identity">
          <Link to="/" className="brand-link" aria-label="ChatConnect Home">
            <img src={logo} alt="ChatConnect logo" className="brand-logo" />
            <strong>ChatConnect</strong>
          </Link>
        </p>
        <nav aria-label="Initialization links">
          <ul>
            <li><a href="/landing.html">Static Landing Page</a></li>
            <li><a href="/pages/dashboard.html">Static Dashboard</a></li>
            <li><a href="/pages/chat.html">Static Chat Page</a></li>
          </ul>
        </nav>
      </header>

      <main className="auth-main">
        <section className="auth-card" aria-labelledby="init-heading">
          <h1 id="init-heading">ChatConnect React Foundation</h1>
          <p className="auth-subtitle">
            Vite + React + React Router initialization is complete with the Midnight Frost stylesheet architecture active.
          </p>
          <div className="instructions-box">
            <dl>
              <dt>Build Tool</dt>
              <dd>Vite (ES Modules + JSX)</dd>
              <dt>Design System</dt>
              <dd>Midnight Frost &mdash; Dark Navy &amp; Cyan Glassmorphism</dd>
              <dt>Status</dt>
              <dd><data value="online"><span aria-hidden="true">&#9679;</span> Ready for Page Conversion</data></dd>
            </dl>
          </div>
          <nav className="auth-secondary-links" aria-label="Static reference links">
            <ul>
              <li><a href="/landing.html">Open Preserved Static Landing Page</a></li>
              <li><Link to="/routes-check">Verify Fallback Router Route</Link></li>
            </ul>
          </nav>
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; <time dateTime="2026">2026</time> ChatConnect. React + Vite Initialization.</p>
      </footer>
    </div>
  );
}

function RouteFallbackPlaceholder() {
  return (
    <div id="react-fallback-page" className="page-error">
      <header className="auth-header">
        <p className="brand-identity">
          <Link to="/" className="brand-link" aria-label="ChatConnect Home">
            <img src={logo} alt="ChatConnect logo" className="brand-logo" />
            <strong>ChatConnect</strong>
          </Link>
        </p>
      </header>

      <main className="error-main">
        <section id="not-found-section" aria-labelledby="route-fallback-heading">
          <h1 id="route-fallback-heading">Route Not Configured Yet</h1>
          <p>
            React Router is active. Full application routes will be wired during the page conversion phase.
          </p>
          <nav aria-label="Recovery navigation">
            <ul>
              <li><Link to="/">Return to React Entry</Link></li>
              <li><a href="/landing.html">View Static Landing Page</a></li>
            </ul>
          </nav>
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; <time dateTime="2026">2026</time> ChatConnect.</p>
      </footer>
    </div>
  );
}

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<BootstrapPlaceholder />} />
      <Route path="*" element={<RouteFallbackPlaceholder />} />
    </Routes>
  );
}

export default AppRouter;
