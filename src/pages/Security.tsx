import { Icon } from '../components/Icon';
import { SECURITY_CARDS, TOPOLOGY } from '../lib/content';
import ui from './ui.module.css';
import styles from './Security.module.css';

export default function Security() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroInner}>
          <div className={ui.eyebrow} style={{ marginBottom: 16 }}>Security &amp; data residency</div>
          <h1 className={styles.h1}>The only telemetry that leaves your network is a license heartbeat.</h1>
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
                    <Icon d={node.icon} size={20} stroke="#7b42bc" strokeWidth={1.7} cap="round" join="round" style={{ marginBottom: 8 }} />
                    <div className={styles.topoNodeName}>{node.name}</div>
                    <div className={styles.topoNodeSub}>{node.sub}</div>
                  </div>
                  {node.arrow && <span className={styles.topoArrow}>→</span>}
                </div>
              ))}
            </div>
          </div>
          <div className={styles.heartbeat}>
            <div className={styles.dashLine} />
            <div className={styles.heartbeatMid}>
              <div className={styles.heartbeatCaption}>license heartbeat only · no telemetry</div>
              <div className={styles.heartbeatBadge}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--subtle)" strokeWidth="1.7">
                  <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" />
                </svg>
                <span className={styles.heartbeatText}>Metriquee licensing</span>
              </div>
            </div>
            <div className={styles.dashLine} />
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
