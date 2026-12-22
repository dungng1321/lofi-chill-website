import { initGraphQLTada } from 'gql.tada';
import { cacheExchange, Client, fetchExchange, useQuery } from 'urql';
import { type Mood, type Song, toSearchText } from '@lofi/db';
import { bundledSongs } from '@lofi/db/bundled';
import type { introspection } from '@/graphql-env';

const graphql = initGraphQLTada<{ introspection: introspection }>();

const SongFields = graphql(`
  fragment SongFields on Song @_unmask {
    id
    title
    artist
    mood
    src
    duration
    sourceUrl
    licenseUrl
  }
`);

const SongsByMood = graphql(
  `
    query SongsByMood($mood: Mood!) {
      songsByMood(mood: $mood) {
        ...SongFields
      }
    }
  `,
  [SongFields]
);

const SearchSongs = graphql(
  `
    query SearchSongs($text: String!) {
      searchSongs(text: $text) {
        ...SongFields
      }
    }
  `,
  [SongFields]
);

export const createClient = () =>
  new Client({
    url: '/api/graphql',
    exchanges: [cacheExchange, fetchExchange],
    preferGetMethod: false,
  });

/** Never empty: the bundled songs fill in while loading or without the API */
export const useSongs = (mood: Mood): Song[] => {
  const [{ data }] = useQuery({ query: SongsByMood, variables: { mood } });
  return data?.songsByMood.length
    ? data.songsByMood
    : bundledSongs.filter((song) => song.mood === mood);
};

const searchBundled = (text: string) => {
  const words = toSearchText(text).split(' ').filter(Boolean);
  return bundledSongs.filter(({ title, artist }) => {
    const inSong = toSearchText(`${title} ${artist ?? ''}`).split(' ');
    return (
      words.length > 0 &&
      words.every((word) => inSong.some((other) => other.startsWith(word)))
    );
  });
};

/** Null while the first results are loading */
export const useSearch = (text: string): Song[] | null => {
  const [{ data, error }] = useQuery({
    query: SearchSongs,
    variables: { text },
    pause: !text,
  });
  if (error) return searchBundled(text);
  return data?.searchSongs ?? null;
};
