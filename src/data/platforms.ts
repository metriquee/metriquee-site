import { DOCS } from './links';

/** One block of code: a file to create or change, or commands to run. */
export interface Snippet {
  title: string;
  lang: 'bash' | 'csharp' | 'js' | 'ts';
  code: string;
}

export interface Platform {
  key: string;
  /** Same text as the tab in the docs: the choice is shared by label (Starlight's `syncKey="sdk"`). */
  label: string;
  /** Left column: what is the same in every app of this platform. */
  setup: Snippet[];
  /** Right column: the change in the app itself. */
  app: Snippet;
  guide: { label: string; href: string };
}

const CONNECTION_STRING = 'https://<ingest key>@metriquee.example.com/ingest';

const nodeInstall: Snippet = { title: 'Install', lang: 'bash', code: 'npm install @metriquee/node' };

const nodeInstrument: Snippet = {
  title: 'instrument.js',
  lang: 'js',
  code: `import { init } from '@metriquee/node';

init({ connectionString: process.env.METRIQUEE_CONNECTION_STRING });`,
};

const nodeRun = (command: string): Snippet => ({
  title: 'Run',
  lang: 'bash',
  code: `export METRIQUEE_CONNECTION_STRING="${CONNECTION_STRING}"
${command}`,
});

const nodeGuide = { label: 'Node.js SDK guide', href: DOCS.sdkNode };

/** Keep the code in step with the packages' READMEs and with the tabs in the docs. */
export const platforms: Platform[] = [
  {
    key: 'aspnetcore',
    label: 'ASP.NET Core',
    setup: [
      { title: 'Install', lang: 'bash', code: 'dotnet add package Metriquee.NetCore' },
      {
        title: 'Run',
        lang: 'bash',
        code: `export Metriquee__Sender__ConnectionString="${CONNECTION_STRING}"
dotnet run`,
      },
    ],
    app: {
      title: 'Program.cs',
      lang: 'csharp',
      code: `using Metriquee.NetCore.Extensions;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddMetriquee(opts =>
{
    opts.Sender.ConnectionString =
        builder.Configuration["Metriquee:Sender:ConnectionString"] ?? "";
});

var app = builder.Build();

app.UseMetriquee(); // early: before auth, routing and your endpoints

app.MapGet("/", () => "Hello");
app.Run();`,
    },
    guide: { label: '.NET SDK guide', href: DOCS.sdk },
  },
  {
    key: 'express',
    label: 'Express',
    setup: [nodeInstall, nodeInstrument, nodeRun('node --import ./instrument.js app.js')],
    app: {
      title: 'app.js',
      lang: 'js',
      code: `import express from 'express';
import { metriquee, metriqueeErrorHandler } from '@metriquee/node/express';

const app = express();
app.use(metriquee()); // before everything else

app.get('/', (req, res) => res.send('Hello'));

app.use(metriqueeErrorHandler()); // after the routes
app.listen(3000);`,
    },
    guide: nodeGuide,
  },
  {
    key: 'fastify',
    label: 'Fastify',
    setup: [nodeInstall, nodeInstrument, nodeRun('node --import ./instrument.js app.js')],
    app: {
      title: 'app.js',
      lang: 'js',
      code: `import Fastify from 'fastify';
import { metriquee } from '@metriquee/node/fastify';

const app = Fastify();
await app.register(metriquee); // before the routes

app.get('/', async () => 'Hello');

await app.listen({ port: 3000 });`,
    },
    guide: nodeGuide,
  },
  {
    key: 'nestjs',
    label: 'NestJS',
    setup: [
      nodeInstall,
      { ...nodeInstrument, title: 'src/instrument.ts', lang: 'ts' },
      nodeRun('node --import ./dist/instrument.js dist/main.js'),
    ],
    app: {
      title: 'src/app.module.ts',
      lang: 'ts',
      code: `import { Module } from '@nestjs/common';
import { MetriqueeModule } from '@metriquee/node/nestjs';

@Module({
  imports: [MetriqueeModule /* , … */],
})
export class AppModule {}`,
    },
    guide: nodeGuide,
  },
  {
    key: 'nextjs',
    label: 'Next.js',
    setup: [nodeInstall, nodeRun('npx next build && npx next start')],
    app: {
      title: 'instrumentation.ts, next to your app folder',
      lang: 'ts',
      code: `export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { init } = await import('@metriquee/node');
    init({
      connectionString: process.env.METRIQUEE_CONNECTION_STRING,
      http: { excludedPaths: ['/_next'] }, // scripts, styles and images
    });
  }
}

export { onRequestError } from '@metriquee/node/nextjs';`,
    },
    guide: nodeGuide,
  },
];
