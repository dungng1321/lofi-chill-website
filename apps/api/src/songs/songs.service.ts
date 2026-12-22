import { Inject, Injectable } from '@nestjs/common';
import { type Mood, type Song, toSearchText } from '@lofi/db';

export const DATABASE = Symbol('DATABASE');

const COLUMNS = `CAST(songs.id AS TEXT) AS id, title, artist, mood, src, duration,
  source_url AS sourceUrl, license_url AS licenseUrl`;

@Injectable()
export class SongsService {
  constructor(@Inject(DATABASE) private readonly db: D1Database) {}

  async findByMood(mood: Mood): Promise<Song[]> {
    const { results } = await this.db
      .prepare(
        `SELECT ${COLUMNS} FROM songs WHERE mood = ? ORDER BY songs.id LIMIT 500`
      )
      .bind(mood)
      .all<Song>();
    return results;
  }

  async search(text: string): Promise<Song[]> {
    const words = toSearchText(text).split(' ').filter(Boolean);
    if (!words.length) return [];
    // Quoted, so words such as OR are not read as search operators
    const query = words.map((word) => `"${word}"*`).join(' ');
    const { results } = await this.db
      .prepare(
        `SELECT ${COLUMNS} FROM songs_search
         JOIN songs ON songs.id = songs_search.rowid
         WHERE songs_search MATCH ? ORDER BY rank, songs.id LIMIT 50`
      )
      .bind(query)
      .all<Song>();
    return results;
  }
}
