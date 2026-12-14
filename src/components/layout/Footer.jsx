import { Link } from 'react-router-dom';

export function Footer({ variant = 'app' }) {
  return (
    <footer className="site-footer">
      <p>
        &copy; {new Date().getFullYear()} ChatConnect &mdash; Frontend Simulation Architecture (Midnight Frost Theme).
      </p>
      <nav aria-label="Footer navigation">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/help">Help Center</Link>
          </li>
          {variant === 'public' ? (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/settings">Settings</Link>
              </li>
              <li>
                <Link to="/profile">Profile</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </footer>
  );
}
