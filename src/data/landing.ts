import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/landing/Icon.astro';

import requests from '../assets/screenshots/requests.png';
import requestDetail from '../assets/screenshots/request-detail.png';
import exceptionDetail from '../assets/screenshots/exception-detail.png';
import trace from '../assets/screenshots/trace.png';
import logs from '../assets/screenshots/logs.png';
import endpoints from '../assets/screenshots/endpoints.png';
import uptime from '../assets/screenshots/uptime.png';
import slos from '../assets/screenshots/slos.png';
import alerts from '../assets/screenshots/alerts.png';
import systemStatus from '../assets/screenshots/system-status.png';

// Every line here must describe what the released product does today (site rule S1).
export const features: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'requests',
    title: 'Request monitoring',
    text: 'Every HTTP call with route, status, latency and trace id. Endpoint p50/p95/p99, request and response bodies with field masking.',
  },
  {
    icon: 'errors',
    title: 'Error tracking',
    text: 'Exceptions grouped by type and your own stack frames, with assign, resolve, ignore, comments and regression detection.',
  },
  {
    icon: 'logs',
    title: 'Logs',
    text: 'Your app’s own ILogger entries with level, category and properties. Change log levels per category from the dashboard, no restart.',
  },
  {
    icon: 'tracing',
    title: 'Distributed tracing',
    text: 'OpenTelemetry spans over OTLP as a waterfall, next to the requests, exceptions and logs of the same trace id.',
  },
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
    icon: 'uptime',
    title: 'Uptime and SLOs',
    text: 'URL checks from the server (status, keyword, latency, TLS expiry) and SLOs with an error budget and a fast-burn alert.',
  },
  {
    icon: 'search',
    title: 'Full-text search',
    text: 'Elasticsearch-backed search across your telemetry, with highlights.',
  },
  {
    icon: 'alerts',
    title: 'Alerting',
    text: 'Telegram and webhook channels, threshold and event rules, cooldown, recovery messages and a full history.',
  },
  {
    icon: 'tags',
    title: 'Environments and releases',
    text: 'Filter every view by environment, release and host. Attach your own user and tags to each request.',
  },
  {
    icon: 'users',
    title: 'Team access',
    text: 'Viewer, admin and superadmin roles, OpenID Connect single sign-on, personal API tokens and an audit log.',
  },
  {
    icon: 'server',
    title: 'Watches itself',
    text: 'A System status page for Metriquee’s own services, stores and host, with an alert when any of them goes down.',
  },
];

export const gallery: { id: string; label: string; title: string; text: string; image: ImageMetadata; alt: string }[] = [
  {
    id: 'requests',
    label: 'Requests',
    title: 'Every request, filterable',
    text: 'Filter by path, method, status class or slow requests only, and open any row for its full detail.',
    image: requests,
    alt: 'The HTTP requests page: a table of requests with method, path, status, duration and trace id',
  },
  {
    id: 'request-detail',
    label: 'Request detail',
    title: 'Headers, bodies and the linked exception',
    text: 'Timing, tags, headers and bodies of one request, with sensitive values masked inside your app before they were sent.',
    image: requestDetail,
    alt: 'The request detail drawer with timing, headers, masked cookie and request body',
  },
  {
    id: 'errors',
    label: 'Errors',
    title: 'Issues, not a wall of exceptions',
    text: 'Stack trace, inner exceptions, recent occurrences and the issue workflow on one page. A resolved issue that comes back is marked Regressed.',
    image: exceptionDetail,
    alt: 'An exception group page with the stack trace, occurrences and the resolve, ignore and assign controls',
  },
  {
    id: 'trace',
    label: 'Traces',
    title: 'One trace, end to end',
    text: 'The span waterfall of a trace id, with the requests and exceptions that share it.',
    image: trace,
    alt: 'A trace waterfall with nested spans and their durations',
  },
  {
    id: 'logs',
    label: 'Logs',
    title: 'Your ILogger output, searchable',
    text: 'Filter by level, category or property; every entry links to the request it was written in.',
    image: logs,
    alt: 'The logs page with level, category and message columns',
  },
  {
    id: 'endpoints',
    label: 'Endpoints',
    title: 'Per-route performance',
    text: 'Throughput, error rate and p50/p95/p99 for every route template.',
    image: endpoints,
    alt: 'The endpoints table with throughput, error rate and latency percentiles per route',
  },
  {
    id: 'uptime',
    label: 'Uptime',
    title: 'Checks from your own server',
    text: 'Status, keyword, latency and TLS expiry checks with uptime and latency over time.',
    image: uptime,
    alt: 'The uptime page with checks, their uptime percentage and a latency chart',
  },
  {
    id: 'slos',
    label: 'SLOs',
    title: 'Objectives and error budgets',
    text: 'Availability or latency objectives over your app’s own requests, with the budget left and a fast-burn alert.',
    image: slos,
    alt: 'The SLO page with objectives and an error budget chart',
  },
  {
    id: 'alerts',
    label: 'Alerts',
    title: 'Channels and rules',
    text: 'Telegram and webhook channels and the rules that use them, with a test send for each channel.',
    image: alerts,
    alt: 'The alerts page with channels and rules',
  },
  {
    id: 'system',
    label: 'System status',
    title: 'Metriquee watching itself',
    text: 'Its services, MongoDB, Elasticsearch, RabbitMQ and the host server on one page.',
    image: systemStatus,
    alt: 'The system status page with services, stores and host charts',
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
