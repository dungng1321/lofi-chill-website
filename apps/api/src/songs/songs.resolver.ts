import { Args, Query, Resolver } from '@nestjs/graphql';
import type { Mood } from '@lofi/db';
import { MoodEnum, SongModel } from './song.model.js';
import { SongsService } from './songs.service.js';

const MAX_SEARCH_LENGTH = 100;

@Resolver(() => SongModel)
export class SongsResolver {
  constructor(private readonly songs: SongsService) {}

  @Query(() => [SongModel], { description: 'Songs of a mood, oldest first' })
  songsByMood(@Args('mood', { type: () => MoodEnum }) mood: Mood) {
    return this.songs.findByMood(mood);
  }

  @Query(() => [SongModel], {
    description: 'Songs of any mood, by the start of words in title or artist',
  })
  searchSongs(@Args('text') text: string) {
    return this.songs.search(text.slice(0, MAX_SEARCH_LENGTH));
  }
}
