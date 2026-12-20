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
          ],
        },
      ],
    }),
  ],
});
