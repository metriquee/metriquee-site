# metriquee-site

The Metriquee website: the landing page and the documentation, built with
[Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

The documentation here is the single source for how to install, run and use Metriquee; the READMEs of
the other repositories stay short and link to it.

## Run it

Node 22 or newer. CI (`.github/workflows/ci.yml`) type-checks, builds and checks every internal link on each pull request; it deploys nothing.

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/
npm run check     # type-check .astro and .ts files
```

`SITE_URL` sets the public address at build time (`SITE_URL=https://example.com npm run build`): pages
then get canonical and Open Graph URLs and a sitemap. Hosting is not chosen yet, so nothing deploys the
site.

## Where things are

| Path | What |
|---|---|
| `src/pages/index.astro` | The landing page |
| `src/content/docs/docs/` | Documentation pages (`.mdx`), served under `/docs/` |
| `astro.config.mjs` | Site settings and the docs sidebar |
| `src/styles/tokens.css` | Design tokens, copied from `DESIGN.md` in the `metriquee` repository |
| `src/styles/starlight.css` | Starlight dressed in those tokens |
| `src/assets/` | Logo and dashboard screenshots |
| `public/fonts/` | Montserrat and IBM Plex Mono, self-hosted |

## Rules for content

- Describe only what the released product does. Nothing that is planned, nothing from older versions.
- The platform is AGPL-3.0 and the .NET SDK Apache-2.0; there are no paid plans.
- Screenshots come from `metriquee-self-hosted/docs/screenshots` (`npm run capture` there).

`npm run check:links` (after a build) fails on any broken internal link or `#anchor`.

## Deploy

Live at <https://metriquee.neotegro.az>, on Coolify. The `Dockerfile` builds the site (with `SITE_URL` set) and serves `dist/` with nginx (`deploy/nginx.conf`). The repository is public, so Coolify pulls `main` over HTTPS with no credentials, and a GitHub webhook (push events, signed with the secret from the app's **Webhooks** page in Coolify) redeploys it on every push to `main`.
