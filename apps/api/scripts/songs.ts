import { type Mood, type Song, toSearchText } from '@lofi/db';

export type NewSong = Omit<Song, 'id'>;

const sql = (value: string | number | null) => {
  if (value === null) return 'NULL';
  if (typeof value === 'number') return String(Math.round(value));
  return `'${value.replaceAll("'", "''")}'`;
};

/** Does nothing when the song is already there */
export const insertSql = (songs: NewSong[]) => {
  const rows = songs.map((song) => {
    const searchText = toSearchText(`${song.title} ${song.artist ?? ''}`);
    return `(${[
      song.title,
      song.artist,
      song.mood,
      song.src,
      song.duration,
      song.sourceUrl,
      song.licenseUrl,
      searchText,
    ]
      .map(sql)
      .join(', ')})`;
  });
  return `INSERT INTO songs (title, artist, mood, src, duration, source_url, license_url, search_text)
VALUES ${rows.join(',\n')} ON CONFLICT (src) DO NOTHING`;
};

// The fields used here, from https://developer.jamendo.com/v3.0/tracks
export interface JamendoTrack {
  name: string;
  artist_name: string;
  duration: number;
  audio: string;
  shareurl: string;
  license_ccurl: string;
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  '#039': "'",
};

const decode = (text: string) =>
  text.replace(/&(amp|lt|gt|quot|#039);/g, (_, name) => ENTITIES[name]);

export const fromJamendo = (track: JamendoTrack, mood: Mood): NewSong => ({
  title: decode(track.name),
  artist: decode(track.artist_name),
  mood,
  src: track.audio,
  duration: track.duration,
  sourceUrl: track.shareurl,
  licenseUrl: track.license_ccurl.replace(/^http:/, 'https:') || null,
});

export const searchJamendo = async (
  clientId: string,
  text: string,
  limit: number
): Promise<JamendoTrack[]> => {
  const query = new URLSearchParams({
    client_id: clientId,
    format: 'json',
    search: text,
    limit: String(limit),
    include: 'licenses',
    audioformat: 'mp32',
    order: 'popularity_total',
  });
  const response = await fetch(`https://api.jamendo.com/v3.0/tracks/?${query}`);
  // Jamendo answers 200 for errors too, such as a wrong client id
  const { headers, results } = (await response.json()) as {
    headers: { status: string; error_message: string };
    results: JamendoTrack[];
  };
  if (headers.status !== 'success') {
    throw new Error(`Jamendo: ${headers.error_message}`);
  }
  return results.filter(({ audio }) => audio);
};
