import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/landing/Icon.astro';

import overview from '../assets/screenshots/overview.png';
import exceptionDetail from '../assets/screenshots/exception-detail.png';
import logs from '../assets/screenshots/logs.png';
import trace from '../assets/screenshots/trace.png';
import uptime from '../assets/screenshots/uptime.png';
import alerts from '../assets/screenshots/alerts.png';
import auditLog from '../assets/screenshots/audit-log.png';

// Every line here must describe what the released product does today (site rule S1).
// The cards cover what the product tour (story, below) does not show.
export const features: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'metrics',
    title: 'Runtime metrics',
    text: 'CPU, working set, managed heap, GC collections, thread pool and requests per second over time.',
  },
  {
    icon: 'health',
    title: 'Health checks',
    text: 'Your own checks, each on its own interval, rolled up into one status per app with history.',
  },
  {
    icon: 'tags',
    title: 'Environments and releases',
    text: 'Filter every view by environment, release and host. Attach your own user and tags to each request.',
  },
  {
    icon: 'clock',
    title: 'Retention per app',
    text: 'Days to keep, or Unlimited, for each app and kind of data. A change also applies to what is already stored.',
  },
  {
    icon: 'download',
    title: 'Export',
    text: 'Download requests, exceptions or logs as CSV or JSON, up to 100,000 rows, with the filters you set.',
  },
  {
    icon: 'server',
    title: 'Watches itself',
    text: 'A System status page for Metriquee’s own services, stores and host, with an alert when any of them goes down.',
  },
];

/** One step of the product tour. `video` stays empty until the recording for that step exists;
 *  the poster screenshot is shown in its place (and always on phones). */
export type StoryStep = {
  id: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  docs: string;
  poster: ImageMetadata;
  alt: string;
  video?: { light: string; dark: string };
};

export const story: StoryStep[] = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Every app at a glance',
    text: 'Requests, throughput, error rate and latency percentiles, from the last 15 minutes to 7 days, refreshing live while you watch.',
    points: [
      'Filter by environment, release and host',
      'Endpoints sorted by traffic, error rate or p95',
      'Open any request for its headers, bodies and trace',
    ],
    docs: '/docs/dashboard/overview/',
    poster: overview,
    alt: 'An app’s overview with requests, throughput, error rate, latency, CPU and memory charts',
  },
  {
    id: 'errors',
    label: 'Errors',
    title: 'Exceptions become issues',
    text: 'Exceptions are grouped by type and your own stack frames. Assign one, resolve it, or ignore it; if it comes back, it is marked Regressed.',
    points: [
      'Stack trace with inner exceptions',
      'Assignee and comments on every issue',
      'Recent occurrences with environment, release and user',
    ],
    docs: '/docs/dashboard/errors/',
    poster: exceptionDetail,
    alt: 'An exception group with its stack trace, occurrences and the resolve, ignore and assign controls',
  },
  {
    id: 'logs',
    label: 'Logs',
    title: 'Logs you can actually search',
    text: 'Your app’s ILogger output with level, category and properties, and full-text search across requests, errors and logs.',
    points: [
      'Change log levels per category, no restart',
      'Every entry links to the request that wrote it',
      'Search results with highlights',
    ],
    docs: '/docs/dashboard/logs-and-search/',
    poster: logs,
    alt: 'The logs page with level, category and message columns',
  },
  {
    id: 'traces',
    label: 'Traces',
    title: 'Follow one request through every service',
    text: 'OpenTelemetry spans as a waterfall, next to the requests, exceptions and logs that share the same trace id.',
    points: [
      'Spans over OTLP, from .NET or any other language',
      'The slow span stands out at a glance',
      'One click from a request to its whole trace',
    ],
    docs: '/docs/dashboard/traces/',
    poster: trace,
    alt: 'A trace waterfall with nested spans and their durations',
  },
  {
    id: 'uptime',
    label: 'Uptime and SLOs',
    title: 'Know it is down before your users do',
    text: 'URL checks run from your own server, and SLOs track an error budget over your app’s real requests.',
    points: [
      'Status, keyword, response time and TLS expiry',
      'Uptime and latency for 24 hours, 7 and 30 days',
      'Availability or latency objectives with a burn-rate alert',
    ],
    docs: '/docs/dashboard/uptime-and-slos/',
    poster: uptime,
    alt: 'The uptime page with checks, their uptime percentage and a latency chart',
  },
  {
    id: 'alerts',
    label: 'Alerts',
    title: 'Alerts where your team already is',
    text: 'Rules on error rate, p95 latency, new and regressed issues, uptime, SLO burn or silence, sent to Telegram or any webhook.',
    points: [
      'Info, warning and critical severities',
      'Cooldown and a message when it recovers',
      'A full history of what fired and when',
    ],
    docs: '/docs/dashboard/alerts/',
    poster: alerts,
    alt: 'The alerts page with channels and rules',
  },
  {
    id: 'team',
    label: 'Team',
    title: 'Made for a team, not one admin',
    text: 'Viewer, admin and superadmin roles, sign-in with your own OpenID Connect provider, and an audit log of every change.',
    points: [
      'Single sign-on with Google, Microsoft Entra, Keycloak and others',
      'Personal API tokens, read-only or full',
      'Who changed what, and when',
    ],
    docs: '/docs/dashboard/users-and-access/',
    poster: auditLog,
    alt: 'The audit log with who changed what and when',
  },
];

export const sizes = [
  {
    name: 'Start',
    spec: '8 vCPU · 16 GB RAM · 500 GB NVMe',
    fits: 'Up to 10 apps and 5 million requests a day',
  },
  {
    name: 'Medium',
    spec: '16 vCPU · 64 GB RAM · 2–4 TB NVMe',
    fits: '10–50 apps, up to 30 million requests a day',
  },
  {
    name: 'Large',
    spec: '32 vCPU · 128 GB RAM · 8 TB NVMe · 10 Gbit',
    fits: '50+ apps, up to 100 million requests a day',
  },
];
