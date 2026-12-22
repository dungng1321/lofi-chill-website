import { Field, ID, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { type Mood, MOODS, type Song } from '@lofi/db';

export const MoodEnum = Object.fromEntries(
  MOODS.map((mood) => [mood, mood])
) as { [M in Mood]: M };

registerEnumType(MoodEnum, { name: 'Mood' });

@ObjectType('Song')
export class SongModel implements Song {
  @Field(() => ID)
  id!: string;

  @Field()
  title!: string;

  @Field(() => String, { nullable: true, description: 'Null when unknown' })
  artist!: string | null;

  @Field(() => MoodEnum)
  mood!: Mood;

  @Field({ description: 'Where to play it from: a path or a full link' })
  src!: string;

  @Field(() => Int, { nullable: true, description: 'In seconds' })
  duration!: number | null;

  @Field(() => String, { nullable: true, description: 'Page to credit' })
  sourceUrl!: string | null;

  @Field(() => String, { nullable: true })
  licenseUrl!: string | null;
}
