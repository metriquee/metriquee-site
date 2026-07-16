import { useMemo } from 'react';
import { ga } from '../lib/chart';
import type { ScreenKey } from '../lib/icons';

const MONO = "'IBM Plex Mono', monospace";

const NAV: [string, string, string][] = [
  ['overview', 'Overview', 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z'],
  ['requests', 'HTTP Requests', 'M4 6h16M4 12h16M4 18h10'],
  ['endpoints', 'Endpoints', 'M4 7h16M4 12h11M4 17h14'],
  ['exceptions', 'Exceptions', 'M12 3l9 16H3zM12 10v4M12 17h.01'],
  ['runtime', 'Runtime', 'M9 9h6v6H9zM4 6h16v12H4M9 4v2M15 4v2M9 18v2M15 18v2'],
  ['health', 'Health', 'M3 12h4l2-6 4 12 2-6h6'],
  ['apikeys', 'Apps & Keys', 'M15 7a4 4 0 11-4 4H6l-2 2 2 2M16 11l2 2'],
  ['settings', 'Settings', 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3'],
];

export default function DashboardMock({ screen = 'overview' }: { screen?: ScreenKey | string }) {
  const data = useMemo(() => build(), []);

  const nav = NAV.map(([key, label, icon]) => {
    const active = key === screen;
    return { key, label, icon, active };
  });

  return (
    <div
      style={{
        width: 1120,
        height: 680,
        background: '#0b0f14',
        color: '#e7eef6',
        fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
        display: 'flex',
        overflow: 'hidden',
        position: 'relative',
        fontSize: 13,
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* Sidebar */}
      <aside style={{ width: 186, flex: 'none', background: '#10151c', borderRight: '1px solid #212c39', display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: 52, flex: 'none', display: 'flex', alignItems: 'center', gap: 9, padding: '0 16px', borderBottom: '1px solid #212c39' }}>
          <div style={{ width: 22, height: 22, flex: 'none', borderRadius: 6, background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"><path d="M3 17l5-6 4 4 6-8" /></svg>
          </div>
          <span style={{ fontWeight: 600, letterSpacing: '-.01em', fontSize: 14 }}>Metriquee</span>
        </div>
        <nav style={{ flex: 1, padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 1 }}>
          {nav.map((item) => (
            <div key={item.key} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, fontSize: 12.5, cursor: 'default', color: item.active ? '#e7eef6' : '#8b97a8', background: item.active ? '#1a2230' : 'transparent', fontWeight: item.active ? 500 : 400 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={item.icon} /></svg>
              <span>{item.label}</span>
            </div>
          ))}
        </nav>
        <div style={{ flex: 'none', padding: '12px 14px', borderTop: '1px solid #212c39', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#34d399', boxShadow: '0 0 8px #34d39988' }} />
          <span style={{ fontFamily: MONO, fontSize: 11, color: '#8b97a8' }}>collector · v1.4.2</span>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{ height: 52, flex: 'none', borderBottom: '1px solid #212c39', display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '5px 10px', border: '1px solid #2c3848', borderRadius: 8, background: '#10151c' }}>
            <span style={{ fontFamily: MONO, fontSize: 12, color: '#e7eef6' }}>payments-api</span>
            <span style={{ fontSize: 11, color: '#8b97a8' }}>/</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: '#34d399' }}>prod</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8b97a8" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, maxWidth: 300, padding: '6px 11px', border: '1px solid #212c39', borderRadius: 8, background: '#10151c', color: '#5f6b7a' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
            <span style={{ fontSize: 12 }}>Search requests, traces, endpoints…</span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 7, fontFamily: MONO, fontSize: 11, color: '#8b97a8', padding: '5px 10px', border: '1px solid #212c39', borderRadius: 8 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            <span>Last 1h</span>
          </div>
          <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#212c39', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, color: '#c7d2df' }}>SR</div>
        </header>

        <div style={{ flex: 1, overflow: 'hidden', padding: 18, position: 'relative' }}>
          {screen === 'overview' && <Overview d={data} />}
          {screen === 'requests' && <Requests d={data} />}
          {screen === 'endpoints' && <Endpoints d={data} />}
          {screen === 'exceptions' && <Exceptions d={data} />}
          {screen === 'runtime' && <Runtime d={data} />}
          {screen === 'health' && <Health d={data} />}
        </div>
      </main>
    </div>
  );
}

/* ============================ Data ============================ */

function build() {
  const stats = [
    { label: 'Requests / sec', value: '1,284', unit: '', delta: '↑ 8.2% vs 1h', deltaColor: '#34d399' },
    { label: 'Error rate', value: '0.42', unit: '%', delta: '↓ 0.1 vs 1h', deltaColor: '#34d399' },
    { label: 'p95 latency', value: '128', unit: 'ms', delta: '↑ 6 ms vs 1h', deltaColor: '#fbbf24' },
    { label: 'CPU', value: '34', unit: '%', delta: '2 cores · steady', deltaColor: '#8b97a8' },
  ];
  const p50 = [40, 44, 41, 48, 43, 52, 46, 50, 55, 47, 44, 49, 53, 45, 48, 51];
  const p95 = [96, 104, 92, 128, 110, 140, 118, 126, 150, 112, 108, 132, 138, 120, 128, 134];
  const p99 = [180, 210, 176, 260, 220, 300, 240, 250, 320, 210, 205, 280, 290, 240, 255, 270];
  const mem = [1.4, 1.5, 1.55, 1.6, 1.62, 1.7, 1.75, 1.72, 1.8, 1.78, 1.82, 1.85, 1.8, 1.83, 1.82, 1.86];
  const a95 = ga(p95, 640, 190, 8, true);
  const l50 = ga(p50, 640, 190, 8, false);
  const l99 = ga(p99, 640, 190, 8, false);
  const memc = ga(mem, 260, 46, 4, true);
  const ov = { area95: a95.area, line95: a95.line, line50: l50.line, line99: l99.line, memArea: memc.area, memLine: memc.line };

  const recentExc = [
    { type: 'NullReferenceException', path: 'GET /api/orders/{id}', count: 12, ago: '2m' },
    { type: 'SqlTimeoutException', path: 'GET /api/reports/daily', count: 5, ago: '11m' },
    { type: 'HttpRequestException', path: 'POST /api/payments/charge', count: 3, ago: '23m' },
  ];

  const mColor: Record<string, string> = { GET: '#60a5fa', POST: '#34d399', PATCH: '#fbbf24', DELETE: '#f87171', PUT: '#8b5cf6' };
  const sColor = (s: number) => (s >= 500 ? '#f87171' : s >= 400 ? '#fbbf24' : '#34d399');
  const RQ: [string, string, number, number, string][] = [
    ['GET', '/api/orders/8821', 200, 42, '12:04:31'],
    ['POST', '/api/payments/charge', 200, 118, '12:04:30'],
    ['GET', '/api/orders?status=open', 200, 64, '12:04:29'],
    ['PATCH', '/api/users/442', 409, 22, '12:04:27'],
    ['GET', '/api/reports/daily', 500, 1840, '12:03:58'],
    ['DELETE', '/api/sessions/9f2a', 204, 9, '12:03:55'],
    ['GET', '/api/inventory/skus', 200, 73, '12:03:51'],
    ['POST', '/api/auth/login', 401, 31, '12:03:44'],
    ['GET', '/api/orders/8820', 200, 39, '12:03:40'],
    ['GET', '/api/customers/117', 200, 58, '12:03:36'],
  ];
  const requests = RQ.map(([m, path, s, ms, t]) => ({
    m, path, s, ms: ms + ' ms', t,
    mColor: mColor[m], sColor: sColor(s), msColor: ms > 500 ? '#f87171' : '#8b97a8',
    danger: s >= 500,
  }));
  const reqFilters = [['All', 1], ['2xx', 0], ['4xx', 0], ['5xx', 0]].map(([label, on]) => ({ label: label as string, on: !!on }));

  const EP: [string, number, number, number, string, string, number[]][] = [
    ['GET /api/orders/{id}', 38, 96, 210, '0.1%', '4.2k', [30, 34, 31, 38, 33, 36]],
    ['POST /api/payments/charge', 88, 180, 420, '0.6%', '1.1k', [70, 90, 80, 110, 95, 88]],
    ['GET /api/orders', 52, 120, 260, '0.2%', '3.0k', [44, 50, 48, 60, 52, 55]],
    ['GET /api/reports/daily', 640, 1840, 3200, '2.4%', '0.3k', [500, 700, 900, 1840, 1200, 1600]],
    ['PATCH /api/users/{id}', 20, 54, 110, '0.4%', '0.9k', [18, 22, 20, 26, 21, 24]],
    ['GET /api/inventory/skus', 60, 140, 300, '0.1%', '2.1k', [52, 60, 55, 70, 62, 66]],
    ['POST /api/auth/login', 24, 62, 130, '1.1%', '1.6k', [20, 28, 24, 34, 26, 30]],
  ];
  const endpoints = EP.map(([r, p50v, p95v, p99v, err, rpm, sp]) => ({
    r, p50: p50v, p95: p95v, p99: p99v, err, rpm,
    errColor: parseFloat(err) >= 1 ? '#f87171' : parseFloat(err) >= 0.5 ? '#fbbf24' : '#34d399',
    spark: ga(sp, 100, 24, 3, false).line,
  }));

  const EX: [string, string, string, string, string, boolean][] = [
    ['NullReferenceException', 'Object reference not set to an instance of an object.', '×128', '/api/orders/{id}', '2m', true],
    ['SqlTimeoutException', 'Execution timeout expired prior to completion.', '×41', '/api/reports/daily', '11m', false],
    ['HttpRequestException', 'The SSL connection could not be established.', '×23', '/api/payments/charge', '23m', false],
    ['ArgumentOutOfRangeException', 'Index was out of range. Must be non-negative.', '×9', '/api/inventory/skus', '1h', false],
  ];
  const exceptions = EX.map(([type, msg, count, route, ago, active]) => ({
    type, msg, count, route, ago,
    dot: active ? '#f87171' : '#fbbf24', titleColor: active ? '#f87171' : '#e7eef6', active,
  }));

  const runtimeStats = [
    { label: 'CPU', value: '34', unit: '%', pct: '34%', barColor: '#60a5fa' },
    { label: 'Memory', value: '1.82', unit: 'GB', pct: '46%', barColor: '#34d399' },
    { label: 'Thread pool', value: '12', unit: '/ 64', pct: '19%', barColor: '#8b5cf6' },
    { label: 'GC pause', value: '2.4', unit: 'ms', pct: '12%', barColor: '#fbbf24' },
  ];
  const cpu = [28, 32, 30, 38, 34, 44, 36, 40, 48, 34, 31, 42, 39, 35, 38, 41];
  const cpuc = ga(cpu, 640, 180, 6, true);
  const rt = { cpuArea: cpuc.area, cpuLine: cpuc.line };
  const gcVals = [90, 40, 12, 85, 38, 10, 95, 44, 14, 80, 36, 9];
  const gcColors = ['#60a5fa', '#8b5cf6', '#f87171'];
  const gcBars = gcVals.map((v, i) => ({ h: (10 + v * 0.8).toFixed(0) + '%', color: gcColors[i % 3] }));

  const HC: [string, string, string, string][] = [
    ['PostgreSQL (primary)', 'connection pool · 5432', 'ok', '3 ms'],
    ['Redis cache', 'GET/SET roundtrip', 'ok', '1 ms'],
    ['S3 blob storage', 'HEAD bucket', 'warn', '240 ms'],
    ['Auth service', 'GET /healthz', 'ok', '18 ms'],
    ['Email (SMTP)', 'TLS handshake', 'err', 'timeout'],
  ];
  const scol: Record<string, string> = { ok: '#34d399', warn: '#fbbf24', err: '#f87171' };
  const sglow: Record<string, string> = { ok: '#34d39988', warn: '#fbbf2488', err: '#f8717188' };
  const mkHistory = (status: string) => {
    const arr: { h: string; color: string }[] = [];
    for (let i = 0; i < 44; i++) {
      let st = 'ok';
      if (status === 'warn' && i > 38) st = 'warn';
      if (status === 'err' && i > 40) st = 'err';
      if (status === 'warn' && (i === 22 || i === 30)) st = 'warn';
      arr.push({ h: 8 + (i % 5) * 2 + 'px', color: scol[st] + (st === 'ok' ? 'aa' : '') });
    }
    return arr;
  };
  const health = HC.map(([name, kind, status, latency]) => ({
    name, kind, latency, color: scol[status], glow: sglow[status], history: mkHistory(status),
  }));

  return { stats, ov, recentExc, requests, reqFilters, endpoints, exceptions, runtimeStats, rt, gcBars, health };
}

type Data = ReturnType<typeof build>;

const card = { background: '#10151c', border: '1px solid #212c39', borderRadius: 11 } as const;

/* ============================ Screens ============================ */

function Overview({ d }: { d: Data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {d.stats.map((s) => (
          <div key={s.label} style={{ ...card, padding: '13px 14px', display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 11, color: '#8b97a8', textTransform: 'uppercase', letterSpacing: '.04em' }}>{s.label}</span>
            <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 600, color: '#e7eef6', lineHeight: 1 }}>
              {s.value}
              <span style={{ fontSize: 12, color: '#5f6b7a', fontWeight: 400 }}> {s.unit}</span>
            </span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: s.deltaColor }}>{s.delta}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.9fr 1fr', gap: 12, flex: 1, minHeight: 0 }}>
        <div style={{ ...card, padding: '14px 16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Latency (ms)</span>
            <div style={{ display: 'flex', gap: 12, fontFamily: MONO, fontSize: 11 }}>
              <span style={{ color: '#60a5fa' }}>● p50</span>
              <span style={{ color: '#8b5cf6' }}>● p95</span>
              <span style={{ color: '#f87171' }}>● p99</span>
            </div>
          </div>
          <svg viewBox="0 0 640 190" preserveAspectRatio="none" style={{ width: '100%', flex: 1, minHeight: 0 }}>
            <defs>
              <linearGradient id="lat95" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8b5cf6" stopOpacity=".28" />
                <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={d.ov.area95} fill="url(#lat95)" />
            <path d={d.ov.line99} fill="none" stroke="#f87171" strokeWidth="1.6" opacity=".85" />
            <path d={d.ov.line95} fill="none" stroke="#8b5cf6" strokeWidth="2" />
            <path d={d.ov.line50} fill="none" stroke="#60a5fa" strokeWidth="1.6" opacity=".9" />
          </svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0 }}>
          <div style={{ ...card, padding: '12px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 11, color: '#8b97a8', textTransform: 'uppercase', letterSpacing: '.04em' }}>Memory</span>
              <span style={{ fontFamily: MONO, fontSize: 13, color: '#e7eef6' }}>1.82 <span style={{ color: '#5f6b7a' }}>/ 4 GB</span></span>
            </div>
            <svg viewBox="0 0 260 46" preserveAspectRatio="none" style={{ width: '100%', height: 40, marginTop: 6 }}>
              <defs>
                <linearGradient id="memg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#34d399" stopOpacity=".3" />
                  <stop offset="1" stopColor="#34d399" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={d.ov.memArea} fill="url(#memg)" />
              <path d={d.ov.memLine} fill="none" stroke="#34d399" strokeWidth="1.6" />
            </svg>
          </div>
          <div style={{ ...card, padding: '12px 14px', flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 9 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#f87171' }} />
              <span style={{ fontWeight: 600, fontSize: 12 }}>Recent exceptions</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {d.recentExc.map((e, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontFamily: MONO, fontSize: 11.5, color: '#f87171', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.type}</span>
                    <span style={{ fontFamily: MONO, fontSize: 11, color: '#8b97a8', flex: 'none' }}>×{e.count} · {e.ago}</span>
                  </div>
                  <span style={{ fontFamily: MONO, fontSize: 10.5, color: '#5f6b7a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.path}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Requests({ d }: { d: Data }) {
  return (
    <div style={{ display: 'flex', gap: 14, height: '100%' }}>
      <div style={{ flex: 1, minWidth: 0, ...card, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid #212c39' }}>
          {d.reqFilters.map((f) => (
            <span key={f.label} style={{ fontFamily: MONO, fontSize: 11, padding: '3px 10px', borderRadius: 7, border: `1px solid ${f.on ? '#3a2f5f' : '#212c39'}`, color: f.on ? '#c4b5fd' : '#8b97a8', background: f.on ? '#1a1530' : 'transparent' }}>{f.label}</span>
          ))}
          <span style={{ marginLeft: 'auto', fontFamily: MONO, fontSize: 11, color: '#8b97a8' }}>2,914 requests</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '56px 1fr 52px 62px 78px', padding: '7px 14px', borderBottom: '1px solid #212c39', fontSize: 10.5, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em' }}>
          <span>Method</span><span>Path</span><span>Status</span><span style={{ textAlign: 'right' }}>Latency</span><span style={{ textAlign: 'right' }}>Time</span>
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {d.requests.map((r, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '56px 1fr 52px 62px 78px', padding: '9px 14px', borderBottom: '1px solid #171f29', alignItems: 'center', background: r.danger ? '#1a1214' : 'transparent' }}>
              <span style={{ fontFamily: MONO, fontSize: 11, fontWeight: 600, color: r.mColor }}>{r.m}</span>
              <span style={{ fontFamily: MONO, fontSize: 11.5, color: '#c7d2df', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.path}</span>
              <span style={{ fontFamily: MONO, fontSize: 11, color: r.sColor }}>{r.s}</span>
              <span style={{ fontFamily: MONO, fontSize: 11, color: r.msColor, textAlign: 'right' }}>{r.ms}</span>
              <span style={{ fontFamily: MONO, fontSize: 10.5, color: '#5f6b7a', textAlign: 'right' }}>{r.t}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ width: 342, flex: 'none', background: '#161d27', border: '1px solid #2c3848', borderRadius: 11, boxShadow: '0 12px 40px rgba(0,0,0,.45)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '13px 15px', borderBottom: '1px solid #2c3848', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: MONO, fontSize: 11, fontWeight: 600, color: '#f87171' }}>GET</span>
          <span style={{ fontFamily: MONO, fontSize: 12, color: '#e7eef6', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>/api/reports/daily</span>
          <span style={{ marginLeft: 'auto', fontFamily: MONO, fontSize: 11, fontWeight: 600, color: '#f87171', flex: 'none' }}>500</span>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: '14px 15px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <div>
              <div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em' }}>Latency</div>
              <div style={{ fontFamily: MONO, fontSize: 13, color: '#f87171' }}>1,840 ms</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em' }}>Time</div>
              <div style={{ fontFamily: MONO, fontSize: 13, color: '#c7d2df' }}>12:03:58</div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 5 }}>traceId</div>
            <div style={{ fontFamily: MONO, fontSize: 11, color: '#8b5cf6', background: '#0b0f14', border: '1px solid #212c39', borderRadius: 7, padding: '6px 9px' }}>4b1f9c2a-77e0-4a11-9d3e-0a1b2c3d4e5f</div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 5 }}>Request headers</div>
            <div style={{ fontFamily: MONO, fontSize: 11, lineHeight: 1.7, background: '#0b0f14', border: '1px solid #212c39', borderRadius: 7, padding: '8px 10px', color: '#8b97a8' }}>
              <div>accept: <span style={{ color: '#c7d2df' }}>application/json</span></div>
              <div>authorization: <span style={{ color: '#5f6b7a' }}>Bearer •••• (masked)</span></div>
              <div>x-tenant: <span style={{ color: '#c7d2df' }}>acme-co</span></div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 5 }}>Response body <span style={{ color: '#fbbf24' }}>· truncated 2 KB</span></div>
            <div style={{ fontFamily: MONO, fontSize: 11, lineHeight: 1.7, background: '#0b0f14', border: '1px solid #212c39', borderRadius: 7, padding: '8px 10px' }}>
              <div style={{ color: '#8b97a8' }}>{'{'}</div>
              <div style={{ color: '#8b97a8' }}>&nbsp;&nbsp;"error": <span style={{ color: '#f87171' }}>"SqlTimeoutException"</span>,</div>
              <div style={{ color: '#8b97a8' }}>&nbsp;&nbsp;"message": <span style={{ color: '#34d399' }}>"Execution timeout expired"</span>,</div>
              <div style={{ color: '#8b97a8' }}>&nbsp;&nbsp;"card": <span style={{ color: '#5f6b7a' }}>"•••• 4242 (masked)"</span></div>
              <div style={{ color: '#8b97a8' }}>{'}'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Endpoints({ d }: { d: Data }) {
  const cols = '1.6fr 90px 56px 56px 56px 56px 60px';
  return (
    <div style={{ ...card, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '11px 16px', borderBottom: '1px solid #212c39', fontWeight: 600, fontSize: 13 }}>
        Endpoints <span style={{ color: '#5f6b7a', fontWeight: 400 }}>· 42 routes</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: cols, padding: '8px 16px', borderBottom: '1px solid #212c39', fontSize: 10.5, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em' }}>
        <span>Route</span><span>Traffic</span><span style={{ textAlign: 'right' }}>p50</span><span style={{ textAlign: 'right' }}>p95</span><span style={{ textAlign: 'right' }}>p99</span><span style={{ textAlign: 'right' }}>Err</span><span style={{ textAlign: 'right' }}>rpm</span>
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {d.endpoints.map((e, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: cols, padding: '11px 16px', borderBottom: '1px solid #171f29', alignItems: 'center' }}>
            <span style={{ fontFamily: MONO, fontSize: 11.5, color: '#c7d2df', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.r}</span>
            <svg viewBox="0 0 100 24" preserveAspectRatio="none" style={{ width: 80, height: 22 }}><path d={e.spark} fill="none" stroke="#60a5fa" strokeWidth="1.5" /></svg>
            <span style={{ fontFamily: MONO, fontSize: 11, color: '#8b97a8', textAlign: 'right' }}>{e.p50}</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: '#c7d2df', textAlign: 'right' }}>{e.p95}</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: '#8b97a8', textAlign: 'right' }}>{e.p99}</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: e.errColor, textAlign: 'right' }}>{e.err}</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: '#8b97a8', textAlign: 'right' }}>{e.rpm}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Exceptions({ d }: { d: Data }) {
  return (
    <div style={{ display: 'flex', gap: 14, height: '100%' }}>
      <div style={{ width: 328, flex: 'none', ...card, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '11px 14px', borderBottom: '1px solid #212c39', fontWeight: 600, fontSize: 13 }}>
          Issues <span style={{ color: '#5f6b7a', fontWeight: 400 }}>· 4 unresolved</span>
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {d.exceptions.map((e, i) => (
            <div key={i} style={{ padding: '11px 14px', borderBottom: '1px solid #171f29', borderLeft: `2px solid ${e.active ? '#8b5cf6' : 'transparent'}`, background: e.active ? '#151b28' : 'transparent' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: e.dot, flex: 'none' }} />
                <span style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 600, color: e.titleColor, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.type}</span>
                <span style={{ marginLeft: 'auto', fontFamily: MONO, fontSize: 10.5, color: '#8b97a8', flex: 'none' }}>{e.count}</span>
              </div>
              <div style={{ fontSize: 11, color: '#8b97a8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.msg}</div>
              <div style={{ fontFamily: MONO, fontSize: 10, color: '#5f6b7a', marginTop: 3 }}>{e.route} · {e.ago}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 0, ...card, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid #212c39' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: MONO, fontSize: 14, fontWeight: 600, color: '#f87171' }}>NullReferenceException</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: '#8b97a8', padding: '2px 7px', border: '1px solid #2c3848', borderRadius: 20 }}>×128</span>
          </div>
          <div style={{ fontSize: 12, color: '#8b97a8', marginTop: 4 }}>Object reference not set to an instance of an object.</div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 20 }}>
            <div><div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em' }}>First seen</div><div style={{ fontFamily: MONO, fontSize: 12, color: '#c7d2df' }}>3d ago</div></div>
            <div><div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em' }}>Route</div><div style={{ fontFamily: MONO, fontSize: 12, color: '#c7d2df' }}>/api/orders/{'{id}'}</div></div>
            <div><div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em' }}>Correlated</div><div style={{ fontFamily: MONO, fontSize: 12, color: '#8b5cf6' }}>req 4b1f9c2a →</div></div>
          </div>
          <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
            <div style={{ fontSize: 10, color: '#5f6b7a', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 6 }}>Stack trace</div>
            <div style={{ fontFamily: MONO, fontSize: 11, lineHeight: 1.75, background: '#0b0f14', border: '1px solid #212c39', borderRadius: 8, padding: '11px 13px', color: '#8b97a8' }}>
              <div><span style={{ color: '#5f6b7a' }}>at</span> Payments.Orders.<span style={{ color: '#c7d2df' }}>OrderService.Resolve</span>(Int32 id) <span style={{ color: '#5f6b7a' }}>in OrderService.cs:</span><span style={{ color: '#fbbf24' }}>line 84</span></div>
              <div><span style={{ color: '#5f6b7a' }}>at</span> Payments.Api.<span style={{ color: '#c7d2df' }}>OrdersController.Get</span>(Int32 id) <span style={{ color: '#5f6b7a' }}>in OrdersController.cs:</span><span style={{ color: '#fbbf24' }}>line 42</span></div>
              <div><span style={{ color: '#5f6b7a' }}>at</span> lambda_method(Closure, Object, Object[])</div>
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid #212c39' }}><span style={{ color: '#f87171' }}>→ Inner:</span> <span style={{ color: '#c7d2df' }}>KeyNotFoundException</span> <span style={{ color: '#5f6b7a' }}>— tenant "acme-co" missing pricing table</span></div>
              <div><span style={{ color: '#5f6b7a' }}>&nbsp;&nbsp;at</span> Payments.Pricing.<span style={{ color: '#c7d2df' }}>PriceBook.Get</span>(String tenant) <span style={{ color: '#5f6b7a' }}>in PriceBook.cs:</span><span style={{ color: '#fbbf24' }}>line 19</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Runtime({ d }: { d: Data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {d.runtimeStats.map((s) => (
          <div key={s.label} style={{ ...card, padding: '13px 14px', display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 11, color: '#8b97a8', textTransform: 'uppercase', letterSpacing: '.04em' }}>{s.label}</span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 600, color: '#e7eef6', lineHeight: 1 }}>
              {s.value}<span style={{ fontSize: 12, color: '#5f6b7a', fontWeight: 400 }}> {s.unit}</span>
            </span>
            <div style={{ height: 4, borderRadius: 3, background: '#212c39', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: s.pct, background: s.barColor }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flex: 1, minHeight: 0 }}>
        <div style={{ ...card, padding: '14px 16px', display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600, fontSize: 13, marginBottom: 6 }}>CPU %</span>
          <svg viewBox="0 0 640 180" preserveAspectRatio="none" style={{ width: '100%', flex: 1 }}>
            <defs>
              <linearGradient id="cpug" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#60a5fa" stopOpacity=".26" />
                <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={d.rt.cpuArea} fill="url(#cpug)" />
            <path d={d.rt.cpuLine} fill="none" stroke="#60a5fa" strokeWidth="1.8" />
          </svg>
        </div>
        <div style={{ ...card, padding: '14px 16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>GC collections</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: '#8b97a8' }}>gen0 · gen1 · gen2</span>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 8, paddingTop: 8 }}>
            {d.gcBars.map((b, i) => (
              <div key={i} style={{ flex: 1, height: b.h, background: b.color, borderRadius: '3px 3px 0 0' }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Health({ d }: { d: Data }) {
  return (
    <div style={{ ...card, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #212c39', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontWeight: 600, fontSize: 13 }}>Dependency health</span>
        <span style={{ fontFamily: MONO, fontSize: 11, color: '#fbbf24', padding: '2px 9px', border: '1px solid #3a3420', background: '#1c1a10', borderRadius: 20 }}>Degraded · 1 down</span>
        <span style={{ marginLeft: 'auto', fontFamily: MONO, fontSize: 11, color: '#8b97a8' }}>checks every 15s</span>
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {d.health.map((h, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderBottom: '1px solid #171f29' }}>
            <div style={{ width: 9, height: 9, borderRadius: '50%', background: h.color, boxShadow: `0 0 8px ${h.glow}`, flex: 'none' }} />
            <div style={{ width: 180, flex: 'none' }}>
              <div style={{ fontSize: 12.5, color: '#e7eef6' }}>{h.name}</div>
              <div style={{ fontFamily: MONO, fontSize: 10.5, color: '#5f6b7a' }}>{h.kind}</div>
            </div>
            <div style={{ flex: 1, display: 'flex', gap: 2, alignItems: 'center' }}>
              {h.history.map((bar, j) => (
                <div key={j} style={{ width: 5, height: bar.h, borderRadius: 1, background: bar.color }} />
              ))}
            </div>
            <span style={{ fontFamily: MONO, fontSize: 11.5, color: h.color, width: 64, textAlign: 'right', flex: 'none' }}>{h.latency}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
