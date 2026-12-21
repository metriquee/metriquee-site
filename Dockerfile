# Builds the static site and serves it with nginx. Used by Coolify (Dockerfile build pack).
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Public URL of the site: canonical links, og:image and the sitemap are built from it.
ARG SITE_URL=https://metriquee.neotegro.az
ENV SITE_URL=$SITE_URL
RUN npm run build && node scripts/check-links.mjs dist

FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
