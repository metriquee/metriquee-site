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
  { name: 'Apps & API keys', icon: ICON.key, accent: 'var(--mq-primary)', desc: 'Multi-app, multi-env management with a key register/reveal flow.' },
  { name: 'Settings', icon: ICON.gear, accent: 'var(--mq-slate)', desc: 'Retention, field masking, capture toggles and team management.' },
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
  'Ingest API, dashboard and datastore all run inside your own VPC.',
  'Every request captured — no sampling, full fidelity by default.',
  'Open-core, and every datastore runs on your side. Your data, in databases you own.',
];

/* ---------- Data ownership strip ---------- */
export interface Ownership {
  t: string;
  icon: string;
}
export const OWNERSHIP: Ownership[] = [
  { t: 'Nothing egresses to Metriquee servers', icon: ICON.no },
  { t: 'Backed by datastores you run and own', icon: ICON.db },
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
  { n: '1', title: 'Install the stack', desc: 'One guided installer brings up the whole thing with Docker Compose, inside your network.', prompt: '$', code: 'curl -fsSL .../install.sh | bash' },
  { n: '2', title: 'Add the agent', desc: 'Drop-in middleware for ASP.NET Core. Register an app in the dashboard for its connection string.', prompt: '$', code: 'dotnet add package Metriquee.NetCore' },
  { n: '3', title: 'See first request', desc: 'Two calls to wire it up, hit an endpoint, watch it appear live.', prompt: '›', code: 'app.UseMetriquee()' },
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
    desc: 'CPU, working set, GC collections by generation and thread-pool saturation — the .NET runtime signals that explain the latency you’re seeing, sampled on an interval you set.',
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
  { name: 'Apps & API keys', icon: ICON.key, accent: 'var(--mq-primary)', desc: 'Manage many apps and environments from one install. Register an app, reveal its key once, and rotate it without redeploying the ingest API.' },
  { name: 'Settings & policies', icon: ICON.gear, accent: 'var(--mq-primary)', desc: 'Control exactly what is captured: field-masking rules, body truncation limits, per-environment retention, capture toggles and team access.' },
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
    features: ['All eight dashboard surfaces', 'Full-fidelity capture, no sampling', 'Your own datastores, your data', '7-day retention (configurable)', 'Community support on GitHub'],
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
  { q: 'Where is my data stored?', a: 'In MongoDB, MinIO and Elasticsearch instances you run inside your own network. Metriquee never receives request bodies, headers or stack traces — only a license heartbeat.' },
  { q: 'Can we run it fully air-gapped?', a: 'On the Enterprise tier, yes. The install supports offline license activation with no outbound connectivity required.' },
];

/* ---------- Security topology ---------- */
export interface TopologyNode {
  name: string;
  sub: string;
  icon: string;
  arrow: boolean;
}
// Mirrors the flow diagram in SelfHosted/README.md: the ingest API only
// validates the key and enqueues; the worker does the persisting and indexing.
export const TOPOLOGY: TopologyNode[] = [
  { name: 'Your app + agent', sub: 'ASP.NET Core', icon: ICON.code, arrow: true },
  { name: 'Ingest API', sub: 'X-Api-Key · enqueue', icon: ICON.server, arrow: true },
  { name: 'Worker', sub: 'persist · index', icon: ICON.cpu, arrow: true },
  { name: 'Your datastores', sub: 'Mongo · MinIO · Elastic', icon: ICON.db, arrow: false },
];

/* ---------- Security cards ---------- */
export interface SecurityCard {
  name: string;
  icon: string;
  accent: string;
  desc: string;
}
export const SECURITY_CARDS: SecurityCard[] = [
  { name: 'Field masking', icon: ICON.eye, accent: 'var(--mq-primary)', desc: 'Declare which headers and body fields to mask or drop. Tokens, cards and PII are redacted at the ingest API, before anything is stored.' },
  { name: 'Body truncation', icon: ICON.code, accent: 'var(--mq-primary)', desc: 'Bodies are captured as structured JSON and truncated to a configurable size cap, so a large payload can never bloat or leak into storage.' },
  { name: 'Retention you control', icon: ICON.clock, accent: 'var(--mq-primary)', desc: 'Set retention per environment. Data ages out on your schedule, in your database — no vendor holding history hostage.' },
  { name: 'No outbound telemetry', icon: ICON.no, accent: 'var(--mq-primary)', desc: 'The only connection to Metriquee is a periodic license heartbeat. Request data is architecturally incapable of reaching us.' },
  { name: 'SSO, RBAC & audit', icon: ICON.users, accent: 'var(--mq-primary)', desc: 'On Enterprise, wire up SAML/SCIM, scope access with roles, and keep an audit log of who viewed what.' },
  { name: 'Air-gap ready', icon: ICON.shield, accent: 'var(--mq-primary)', desc: 'Offline license activation and no runtime dependency on the public internet make fully air-gapped deployments a first-class path.' },
];

/* ---------- Docs ----------
 * Mirrors the two source READMEs so this page cannot drift from the product:
 *   - SelfHosted/README.md                     — install the stack, register an app
 *   - Packages/metriquee-netcore/README.md     — add the agent, configure the sender
 * Anything shown here should be copy-pasteable against a real install.
 */
export const DOC_NAV: string[] = [
  'Install the stack',
  'Create an operator account',
  'Register an app',
  'Choose your package',
  'Wire up the middleware',
  'Tune what is captured',
  'See your first request',
];

export interface InstallMethod {
  id: string;
  label: string;
  lang: string;
  code: string;
  note: string;
}
export const INSTALL_METHODS: InstallMethod[] = [
  {
    id: 'linux',
    label: 'Linux / macOS',
    lang: 'bash',
    code: 'curl -fsSL https://raw.githubusercontent.com/metriquee/metriquee-self-hosted/main/infrastructure/install.sh | bash',
    note: 'The guided installer checks for Docker, fetches the project, asks a few questions (production vs development, credentials, ports), writes a .env, and starts the whole stack.',
  },
  {
    id: 'windows',
    label: 'Windows',
    lang: 'powershell',
    code: 'irm https://raw.githubusercontent.com/metriquee/metriquee-self-hosted/main/infrastructure/install.ps1 | iex',
    note: 'The same guided installer, PowerShell edition. Needs Docker Desktop with Compose enabled.',
  },
];

/**
 * Agent packages. Only the .NET Core agent exists today — the rest are marked
 * coming soon rather than advertised as shipping. Keep `status` honest: an
 * entry only becomes 'available' once its package is actually published.
 */
export interface AgentPackage {
  id: string;
  label: string;
  sub: string;
  status: 'available' | 'soon';
  install?: string;
}
export const PACKAGES: AgentPackage[] = [
  {
    id: 'dotnet',
    label: '.NET Core',
    sub: 'ASP.NET Core · .NET 9',
    status: 'available',
    install: 'dotnet add package Metriquee.NetCore',
  },
  { id: 'java', label: 'Java', sub: 'Spring Boot', status: 'soon' },
  { id: 'python', label: 'Python', sub: 'FastAPI · Django', status: 'soon' },
  { id: 'go', label: 'Go', sub: 'net/http · Gin', status: 'soon' },
];

/** Compose defaults, straight from the self-hosted README. */
export const PORTS: { url: string; service: string }[] = [
  { url: 'http://localhost:3000', service: 'Dashboard' },
  { url: 'http://localhost:5000', service: 'Ingest API' },
  { url: 'http://localhost:5001', service: 'Query API' },
  { url: 'http://localhost:15672', service: 'RabbitMQ management' },
  { url: 'http://localhost:9001', service: 'MinIO console' },
];

export interface DocStep {
  n: string;
  title: string;
  desc: string;
  /** Steps that are pure dashboard actions have no snippet. */
  lang?: string;
  code?: string;
  /** Renders a custom block instead of a code snippet. */
  slot?: 'packages';
}
export function buildDocSteps(m: InstallMethod): DocStep[] {
  return [
    {
      n: '1',
      title: 'Install the stack',
      lang: m.lang,
      desc: m.note,
      code: m.code,
    },
    {
      n: '2',
      title: 'Create an operator account',
      desc: 'Open the dashboard at http://localhost:3000 and sign up. Anyone who can reach this instance can create an operator account, so put it behind your own network controls before exposing it.',
    },
    {
      n: '3',
      title: 'Register an app',
      lang: 'text',
      desc: 'In the dashboard, go to Apps & API keys → Register app. Copy the connection string it hands back — it combines the ingest endpoint and the API key, and it is shown to you once.',
      code: 'https://mq_live_abc123@ingest.example.com',
    },
    {
      n: '4',
      title: 'Choose your package',
      slot: 'packages',
      desc: 'The agent is drop-in middleware that captures requests, unhandled exceptions, runtime metrics and health with no per-endpoint wiring. Pick the one for your stack to read its implementation guide.',
    },
    {
      n: '5',
      title: 'Wire up the middleware',
      lang: 'csharp',
      desc: 'Two calls: register the services, then add the middleware. Paste the connection string from step 3 and switch the sink from ILogger over to HTTP.',
      code: `using Metriquee.NetCore.Extensions;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddMetriquee(opts =>
{
    opts.Sender.EnableLoggerSink = false;  // stop writing to ILogger
    opts.Sender.EnableSenderSink = true;   // send over HTTP instead
    opts.Sender.ConnectionString = "https://mq_live_abc123@ingest.example.com";

    opts.Resource.Environment = "Production";
    opts.Resource.Release     = "1.4.2";   // your CI build or git tag
});

var app = builder.Build();
app.UseMetriquee();
app.Run();`,
    },
    {
      n: '6',
      title: 'Tune what is captured',
      lang: 'json',
      desc: 'Every option can be bound from configuration instead. Bodies are off by default; sensitive headers and masked JSON fields are replaced with *** before anything is recorded.',
      code: `{
  "Metriquee": {
    "Sender":     { "EnableSenderSink": true, "ConnectionString": "https://mq_live_abc123@ingest.example.com" },
    "Http":       { "ShouldCaptureRequestBody": true, "MaxBodyBytes": 4096, "MaskedFields": ["password", "secret"] },
    "Exceptions": { "MaxStackTraceLines": 100 },
    "Metrics":    { "IntervalSeconds": 30 },
    "Health":     { "IntervalSeconds": 60 }
  }
}`,
    },
    {
      n: '7',
      title: 'See your first request',
      lang: 'bash',
      desc: 'Hit any route on your instrumented app. Ingestion is asynchronous — the ingest API validates the key and enqueues, then the worker persists and indexes — so give it a second or two before it lands in the Requests view.',
      code: 'curl http://localhost:8080/api/orders/8821',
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
