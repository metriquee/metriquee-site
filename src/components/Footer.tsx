import { Link } from 'react-router-dom';
import { FOOTER_COLS } from '../lib/content';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.brand}>
            <span className={styles.logoMark}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4">
                <path d="M3 17l5-6 4 4 6-8" />
              </svg>
            </span>
            <span className={styles.wordmark}>Metriquee</span>
          </div>
          <p className={styles.blurb}>
            Self-hosted observability for backend teams. Your data, your infrastructure, your dashboard.
          </p>
        </div>

        {FOOTER_COLS.map((col) => (
          <div key={col.title}>
            <div className={styles.colTitle}>{col.title}</div>
            <div className={styles.colLinks}>
              {col.links.map((lk, i) => (
                <Link key={`${lk.label}-${i}`} to={lk.to} className={styles.link}>
                  {lk.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={`container ${styles.bottom}`}>
        <span className={styles.fine}>© 2026 Metriquee · Apache-2.0 core</span>
        <span className={styles.fine}>Built for teams who read their own logs.</span>
      </div>
    </footer>
  );
}
