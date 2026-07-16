import { LOGOS } from '../lib/content';
import styles from './Marquee.module.css';

/** Trust band — an infinitely scrolling row of customer logos. */
export default function Marquee() {
  const loop = [...LOGOS, ...LOGOS];
  return (
    <section className={styles.band}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.label}>Running in production at teams like</span>
        <div className={styles.track}>
          <div className={styles.scroll}>
            {loop.map((g, i) => (
              <span key={i} className={styles.logo}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d={g.icon} />
                </svg>
                {g.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
