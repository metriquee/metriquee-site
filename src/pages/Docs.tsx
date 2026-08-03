import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { hi } from '../lib/highlight';
import { buildDocSteps, DOC_NAV, INSTALL_METHODS, PACKAGES, PORTS } from '../lib/content';
import ui from './ui.module.css';
import styles from './Docs.module.css';

export default function Docs() {
  const navigate = useNavigate();
  const [method, setMethod] = useState('linux');
  const [pkg, setPkg] = useState('dotnet');
  const active = INSTALL_METHODS.find((m) => m.id === method) ?? INSTALL_METHODS[0];
  const steps = useMemo(() => buildDocSteps(active), [active]);

  // Picking an available package jumps to its implementation steps below.
  // Offset by hand rather than scrollIntoView({block:'start'}), which parks the
  // heading underneath the 64px sticky nav.
  const openPackage = (id: string) => {
    setPkg(id);
    const el = document.getElementById('step-5');
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <div className={ui.eyebrow} style={{ marginBottom: 14 }}>Get started</div>
          <h1 className={styles.h1}>Quickstart</h1>
          <p className={styles.lead}>
            Stand up the whole stack on your own infrastructure, then point an ASP.NET Core app at it.
            About five minutes, mostly waiting for containers to pull.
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
              <span className={styles.langLabel}>Install method</span>
              {INSTALL_METHODS.map((m) => (
                <span
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`${styles.langTab} ${m.id === method ? styles.langTabActive : ''}`}
                >
                  {m.label}
                </span>
              ))}
            </div>

            {steps.map((s) => (
              <div key={s.n} id={`step-${s.n}`}>
                <div className={styles.stepHead}>
                  <span className={styles.stepNum}>{s.n}</span>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                </div>
                <p className={styles.stepDesc}>{s.desc}</p>

                {s.slot === 'packages' && (
                  <div className={styles.pkgGrid}>
                    {PACKAGES.map((p) => {
                      const soon = p.status === 'soon';
                      const selected = !soon && p.id === pkg;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={soon}
                          aria-pressed={selected}
                          onClick={() => !soon && openPackage(p.id)}
                          className={`${styles.pkgCard} ${selected ? styles.pkgCardActive : ''} ${soon ? styles.pkgCardSoon : ''}`}
                        >
                          <span className={styles.pkgHead}>
                            <span className={styles.pkgName}>{p.label}</span>
                            <span className={soon ? styles.pkgBadgeSoon : styles.pkgBadge}>
                              {soon ? 'Coming soon' : 'Available'}
                            </span>
                          </span>
                          <span className={styles.pkgSub}>{p.sub}</span>
                          {p.install ? (
                            <span className={styles.pkgInstall}>{p.install}</span>
                          ) : (
                            <span className={styles.pkgInstallEmpty}>Not published yet</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {s.code && (
                  <div className={styles.codeBlock}>
                    <div className={styles.codeBar}>
                      <div className={styles.dots}>
                        {/* Literal hex, not tokens: the code block is a fixed
                            dark terminal and does not follow the theme ramp. */}
                        <span className={styles.dot} style={{ background: '#e41e3f' }} />
                        <span className={styles.dot} style={{ background: '#f7b928' }} />
                        <span className={styles.dot} style={{ background: '#31a24c' }} />
                      </div>
                      <span className={styles.codeLang}>{s.lang}</span>
                      <span className={styles.codeCopy}>copy</span>
                    </div>
                    <pre className={styles.pre} dangerouslySetInnerHTML={{ __html: hi(s.code, s.lang ?? 'text') }} />
                  </div>
                )}
              </div>
            ))}

            <div>
              <div className={styles.stepHead}>
                <h3 className={styles.stepTitle}>Ports</h3>
              </div>
              <p className={styles.stepDesc}>
                Compose defaults. Dev-only tools (Kibana, mongo-express, Nginx Proxy Manager) come with
                the dev overlay.
              </p>
              <div className={styles.portsCard}>
                {PORTS.map((p) => (
                  <div key={p.url} className={styles.portRow}>
                    <span className={styles.portUrl}>{p.url}</span>
                    <span className={styles.portService}>{p.service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.tipCard}>
              <div className={styles.tipTitle}>That's it — traffic should be flowing.</div>
              <p className={styles.tipDesc}>
                From here, add your own health checks with <code>IMetriqueeChecker</code>, set{' '}
                <code>Resource.Release</code> per deploy so regressions are attributed to the right
                build, and tighten field masking and retention before you point production at it.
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
