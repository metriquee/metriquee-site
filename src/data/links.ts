export const GITHUB_ORG = 'https://github.com/metriquee';
export const REPO_SELF_HOSTED = `${GITHUB_ORG}/metriquee-self-hosted`;
export const REPO_SDK = `${GITHUB_ORG}/metriquee-netcore`;
export const REPO_SDK_NODE = `${GITHUB_ORG}/metriquee-node`;
export const RELEASES = `${REPO_SELF_HOSTED}/releases`;
export const NUGET = 'https://www.nuget.org/packages/Metriquee.NetCore';
export const NPM = 'https://www.npmjs.com/package/@metriquee/node';

export const INSTALL_SH =
  'curl -fsSL https://github.com/metriquee/metriquee-self-hosted/releases/latest/download/install.sh | bash';
export const INSTALL_PS1 =
  'irm https://github.com/metriquee/metriquee-self-hosted/releases/latest/download/install.ps1 | iex';

export const DOCS = {
  intro: '/docs/',
  quickStart: '/docs/quick-start/',
  howItWorks: '/docs/how-it-works/',
  requirements: '/docs/self-hosting/requirements/',
  install: '/docs/self-hosting/install/',
  configuration: '/docs/self-hosting/configuration/',
  https: '/docs/self-hosting/https/',
  security: '/docs/self-hosting/security-checklist/',
  sdk: '/docs/sdk/dotnet/',
  sdkNode: '/docs/sdk/nodejs/',
  otel: '/docs/sdk/opentelemetry/',
  dashboard: '/docs/dashboard/overview/',
  ai: '/docs/integrations/ai-assistants/',
  license: '/docs/project/license/',
} as const;
