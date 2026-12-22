import { httpServerHandler } from 'cloudflare:node';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { serveAudio } from './audio.js';
import type { Env } from './env.js';
import { serveMedia } from './media.js';

// Only a key that links the handler to the server: nothing listens on it
const PORT = 3000;

const app = await NestFactory.create(AppModule, { logger: ['error', 'warn'] });
await app.listen(PORT);

const nest = httpServerHandler({ port: PORT }) as Required<
  ExportedHandler<Env>
>;

export default {
  fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    // Files skip NestJS: they are passed on without using much CPU time
    if (pathname.startsWith('/audio/')) return serveAudio(request, env.MUSIC);
    if (pathname.startsWith('/assets/')) return serveMedia(request, env.ASSETS);
    return nest.fetch(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
