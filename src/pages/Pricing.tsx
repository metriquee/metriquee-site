import { useNavigate } from 'react-router-dom';
import { COMPARE, FAQS, TIERS, type CompareValue } from '../lib/content';
import ui from './ui.module.css';
import styles from './Pricing.module.css';

interface Cell {
  txt: string;
  color: string;
  kind: 'check' | 'dash' | 'text';
}
function toCell(v: CompareValue, accent: boolean): Cell {
  if (v === true) return { txt: '✓', color: accent ? 'var(--mq-primary)' : 'var(--mq-success)', kind: 'check' };
  if (v === false) return { txt: '—', color: 'var(--mq-disabled-text)', kind: 'dash' };
  return { txt: v, color: accent ? 'var(--mq-primary)' : 'var(--mq-slate)', kind: 'text' };
}

export default function Pricing() {
  const navigate = useNavigate();

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={ui.eyebrow} style={{ marginBottom: 16 }}>Pricing</div>
          <h1 className={styles.h1}>Priced per instance. Never per seat, never per event.</h1>
          <p className={styles.lead}>
            The open-core is free to self-host forever. Pay only when you want longer retention,
            policy controls, and support.
          </p>
        </div>
      </section>

      <section className={styles.tiersSection}>
        <div className={`container ${styles.tiers}`}>
          {TIERS.map((t) => (
            <div key={t.name} className={`${styles.card} ${t.highlight ? styles.cardHi : ''}`}>
              <div className={`${styles.badge} ${t.highlight ? styles.badgeHi : ''}`}>{t.badge}</div>
              <div className={styles.tierName}>{t.name}</div>
              <div className={styles.tagline}>{t.tagline}</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{t.price}</span>
                <span className={styles.unit}>{t.unit}</span>
              </div>
              <div className={styles.sub}>{t.sub}</div>
              {/* Cobalt buy-CTA on the conversion tier; outlined ghost elsewhere. */}
              <button
                onClick={() => navigate(t.to)}
                className={`${styles.tierBtn} ${t.primary ? '' : styles.tierBtnGhost}`}
              >
                {t.cta}
              </button>
              <div className={styles.divider} />
              <div className={styles.incLabel}>{t.incLabel}</div>
              <div className={styles.featureList}>
                {t.features.map((f, i) => (
                  <div key={i} className={styles.feature}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={styles.featureCheck} style={{ stroke: 'var(--mq-primary)' }}>
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className={styles.featureText}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.compareSection}>
        <div className={`container ${styles.compareTable}`}>
          <div className={styles.compareScroll}>
            <div className={styles.compareHead}>
              <span style={{ color: 'var(--mq-steel)' }}>Compare</span>
              <span style={{ textAlign: 'center', color: 'var(--mq-ink-deep)' }}>Community</span>
              <span style={{ textAlign: 'center', color: 'var(--mq-primary)' }}>Team</span>
              <span style={{ textAlign: 'center', color: 'var(--mq-ink-deep)' }}>Enterprise</span>
            </div>
            {COMPARE.map((row) => {
              const cells = [toCell(row.values[0], false), toCell(row.values[1], true), toCell(row.values[2], false)];
              return (
                <div key={row.label} className={styles.compareRow}>
                  <span className={styles.compareLabel}>{row.label}</span>
                  {cells.map((c, i) => (
                    <span key={i} className={`${styles.cell} ${styles['cell_' + c.kind]}`} style={{ color: c.color }}>
                      {c.txt}
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className={styles.faqInner}>
          <h2 className={styles.faqH2}>Questions</h2>
          <div className={styles.faqList}>
            {FAQS.map((q, i) => (
              <div key={i} className={styles.faqCard}>
                <div className={styles.faqQ}>{q.q}</div>
                <div className={styles.faqA}>{q.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
