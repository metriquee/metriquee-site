import { Icon } from '../components/Icon';
import { SECURITY_CARDS, TOPOLOGY } from '../lib/content';
import ui from './ui.module.css';
import styles from './Security.module.css';

export default function Security() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={ui.eyebrow} style={{ marginBottom: 16 }}>Security &amp; data residency</div>
          <h1 className={styles.h1}>No telemetry leaves your network.</h1>
          <p className={styles.lead}>
            Metriquee is architected so your request data is physically incapable of reaching us.
            Here's exactly where every byte lives.
          </p>
        </div>
      </section>

      <section className={styles.topoSection}>
        <div className={styles.topoInner}>
          <div className={styles.topoBox}>
            <div className={styles.topoBoxLabel}>Your VPC · Your cloud account</div>
            <div className={styles.topoNodes}>
              {TOPOLOGY.map((node, i) => (
                <div key={i} className={styles.topoNodeWrap}>
                  <div className={styles.topoNode}>
                    <Icon d={node.icon} size={20} stroke="var(--mq-primary)" strokeWidth={1.7} cap="round" join="round" style={{ marginBottom: 8 }} />
                    <div className={styles.topoNodeName}>{node.name}</div>
                    <div className={styles.topoNodeSub}>{node.sub}</div>
                  </div>
                  {node.arrow && <span className={styles.topoArrow}>→</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cardsSection}>
        <div className={`container ${styles.cardsGrid}`}>
          {SECURITY_CARDS.map((s) => (
            <div key={s.name} className={styles.secCard}>
              <Icon d={s.icon} size={22} stroke={s.accent} strokeWidth={1.7} cap="round" join="round" style={{ marginBottom: 16 }} />
              <div className={styles.secName}>{s.name}</div>
              <p className={styles.secDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
