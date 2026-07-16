import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../theme/ThemeContext';
import { NAV_LINKS } from '../lib/content';
import styles from './Nav.module.css';

function SunIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z" />
    </svg>
  );
}
function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.9c-2.78.62-3.37-1.2-3.37-1.2-.46-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.4 9.4 0 015 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.6.69.49A10.02 10.02 0 0022 12.25C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isDark = theme === 'dark';
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.brand} onClick={closeMenu}>
        <span className={styles.logoMark}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4">
            <path d="M3 17l5-6 4 4 6-8" />
          </svg>
        </span>
        <span className={styles.wordmark}>Metriquee</span>
      </Link>

      <div className={styles.links}>
        {NAV_LINKS.map((l) => (
          <Link key={l.to} to={l.to} className={`${styles.link} ${pathname === l.to ? styles.linkActive : ''}`}>
            {l.label}
          </Link>
        ))}
      </div>

      <div className={styles.actions}>
        <button onClick={toggleTheme} title="Toggle theme" className={styles.iconBtn} aria-label="Toggle theme">
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
        <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.ghLink}>
          <GitHubIcon />
          GitHub
        </a>
        <button onClick={() => {}} className={styles.btnSecondary}>
          View demo
        </button>
        <button onClick={() => navigate('/docs')} className={styles.btnPrimary}>
          Start self-hosting
        </button>
      </div>

      <button
        className={styles.menuBtn}
        aria-label="Menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((o) => !o)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`${styles.mLink} ${pathname === l.to ? styles.linkActive : ''}`}
              onClick={closeMenu}
            >
              {l.label}
            </Link>
          ))}
          <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.mLink} onClick={closeMenu}>
            GitHub
          </a>
          <button
            className={styles.btnPrimary}
            style={{ marginTop: 4 }}
            onClick={() => {
              closeMenu();
              navigate('/docs');
            }}
          >
            Start self-hosting
          </button>
        </div>
      )}
    </nav>
  );
}
