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
    text: 'CPU, memory, GC and thread pool over time.',
  },
  {
    icon: 'health',
    title: 'Health checks',
    text: 'Your own checks, rolled up into one status per app.',
  },
  {
    icon: 'tags',
    title: 'Environments and releases',
    text: 'Every view filters by environment, release and host.',
  },
  {
    icon: 'clock',
    title: 'Retention per app',
    text: 'Choose how long each app keeps each kind of data.',
  },
  {
    icon: 'download',
    title: 'Export',
    text: 'Requests, errors or logs as CSV or JSON.',
  },
  {
    icon: 'server',
    title: 'Watches itself',
    text: 'Its own services and stores on one status page.',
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
    text: 'Requests, errors and latency for each app, live.',
    points: [
      'Filter by environment and release',
      'p95 and p99 per endpoint',
      'Every request with its trace',
    ],
    docs: '/docs/dashboard/overview/',
    poster: overview,
    alt: 'An app’s overview with requests, throughput, error rate, latency, CPU and memory charts',
  },
  {
    id: 'errors',
    label: 'Errors',
    title: 'Exceptions become issues',
    text: 'Exceptions grouped into issues you can assign and resolve.',
    points: [
      'Full stack trace',
      'Comments and assignee',
      'Marked Regressed if it comes back',
    ],
    docs: '/docs/dashboard/errors/',
    poster: exceptionDetail,
    alt: 'An exception group with its stack trace, occurrences and the resolve, ignore and assign controls',
  },
  {
    id: 'logs',
    label: 'Logs',
    title: 'Logs you can actually search',
    text: 'Your ILogger output, searchable next to requests and errors.',
    points: [
      'Change log levels without a restart',
      'Each entry links to its request',
      'Full-text search',
    ],
    docs: '/docs/dashboard/logs-and-search/',
    poster: logs,
    alt: 'The logs page with level, category and message columns',
  },
  {
    id: 'traces',
    label: 'Traces',
    title: 'Follow a request across services',
    text: 'OpenTelemetry spans as a waterfall, with everything from the same trace.',
    points: [
      'Any language over OTLP',
      'The slow span stands out',
      'One click from a request',
    ],
    docs: '/docs/dashboard/traces/',
    poster: trace,
    alt: 'A trace waterfall with nested spans and their durations',
  },
  {
    id: 'uptime',
    label: 'Uptime and SLOs',
    title: 'Know before your users do',
    text: 'URL checks from your server and SLOs on your real traffic.',
    points: [
      'Status, keyword and TLS expiry',
      'Uptime for 24 hours, 7 and 30 days',
      'Error budget with a burn-rate alert',
    ],
    docs: '/docs/dashboard/uptime-and-slos/',
    poster: uptime,
    alt: 'The uptime page with checks, their uptime percentage and a latency chart',
  },
  {
    id: 'alerts',
    label: 'Alerts',
    title: 'Alerts where your team already is',
    text: 'Rules on errors, latency, uptime or silence, sent to Telegram or a webhook.',
    points: [
      'Three severities',
      'Recovery messages',
      'Full alert history',
    ],
    docs: '/docs/dashboard/alerts/',
    poster: alerts,
    alt: 'The alerts page with channels and rules',
  },
  {
    id: 'team',
    label: 'Team',
    title: 'Made for a team',
    text: 'Roles, single sign-on and an audit log.',
    points: [
      'Any OpenID Connect provider',
      'Read-only or full API tokens',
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
