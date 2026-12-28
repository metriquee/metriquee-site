// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The public address of the site. Hosting and the domain are not chosen yet: set SITE_URL at build
// time (e.g. SITE_URL=https://metriquee.dev npm run build) and the pages get canonical and Open Graph
// URLs. Without it the build still works; those absolute URLs are just left out.
const site = process.env.SITE_URL || undefined;

const GITHUB = 'https://github.com/metriquee';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: 'Metriquee',
      description:
        'Self-hosted application telemetry: requests, errors, logs, traces, metrics, uptime and alerts on your own servers.',
      logo: { src: './src/assets/logo.svg', alt: 'Metriquee' },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: GITHUB }],
      customCss: ['./src/styles/fonts.css', './src/styles/tokens.css', './src/styles/starlight.css'],
      editLink: { baseUrl: `${GITHUB}/metriquee-site/edit/main/` },
      lastUpdated: true,
      head: [
        { tag: 'meta', attrs: { name: 'theme-color', content: '#0064e0' } },
        ...(site
          ? [
              { tag: /** @type {const} */ ('meta'), attrs: { property: 'og:image', content: new URL('/og.png', site).href } },
              { tag: /** @type {const} */ ('meta'), attrs: { name: 'twitter:image', content: new URL('/og.png', site).href } },
            ]
          : []),
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Introduction', slug: 'docs' },
            { label: 'Quick start', slug: 'docs/quick-start' },
            { label: 'How it works', slug: 'docs/how-it-works' },
          ],
        },
        {
          label: 'Run it yourself',
          items: [
            { label: 'Server requirements', slug: 'docs/self-hosting/requirements' },
            { label: 'Install', slug: 'docs/self-hosting/install' },
            { label: 'Configuration', slug: 'docs/self-hosting/configuration' },
            { label: 'HTTPS and a reverse proxy', slug: 'docs/self-hosting/https' },
            { label: 'Firewall', slug: 'docs/self-hosting/firewall' },
            { label: 'Backup and restore', slug: 'docs/self-hosting/backup' },
            { label: 'Upgrade and roll back', slug: 'docs/self-hosting/upgrade' },
            { label: 'Scaling', slug: 'docs/self-hosting/scaling' },
            { label: 'Monitoring Metriquee', slug: 'docs/self-hosting/monitoring' },
            { label: 'Security checklist', slug: 'docs/self-hosting/security-checklist' },
            { label: 'Troubleshooting', slug: 'docs/self-hosting/troubleshooting' },
          ],
        },
        {
          label: 'Send telemetry',
          items: [
            {
              label: '.NET',
              items: [
                { label: '.NET SDK', slug: 'docs/sdk/dotnet' },
                { label: 'Console logs', slug: 'docs/sdk/console-logs' },
                { label: 'Logs on the platform', slug: 'docs/sdk/logs' },
                { label: 'Users, tags and handled exceptions', slug: 'docs/sdk/capture' },
                { label: 'Distributed tracing', slug: 'docs/sdk/tracing' },
                { label: 'Health checks', slug: 'docs/sdk/health-checks' },
                { label: 'SDK settings', slug: 'docs/sdk/settings' },
                { label: 'Reliability and privacy', slug: 'docs/sdk/reliability' },
                { label: 'SDK troubleshooting', slug: 'docs/sdk/troubleshooting' },
              ],
            },
            { label: 'Node.js', items: [{ label: 'Node.js SDK', slug: 'docs/sdk/nodejs' }] },
            { label: 'OpenTelemetry (other languages)', slug: 'docs/sdk/opentelemetry' },
          ],
        },
        {
          label: 'Use the dashboard',
          items: [
            { label: 'Finding your way', slug: 'docs/dashboard/overview' },
            { label: 'HTTP requests and endpoints', slug: 'docs/dashboard/requests' },
            { label: 'Exceptions', slug: 'docs/dashboard/errors' },
            { label: 'Logs and search', slug: 'docs/dashboard/logs-and-search' },
            { label: 'Traces', slug: 'docs/dashboard/traces' },
            { label: 'Runtime metrics and health', slug: 'docs/dashboard/metrics-and-health' },
            { label: 'Uptime and SLOs', slug: 'docs/dashboard/uptime-and-slos' },
            { label: 'Alerts', slug: 'docs/dashboard/alerts' },
            { label: 'Apps and API keys', slug: 'docs/dashboard/apps-and-keys' },
            { label: 'Users and access', slug: 'docs/dashboard/users-and-access' },
            { label: 'Settings', slug: 'docs/dashboard/settings' },
          ],
        },
        {
          label: 'Integrations',
          items: [{ label: 'AI assistants (MCP)', slug: 'docs/integrations/ai-assistants' }],
        },
        {
          label: 'Project',
          items: [
            { label: 'License', slug: 'docs/project/license' },
            { label: 'Security policy', slug: 'docs/project/security' },
            { label: 'Contributing', slug: 'docs/project/contributing' },
          ],
        },
      ],
    }),
  ],
});
