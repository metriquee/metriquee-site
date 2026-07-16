/**
 * All marketing copy + data — ported verbatim from Metriquee Site.dc.html renderVals().
 * Unicode escapes in the source are written here as their real characters.
 */
import { AC, ICON, type IconKey, type ScreenKey } from './icons';

export interface NavLink {
  label: string;
  to: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Security', to: '/security' },
  { label: 'Docs', to: '/docs' },
];

/* ---------- Trust band logos ---------- */
export interface Logo {
  name: string;
  icon: string;
}
export const LOGOS: Logo[] = [
  { name: 'Northwind', icon: 'M12 2l9 5v10l-9 5-9-5V7z' },
  { name: 'Contoso', icon: 'M12 3a9 9 0 100 18 9 9 0 000-18z' },
  { name: 'Meridian', icon: 'M3 12h18M12 3v18' },
  { name: 'Basalt', icon: 'M4 20L12 4l8 16z' },
  { name: 'Quanta', icon: 'M4 4h7v7H4zM13 13h7v7h-7z' },
];

/* ---------- Capabilities grid ---------- */
export interface Capability {
  name: string;
  icon: string;
  accent: string;
  desc: string;
}
export const CAPABILITIES: Capability[] = [
  { name: 'Overview', icon: ICON.grid, accent: AC.overview, desc: 'RPS, error rate, latency percentiles and the latest exceptions on one screen.' },
  { name: 'HTTP Requests', icon: ICON.list, accent: AC.requests, desc: 'Searchable request log with a drawer for headers, bodies and traceId.' },
  { name: 'Endpoints', icon: ICON.route, accent: AC.endpoints, desc: 'Per-route p50/p95/p99, error % and throughput — clickable into requests.' },
  { name: 'Exceptions', icon: ICON.alert, accent: AC.exceptions, desc: 'Grouped issues with stack traces, inner chains and request cross-links.' },
  { name: 'Runtime', icon: ICON.cpu, accent: AC.runtime, desc: 'CPU, memory, GC by generation and thread-pool saturation.' },
  { name: 'Health', icon: ICON.pulse, accent: AC.health, desc: 'Dependency checks with a rolling status-history timeline.' },
  { name: 'Apps & API keys', icon: ICON.key, accent: 'var(--brand)', desc: 'Multi-app, multi-env management with a key register/reveal flow.' },
  { name: 'Settings', icon: ICON.gear, accent: 'var(--muted)', desc: 'Retention, field masking, capture toggles and team management.' },
];

/* ---------- Problem / solution ---------- */
export const PAINS: string[] = [
  'Per-event and per-seat bills that spike exactly when you have an incident.',
  'Request bodies, headers and stack traces copied to a vendor’s cloud.',
  'Sampling that drops the one trace you needed to debug the outage.',
  'Vendor lock-in — your history lives in a format you can’t export.',
];
export const GAINS: string[] = [
  'Flat per-instance license. Volume never changes the price.',
  'Collector, dashboard and datastore all run inside your own VPC.',
  'Every request captured — no sampling, full fidelity by default.',
  'Open-core and Postgres-backed. Your data, in a schema you own.',
];

/* ---------- Data ownership strip ---------- */
export interface Ownership {
  t: string;
  icon: string;
}
export const OWNERSHIP: Ownership[] = [
  { t: 'Nothing egresses to Metriquee servers', icon: ICON.no },
  { t: 'Backed by your own Postgres instance', icon: ICON.db },
  { t: 'Air-gap and on-prem friendly', icon: ICON.shield },
];

/* ---------- Get started steps (home) ---------- */
export interface Step {
  n: string;
  title: string;
  desc: string;
  prompt: string;
  code: string;
}
export const STEPS: Step[] = [
  { n: '1', title: 'Run the collector', desc: 'One container, language-agnostic. Listens on the OTLP port for your services.', prompt: '$', code: 'docker run -d metriquee/collector' },
  { n: '2', title: 'Add the SDK', desc: 'Install the package for your stack — .NET, Node, Python, Go or Java.', prompt: '$', code: 'pip install metriquee' },
  { n: '3', title: 'See first request', desc: 'Wire up the middleware, hit an endpoint, watch it appear live.', prompt: '›', code: 'app.use(metriquee())' },
];

/* ---------- Feature rows ---------- */
export interface RowData {
  eyebrow: string;
  title: string;
  desc: string;
  bullets: string[];
  screen: ScreenKey;
}
export interface FeatureRowMeta extends RowData {
  accent: string;
  w: number;
  url: string;
  reverse: boolean;
}

const ROW_DATA: Record<ScreenKey, RowData> = {
  overview: {
    eyebrow: 'Overview',
    title: 'The whole app on one screen',
    desc: 'The numbers you check first, without hunting: request rate, error rate, latency percentiles, CPU, memory and the latest exceptions — scoped to one app and environment.',
    bullets: ['RPS, error rate and p50/p95/p99 at a glance', 'CPU and memory trend inline', 'Latest exceptions surfaced automatically', 'Scoped per app and per environment'],
    screen: 'overview',
  },
  requests: {
    eyebrow: 'HTTP Requests',
    title: 'Every request, fully inspectable',
    desc: 'A searchable, filterable log of live traffic. Click any row for a detail drawer with headers, masked bodies, structured JSON and the traceId that ties it all together.',
    bullets: ['Full-text search across path, status and headers', 'Automatic masking of secrets and PII', 'Structured JSON bodies, truncated safely', 'One click to the correlated trace'],
    screen: 'requests',
  },
  endpoints: {
    eyebrow: 'Endpoints',
    title: 'Per-route aggregates that click through',
    desc: 'Every route with p50/p95/p99, error % and throughput. Spot the slow endpoint, then click straight into its filtered request log.',
    bullets: ['p50 / p95 / p99 per route', 'Error % and requests-per-minute', 'Inline traffic sparklines', 'Click into the matching requests'],
    screen: 'endpoints',
  },
  exceptions: {
    eyebrow: 'Exceptions',
    title: 'Group the noise, keep the stack trace',
    desc: 'Exceptions roll up into issues with counts and trends. Open one for the full stack trace, the inner-exception chain and the exact request that threw it.',
    bullets: ['Fingerprinted grouping with occurrence counts', 'Inner-exception chains, fully expanded', 'Cross-linked to the originating request', 'Trends that surface regressions immediately'],
    screen: 'exceptions',
  },
  runtime: {
    eyebrow: 'Runtime metrics',
    title: 'Runtime internals, in detail',
    desc: 'CPU, working set, GC collections by generation and thread-pool saturation — the runtime signals that explain the latency you’re seeing, across .NET, JVM, Go and Node services.',
    bullets: ['CPU and memory over time', 'GC / allocator activity by generation', 'Thread-pool and worker utilization', 'Pause and stop-the-world timing'],
    screen: 'runtime',
  },
  health: {
    eyebrow: 'Health',
    title: 'Know before your users do',
    desc: 'Dependency health checks with a rolling status-history timeline. Postgres, Redis, blob storage, downstream services — one glance tells you what’s degraded.',
    bullets: ['Pluggable checks for any dependency', 'Rolling status-history timeline', 'Latency per check, per interval', 'Degraded and down states surfaced up top'],
    screen: 'health',
  },
};

const withMeta = (k: ScreenKey, i: number, w: number): FeatureRowMeta => ({
  ...ROW_DATA[k],
  accent: AC[ROW_DATA[k].screen],
  w,
  url: 'app.metriquee.io/' + ROW_DATA[k].screen,
  reverse: i % 2 === 1,
});

export const HOME_ROWS: FeatureRowMeta[] = (['requests', 'exceptions', 'health'] as ScreenKey[]).map((k, i) => withMeta(k, i, 540));
export const FEATURE_ROWS: FeatureRowMeta[] = (['overview', 'requests', 'endpoints', 'exceptions', 'runtime', 'health'] as ScreenKey[]).map((k, i) => withMeta(k, i, 560));

/* ---------- Extra features (Features page) ---------- */
export const EXTRA_FEATURES: Capability[] = [
  { name: 'Apps & API keys', icon: ICON.key, accent: 'var(--brand)', desc: 'Manage many apps and environments from one install. Register an app, reveal its key once, and rotate it without redeploying the collector.' },
  { name: 'Settings & policies', icon: ICON.gear, accent: 'var(--brand)', desc: 'Control exactly what is captured: field-masking rules, body truncation limits, per-environment retention, capture toggles and team access.' },
];

/* ---------- Pricing tiers ---------- */
export interface Tier {
  name: string;
  tagline: string;
  price: string;
  unit: string;
  sub: string;
  cta: string;
  to: string;
  primary: boolean;
  highlight: boolean;
  badge: string;
  incLabel: string;
  features: string[];
}
export const TIERS: Tier[] = [
  {
    name: 'Community',
    tagline: 'The open-core, free to self-host forever.',
    price: '$0',
    unit: '/ forever',
    sub: 'Apache-2.0 · unlimited instances',
    cta: 'Start self-hosting',
    to: '/docs',
    primary: false,
    highlight: false,
    badge: 'OPEN SOURCE',
    incLabel: 'Includes',
    features: ['All eight dashboard surfaces', 'Full-fidelity capture, no sampling', 'Postgres-backed, your data', '7-day retention (configurable)', 'Community support on GitHub'],
  },
  {
    name: 'Team',
    tagline: 'For teams that want policies, retention and support.',
    price: '$149',
    unit: '/ instance / mo',
    sub: '14-day trial · billed per instance',
    cta: 'Start free trial',
    to: '/docs',
    primary: true,
    highlight: true,
    badge: 'MOST POPULAR',
    incLabel: 'Everything in Community, plus',
    features: ['Long / custom data retention', 'Field-masking & capture policies', 'Team management & roles', 'Email support, next-business-day', 'Guided upgrades'],
  },
  {
    name: 'Enterprise',
    tagline: 'For regulated and air-gapped environments.',
    price: 'Custom',
    unit: '',
    sub: 'Annual · volume licensing',
    cta: 'Book a demo',
    to: '/security',
    primary: false,
    highlight: false,
    badge: 'SELF-HOSTED',
    incLabel: 'Everything in Team, plus',
    features: ['SSO / SAML & SCIM', 'Air-gapped & on-prem install', 'Audit logging & RBAC', 'SLA & priority support', 'Dedicated onboarding'],
  },
];

/* ---------- Comparison table ---------- */
export type CompareValue = boolean | string;
export interface CompareRow {
  label: string;
  values: [CompareValue, CompareValue, CompareValue];
}
export const COMPARE: CompareRow[] = [
  { label: 'All 8 dashboard surfaces', values: [true, true, true] },
  { label: 'Full-fidelity capture', values: [true, true, true] },
  { label: 'Data retention', values: ['7 days', 'custom', 'unlimited'] },
  { label: 'Field-masking policies', values: [false, true, true] },
  { label: 'Team roles & management', values: [false, true, true] },
  { label: 'SSO / SAML & audit log', values: [false, false, true] },
  { label: 'Support', values: ['community', 'email', 'SLA'] },
];

/* ---------- FAQ ---------- */
export interface Faq {
  q: string;
  a: string;
}
export const FAQS: Faq[] = [
  { q: 'What does "per instance" mean?', a: 'One license covers one running Metriquee server, regardless of how many engineers view it or how many requests it ingests. Add apps and environments freely.' },
  { q: 'Is the Community edition really free?', a: 'Yes. The open-core is Apache-2.0 and free to self-host with no instance limit. Paid tiers add retention, policies and support — not core functionality.' },
  { q: 'Where is my data stored?', a: 'In a Postgres database you run inside your own network. Metriquee never receives request bodies, headers or stack traces — only a license heartbeat.' },
  { q: 'Can we run it fully air-gapped?', a: 'On the Enterprise tier, yes. The install supports offline license activation with no outbound connectivity required.' },
];

/* ---------- Security topology ---------- */
export interface TopologyNode {
  name: string;
  sub: string;
  icon: string;
  arrow: boolean;
}
export const TOPOLOGY: TopologyNode[] = [
  { name: 'Your app + SDK', sub: 'any language', icon: ICON.code, arrow: true },
  { name: 'Collector', sub: 'OTLP ingest', icon: ICON.server, arrow: true },
  { name: 'Metriquee', sub: 'dashboard', icon: ICON.grid, arrow: true },
  { name: 'Postgres', sub: 'your database', icon: ICON.db, arrow: false },
];

/* ---------- Security cards ---------- */
export interface SecurityCard {
  name: string;
  icon: string;
  accent: string;
  desc: string;
}
export const SECURITY_CARDS: SecurityCard[] = [
  { name: 'Field masking', icon: ICON.eye, accent: '#7b42bc', desc: 'Declare which headers and body fields to mask or drop. Tokens, cards and PII are redacted at the collector, before anything is stored.' },
  { name: 'Body truncation', icon: ICON.code, accent: '#7b42bc', desc: 'Bodies are captured as structured JSON and truncated to a configurable size cap, so a large payload can never bloat or leak into storage.' },
  { name: 'Retention you control', icon: ICON.clock, accent: '#7b42bc', desc: 'Set retention per environment. Data ages out on your schedule, in your database — no vendor holding history hostage.' },
  { name: 'No outbound telemetry', icon: ICON.no, accent: '#7b42bc', desc: 'The only connection to Metriquee is a periodic license heartbeat. Request data is architecturally incapable of reaching us.' },
  { name: 'SSO, RBAC & audit', icon: ICON.users, accent: '#7b42bc', desc: 'On Enterprise, wire up SAML/SCIM, scope access with roles, and keep an audit log of who viewed what.' },
  { name: 'Air-gap ready', icon: ICON.shield, accent: '#7b42bc', desc: 'Offline license activation and no runtime dependency on the public internet make fully air-gapped deployments a first-class path.' },
];

/* ---------- Docs ---------- */
export const DOC_NAV: string[] = ['Overview', 'Run the collector', 'Add the SDK', 'Configure capture', 'Register an app', 'See your first request'];

export interface Lang {
  id: string;
  label: string;
  install: string;
  configLang: string;
  config: string;
}
export const LANGS: Lang[] = [
  {
    id: 'dotnet',
    label: '.NET',
    install: 'dotnet add package Metriquee',
    configLang: 'csharp',
    config: 'builder.Services.AddMetriquee(o =>\n{\n    o.CollectorUrl = "http://localhost:4318";\n    o.AppName      = "payments-api";\n    o.Environment  = "prod";\n    o.MaskHeaders  = ["authorization", "cookie"];\n});\n\nvar app = builder.Build();\napp.MapMetriquee();',
  },
  {
    id: 'node',
    label: 'Node.js',
    install: 'npm install @metriquee/node',
    configLang: 'javascript',
    config: 'const { Metriquee } = require("@metriquee/node");\n\nMetriquee.init({\n  collectorUrl: "http://localhost:4318",\n  appName: "payments-api",\n  environment: "prod",\n  maskHeaders: ["authorization", "cookie"],\n});\n\napp.use(Metriquee.middleware());',
  },
  {
    id: 'python',
    label: 'Python',
    install: 'pip install metriquee',
    configLang: 'python',
    config: 'from metriquee import Metriquee\n\nmq = Metriquee(\n    collector_url="http://localhost:4318",\n    app_name="payments-api",\n    environment="prod",\n    mask_headers=["authorization", "cookie"],\n)\n\napp.add_middleware(mq.middleware)',
  },
  {
    id: 'go',
    label: 'Go',
    install: 'go get github.com/metriquee/metriquee-go',
    configLang: 'go',
    config: 'mq := metriquee.New(metriquee.Config{\n    CollectorURL: "http://localhost:4318",\n    AppName:      "payments-api",\n    Environment:  "prod",\n    MaskHeaders:  []string{"authorization", "cookie"},\n})\n\nrouter.Use(mq.Middleware())',
  },
  {
    id: 'java',
    label: 'Java',
    install: 'implementation "io.metriquee:metriquee-spring:1.4"',
    configLang: 'java',
    config: 'Metriquee.builder()\n    .collectorUrl("http://localhost:4318")\n    .appName("payments-api")\n    .environment("prod")\n    .maskHeaders("authorization", "cookie")\n    .register();',
  },
];

export interface DocStep {
  n: string;
  title: string;
  lang: string;
  desc: string;
  code: string;
}
export function buildDocSteps(l: Lang): DocStep[] {
  return [
    {
      n: '1',
      title: 'Run the collector',
      lang: 'bash',
      desc: 'The collector receives telemetry over OTLP and writes to your Postgres. It is language-agnostic — run one per environment, beside your services.',
      code: 'docker run -d --name metriquee-collector \\\n  -p 4318:4318 \\\n  -e MQ_POSTGRES="Host=db;Database=metriquee" \\\n  metriquee/collector:latest',
    },
    {
      n: '2',
      title: 'Add the SDK',
      lang: 'bash',
      desc: `Install the Metriquee package for ${l.label}. Every supported language ships its own idiomatic SDK against the same collector.`,
      code: l.install,
    },
    {
      n: '3',
      title: 'Configure capture',
      lang: l.configLang,
      desc: 'Point the SDK at the collector and register the middleware. Masking and truncation have safe defaults you can tighten later.',
      code: l.config,
    },
    {
      n: '4',
      title: 'Register an app & key',
      lang: 'bash',
      desc: 'Create the app in the dashboard, reveal its API key once, and set it as an environment variable for the SDK.',
      code: 'export MQ_API_KEY="mq_live_7be20a1f9c2a4b11"',
    },
    {
      n: '5',
      title: 'See your first request',
      lang: 'bash',
      desc: 'Send any request to your service. It should appear in the Requests view within a second or two.',
      code: 'curl https://localhost:5001/api/orders/8821',
    },
  ];
}

/* ---------- Footer ---------- */
export interface FooterCol {
  title: string;
  links: { label: string; to: string }[];
}
export const FOOTER_COLS: FooterCol[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Security', to: '/security' },
      { label: 'Get started', to: '/docs' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', to: '/docs' },
      { label: 'Quickstart', to: '/docs' },
      { label: 'Changelog', to: '/docs' },
      { label: 'GitHub', to: '/docs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/' },
      { label: 'Contact', to: '/security' },
      { label: 'License', to: '/pricing' },
      { label: 'Status', to: '/security' },
    ],
  },
];

export type { IconKey };
