import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { hi } from '../lib/highlight';
import { buildDocSteps, DOC_NAV, LANGS } from '../lib/content';
import ui from './ui.module.css';
import styles from './Docs.module.css';

export default function Docs() {
  const navigate = useNavigate();
  const [lang, setLang] = useState('dotnet');
  const active = LANGS.find((l) => l.id === lang) ?? LANGS[0];
  const steps = useMemo(() => buildDocSteps(active), [active]);

  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <div className={ui.eyebrow} style={{ marginBottom: 14 }}>Get started</div>
          <h1 className={styles.h1}>Quickstart</h1>
          <p className={styles.lead}>
            Instrument any backend service and see your first request in Metriquee. Pick your language
            below. About five minutes, mostly waiting for a container to pull.
          </p>
        </div>
      </section>

      <section className={styles.body}>
        <div className={`container ${styles.layout}`}>
          <aside className={styles.sidebar}>
            {DOC_NAV.map((label, i) => (
              <span key={label} className={`${styles.navItem} ${i === 0 ? styles.navActive : ''}`}>
                {label}
              </span>
            ))}
            <div className={styles.navRef}>
              Full reference at <a href="#">docs.metriquee.io →</a>
            </div>
          </aside>

          <div className={styles.main}>
            <div className={styles.langBar}>
              <span className={styles.langLabel}>Language</span>
              {LANGS.map((l) => (
                <span
                  key={l.id}
                  onClick={() => setLang(l.id)}
                  className={`${styles.langTab} ${l.id === lang ? styles.langTabActive : ''}`}
                >
                  {l.label}
                </span>
              ))}
            </div>

            {steps.map((s) => (
              <div key={s.n}>
                <div className={styles.stepHead}>
                  <span className={styles.stepNum}>{s.n}</span>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                </div>
                <p className={styles.stepDesc}>{s.desc}</p>
                <div className={styles.codeBlock}>
                  <div className={styles.codeBar}>
                    <div className={styles.dots}>
                      <span className={styles.dot} style={{ background: '#f24c53' }} />
                      <span className={styles.dot} style={{ background: '#ffcf25' }} />
                      <span className={styles.dot} style={{ background: '#00ca8e' }} />
                    </div>
                    <span className={styles.codeLang}>{s.lang}</span>
                    <span className={styles.codeCopy}>copy</span>
                  </div>
                  <pre className={styles.pre} dangerouslySetInnerHTML={{ __html: hi(s.code, s.lang) }} />
                </div>
              </div>
            ))}

            <div className={styles.tipCard}>
              <div className={styles.tipTitle}>That's it — traffic should be flowing.</div>
              <p className={styles.tipDesc}>
                Open the dashboard and watch requests land in real time. From here, tune field masking
                and retention in Settings, or wire up dependency health checks.
              </p>
              <div className={styles.tipBtns}>
                <button className={styles.tipPrimary} onClick={() => {}}>Open the dashboard</button>
                <button className={styles.tipSecondary} onClick={() => navigate('/security')}>Security model</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
