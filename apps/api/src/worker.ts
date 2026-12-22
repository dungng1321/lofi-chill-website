import { httpServerHandler } from 'cloudflare:node';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { serveAudio } from './audio.js';
import type { Env } from './env.js';

// Only a key that links the handler to the server: nothing listens on it
const PORT = 3000;

const app = await NestFactory.create(AppModule, { logger: ['error', 'warn'] });
await app.listen(PORT);

const nest = httpServerHandler({ port: PORT }) as Required<
  ExportedHandler<Env>
>;

export default {
  fetch(request, env, ctx) {
    // Music skips NestJS: the file is passed on without using CPU time
    if (new URL(request.url).pathname.startsWith('/audio/')) {
      return serveAudio(request, env.MUSIC);
    }
    return nest.fetch(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
