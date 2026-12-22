export const MOODS = ['chill', 'jazzy', 'sleep'] as const;

export type Mood = (typeof MOODS)[number];

export interface Song {
  id: string;
  title: string;
  artist: string | null;
  mood: Mood;
  src: string;
  /** In seconds */
  duration: number | null;
  sourceUrl: string | null;
  licenseUrl: string | null;
}

/** Lower case words without accents, so "dem" finds "Đêm" */
export const toSearchText = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
