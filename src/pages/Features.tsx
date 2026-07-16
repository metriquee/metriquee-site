import FeatureRow from '../components/FeatureRow';
import { Icon } from '../components/Icon';
import { EXTRA_FEATURES, FEATURE_ROWS } from '../lib/content';
import ui from './ui.module.css';
import styles from './Features.module.css';

export default function Features() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroInner}>
          <div className={ui.eyebrow} style={{ marginBottom: 16 }}>Features</div>
          <h1 className={styles.h1}>Six surfaces built for the questions engineers actually ask.</h1>
          <p className={styles.lead}>
            What's slow, what's throwing, what's degraded — and the exact request behind it. All from
            one lightweight ingest API.
          </p>
        </div>
      </section>

      <section className={styles.rows}>
        <div className="container">
          {FEATURE_ROWS.map((f) => (
            <div key={f.screen} className={styles.rowDivider}>
              <FeatureRow row={f} />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.extraSection}>
        <div className={`container ${styles.extraInner}`}>
          <div className={styles.extraHead}>
            <h2 className={styles.extraH2}>And the operational surfaces around them</h2>
            <p className={styles.extraP}>Multi-app management and the policies that keep the data safe.</p>
          </div>
          <div className={styles.extraGrid}>
            {EXTRA_FEATURES.map((x) => (
              <div key={x.name} className={styles.extraCard}>
                <Icon d={x.icon} size={22} stroke={x.accent} strokeWidth={1.7} cap="round" join="round" style={{ marginBottom: 16 }} />
                <div className={styles.extraName}>{x.name}</div>
                <p className={styles.extraDesc}>{x.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
