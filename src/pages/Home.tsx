import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ScreenFrame from '../components/ScreenFrame';
import FeatureRow from '../components/FeatureRow';
import Marquee from '../components/Marquee';
import { Icon } from '../components/Icon';
import { CAPABILITIES, GAINS, HOME_ROWS, INSTALL_METHODS, OWNERSHIP, PAINS, STEPS } from '../lib/content';
import ui from './ui.module.css';
import styles from './Home.module.css';

export default function Home() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const copy = () => {
    try {
      navigator.clipboard.writeText(INSTALL_METHODS[0].code);
    } catch {
      /* ignore */
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div>
            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              OPEN-CORE · SELF-HOSTED
            </div>
            <h1 className={styles.h1}>Observability that never leaves your infrastructure.</h1>
            <p className={styles.lead}>
              Metriquee is a self-hosted dashboard for the services you run — requests, exceptions,
              endpoints, runtime and health in one place. One ingest API, with drop-in middleware for
              ASP.NET Core. Deploy it inside your own VPC and own every byte of telemetry.
            </p>
            <div className={styles.cmd}>
              <span className={styles.cmdDollar}>$</span>
              {/* Full command, so Copy yields something that actually runs; the
                  box ellipsizes it visually. */}
              <span className={styles.cmdText}>{INSTALL_METHODS[0].code}</span>
              <button onClick={copy} className={styles.copyBtn} style={{ color: copied ? 'var(--mq-success)' : 'var(--mq-charcoal)' }}>
                {copied ? 'copied' : 'copy'}
              </button>
            </div>
            <p className={styles.cmdHint}>
              The guided installer — checks Docker, asks a few questions, writes a{' '}
              <code>.env</code>, and brings the whole stack up with Compose. Windows? Use the
              PowerShell one-liner in the <Link to="/docs">quickstart</Link>.
            </p>
            <div className={styles.ctaRow}>
              <button className={ui.btnPrimary} onClick={() => navigate('/docs')}>Start self-hosting</button>
              <button className={ui.btnSecondary} onClick={() => {}}>View live demo</button>
            </div>
            <div className={styles.heroMeta}>
              <span>Deploys in your VPC</span><span>·</span><span>No per-seat pricing</span><span>·</span><span>No sampling</span>
            </div>
          </div>
          <div className={styles.heroArt}>
            <ScreenFrame screen="overview" w={620} url="app.metriquee.io/overview" />
            <div className={styles.p95}>
              <div className={styles.p95Label}>p95 latency</div>
              <div className={styles.p95Value}>128 <span className={styles.p95Unit}>ms</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAND */}
      <Marquee />

      {/* PROBLEM / SOLUTION */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.probHead}>
            <div className={ui.eyebrow} style={{ marginBottom: 16 }}>The tradeoff nobody mentions</div>
            <h2 className={styles.h2Big}>Hosted observability sends your production traffic to someone else's cloud.</h2>
            <p className={styles.probLead}>
              Bodies, headers, stack traces, customer identifiers — the most sensitive data you have —
              copied out of your network and billed back to you per event. Metriquee keeps it in.
            </p>
          </div>
          <div className={styles.compareGrid}>
            <div className={ui.card} style={{ padding: '28px 30px' }}>
              <div className={styles.painLabel}>Hosted SaaS</div>
              <div className={styles.pointList}>
                {PAINS.map((p, i) => (
                  <div key={i} className={styles.point}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" className={styles.pointIcon} style={{ stroke: 'var(--mq-critical)' }}>
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                    <span className={styles.pointMuted}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.gainCard}>
              <div className={styles.gainLabel}>With Metriquee</div>
              <div className={styles.pointList}>
                {GAINS.map((g, i) => (
                  <div key={i} className={styles.point}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={styles.pointIcon} style={{ stroke: 'var(--mq-success)' }}>
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className={styles.pointInk}>{g}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES GRID */}
      <section className={styles.sectionTight}>
        <div className="container">
          <div className={styles.capHead}>
            <div>
              <div className={ui.eyebrow} style={{ marginBottom: 14 }}>One ingest API, eight surfaces</div>
              <h2 className={styles.h2Mid}>Everything you check when something's on fire.</h2>
            </div>
            <button className={ui.linkBlue} onClick={() => navigate('/features')}>Explore all features →</button>
          </div>
          <div className={styles.capGrid}>
            {CAPABILITIES.map((c) => (
              <div key={c.name} className={styles.capCard}>
                <Icon d={c.icon} size={22} stroke={c.accent} strokeWidth={1.7} cap="round" join="round" style={{ marginBottom: 16 }} />
                <div className={styles.capName}>{c.name}</div>
                <div className={styles.capDesc}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE SHOWCASE ROWS */}
      <section className={styles.rowsSection}>
        <div className="container">
          {HOME_ROWS.map((f) => (
            <div key={f.screen} className={styles.rowDivider}>
              <FeatureRow row={f} />
            </div>
          ))}
        </div>
      </section>

      {/* DATA OWNERSHIP STRIP */}
      <section className={styles.ownSection}>
        <div className={`container ${styles.ownPanel}`}>
          <div>
            <div className={ui.eyebrow} style={{ marginBottom: 16 }}>Data ownership</div>
            <h2 className={styles.ownTitle}>Your telemetry never leaves your network.</h2>
            <p className={styles.ownLead}>
              The ingest API, the dashboard, and the datastore all run inside your VPC. Metriquee's
              licensing server only ever sees a heartbeat — never a request body, never a stack trace,
              never a customer record.
            </p>
            <button className={ui.linkBlue} style={{ fontSize: 15 }} onClick={() => navigate('/security')}>
              How the architecture keeps data in →
            </button>
          </div>
          <div className={styles.ownList}>
            {OWNERSHIP.map((o, i) => (
              <div key={i} className={styles.ownItem}>
                <Icon d={o.icon} size={18} stroke="var(--mq-primary)" strokeWidth={1.8} style={{ flex: 'none' }} />
                <span className={styles.ownItemText}>{o.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GET STARTED */}
      <section className={styles.sectionTight}>
        <div className="container">
          <div className={styles.startHead}>
            <div className={ui.eyebrow} style={{ marginBottom: 14 }}>From zero to first request</div>
            <h2 className={styles.h2Mid}>Live in three steps.</h2>
          </div>
          <div className={styles.stepGrid}>
            {STEPS.map((s) => (
              <div key={s.n} className={styles.stepCard}>
                <div className={styles.stepTop}>
                  <div className={styles.stepHeadRow}>
                    <span className={styles.stepNum}>{s.n}</span>
                    <span className={styles.stepTitle}>{s.title}</span>
                  </div>
                  <p className={styles.stepDesc}>{s.desc}</p>
                </div>
                <div className={styles.stepCode}>
                  <span className={styles.stepPrompt}>{s.prompt}</span> {s.code}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.sectionTight}>
        <div className={`container ${styles.finalCta}`}>
          <div className={styles.finalInner}>
            <h2 className={styles.h2Big}>Keep your data. Keep your dashboard.</h2>
            <p className={styles.finalLead}>One installer brings up the whole stack. Free and self-hosted, forever.</p>
            <div className={styles.finalBtns}>
              <button className={styles.ctaDarkPrimary} onClick={() => navigate('/docs')}>Start self-hosting</button>
              <button className={styles.ctaDarkSecondary} onClick={() => navigate('/pricing')}>See pricing</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
