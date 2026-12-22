import { env } from 'cloudflare:workers';
import { Module } from '@nestjs/common';
import type { Env } from '../env.js';
import { SongsResolver } from './songs.resolver.js';
import { DATABASE, SongsService } from './songs.service.js';

@Module({
  providers: [
    SongsResolver,
    SongsService,
    { provide: DATABASE, useFactory: () => (env as unknown as Env).DB },
  ],
})
export class SongsModule {}
