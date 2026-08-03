import type { CSSProperties } from 'react';
import ScreenFrame from './ScreenFrame';
import type { FeatureRowMeta } from '../lib/content';
import styles from './FeatureRow.module.css';

export default function FeatureRow({ row }: { row: FeatureRowMeta }) {
  const accentVar = { '--accent': row.accent } as CSSProperties;
  return (
    <div className={`${styles.row} ${row.reverse ? styles.reverse : ''}`} style={accentVar}>
      <div className={styles.text}>
        <div className={styles.eyebrow}>{row.eyebrow}</div>
        <h3 className={styles.title}>{row.title}</h3>
        <p className={styles.desc}>{row.desc}</p>
        <div className={styles.bullets}>
          {row.bullets.map((b, i) => (
            <div key={i} className={styles.bullet}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={styles.check} style={{ stroke: row.accent }}>
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <span className={styles.bulletText}>{b}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.img}>
        <ScreenFrame screen={row.screen} w={row.w} url={row.url} />
      </div>
    </div>
  );
}
