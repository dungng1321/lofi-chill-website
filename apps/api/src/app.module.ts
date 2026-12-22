import 'reflect-metadata';
import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { SongsModule } from './songs/songs.module.js';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      path: '/api/graphql',
      // Built in memory: a Worker has no disk to write it to
      autoSchemaFile: true,
      // The schema is public, in schema.graphql
      introspection: true,
      playground: false,
    }),
    SongsModule,
  ],
})
export class AppModule {}
