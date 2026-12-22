import { afterEach, expect, test, vi } from 'vitest';
import { fromJamendo, insertSql, searchJamendo } from '../scripts/songs.ts';

const track = {
  name: 'Rain &amp; Tea',
  artist_name: 'D&#039;Arc',
  duration: 100,
  audio: 'https://prod-1.storage.jamendo.com/?trackid=1&format=mp32',
  shareurl: 'https://www.jamendo.com/track/1',
  license_ccurl: 'http://creativecommons.org/licenses/by-nc-nd/3.0/',
};

const answer = (body: unknown) =>
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => Response.json(body))
  );

afterEach(() => vi.unstubAllGlobals());

test('a Jamendo track keeps its credits', () => {
  expect(fromJamendo(track, 'chill')).toEqual({
    title: 'Rain & Tea',
    artist: "D'Arc",
    mood: 'chill',
    src: track.audio,
    duration: 100,
    sourceUrl: track.shareurl,
    licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/3.0/',
  });
});

test('quotes in a title are escaped', () => {
  const song = { ...fromJamendo(track, 'chill'), title: "It's'); DROP" };
  expect(insertSql([song])).toContain("('It''s''); DROP', 'D''Arc'");
});

test('tracks without a stream are left out', async () => {
  const headers = { status: 'success', error_message: '' };
  answer({ headers, results: [track, { ...track, audio: '' }] });
  expect(await searchJamendo('id', 'lofi', 5)).toEqual([track]);
});

test('Jamendo errors are reported', async () => {
  const headers = { status: 'failed', error_message: 'Bad client id' };
  answer({ headers, results: [] });
  await expect(searchJamendo('id', 'lofi', 5)).rejects.toThrow('Bad client id');
});
