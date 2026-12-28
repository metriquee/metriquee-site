import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/landing/Icon.astro';

// First frames of the tour recordings (metriquee-self-hosted: front/capture/record.mjs).
import overviewLight from '../assets/tour/overview-light.jpg';
import overviewDark from '../assets/tour/overview-dark.jpg';
import errorsLight from '../assets/tour/errors-light.jpg';
import errorsDark from '../assets/tour/errors-dark.jpg';
import logsLight from '../assets/tour/logs-light.jpg';
import logsDark from '../assets/tour/logs-dark.jpg';
import tracesLight from '../assets/tour/traces-light.jpg';
import tracesDark from '../assets/tour/traces-dark.jpg';
import uptimeLight from '../assets/tour/uptime-light.jpg';
import uptimeDark from '../assets/tour/uptime-dark.jpg';
import alertsLight from '../assets/tour/alerts-light.jpg';
import alertsDark from '../assets/tour/alerts-dark.jpg';
import teamLight from '../assets/tour/team-light.jpg';
import teamDark from '../assets/tour/team-dark.jpg';
import aiLight from '../assets/tour/ai-light.jpg';
import aiDark from '../assets/tour/ai-dark.jpg';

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

/** One step of the product tour: a short recording per theme, with its first frame as the
 *  poster (shown until the video plays, and on phones instead of it). */
export type StoryStep = {
  id: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  docs: string;
  poster: { light: ImageMetadata; dark: ImageMetadata };
  alt: string;
  video: { light: string; dark: string };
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
    poster: { light: overviewLight, dark: overviewDark },
    video: { light: '/tour/overview-light.mp4', dark: '/tour/overview-dark.mp4' },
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
    poster: { light: errorsLight, dark: errorsDark },
    video: { light: '/tour/errors-light.mp4', dark: '/tour/errors-dark.mp4' },
    alt: 'The exceptions list, then one issue with its resolve and ignore controls and its stack trace',
  },
  {
    id: 'logs',
    label: 'Logs',
    title: 'Logs you can actually search',
    text: 'Your app’s own log output, searchable next to requests and errors.',
    points: [
      'Change log levels without a restart',
      'Each entry links to its request',
      'Full-text search',
    ],
    docs: '/docs/dashboard/logs-and-search/',
    poster: { light: logsLight, dark: logsDark },
    video: { light: '/tour/logs-light.mp4', dark: '/tour/logs-dark.mp4' },
    alt: 'Full-text search for “timeout” across requests, exceptions, logs and health changes',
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
    poster: { light: tracesLight, dark: tracesDark },
    video: { light: '/tour/traces-light.mp4', dark: '/tour/traces-dark.mp4' },
    alt: 'A failed request’s details, then its trace as a waterfall of spans',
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
    poster: { light: uptimeLight, dark: uptimeDark },
    video: { light: '/tour/uptime-light.mp4', dark: '/tour/uptime-dark.mp4' },
    alt: 'Uptime checks with one opened to its response-time chart, then the SLOs page',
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
    poster: { light: alertsLight, dark: alertsDark },
    video: { light: '/tour/alerts-light.mp4', dark: '/tour/alerts-dark.mp4' },
    alt: 'Alert channels and rules, then the form for a new rule',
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
    poster: { light: teamLight, dark: teamDark },
    video: { light: '/tour/team-light.mp4', dark: '/tour/team-dark.mp4' },
    alt: 'The audit log, then the settings page with single sign-on',
  },
  {
    id: 'ai',
    label: 'AI assistants',
    title: 'Ask your AI what broke',
    text: 'Claude, ChatGPT, Cursor or Claude Code read your errors, logs and traces over MCP.',
    points: [
      'Built in, off by default',
      'Read only unless an admin allows changes',
      'Every call in the audit log',
    ],
    docs: '/docs/integrations/ai-assistants/',
    poster: { light: aiLight, dark: aiDark },
    video: { light: '/tour/ai-light.mp4', dark: '/tour/ai-dark.mp4' },
    alt: 'An AI assistant answers "What broke in payments-api today?" by calling Metriquee tools over MCP',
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
