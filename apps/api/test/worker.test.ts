import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import type { Song } from '@lofi/db';
import {
  buildClientSchema,
  getIntrospectionQuery,
  type IntrospectionQuery,
  printSchema,
} from 'graphql';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { unstable_startWorker } from 'wrangler';
import { insertSql, type NewSong } from '../scripts/songs.ts';

const api = resolve(import.meta.dirname, '..');
const data = mkdtempSync(join(tmpdir(), 'lofi-'));
let worker: Awaited<ReturnType<typeof unstable_startWorker>>;

const song = (values: Partial<NewSong>): NewSong => ({
  title: 'Song',
  artist: null,
  mood: 'chill',
  src: `/audio/${values.title}.mp3`,
  duration: 60,
  sourceUrl: null,
  licenseUrl: null,
  ...values,
});

const wrangler = (...args: string[]) =>
  execFileSync('wrangler', [...args, '--local', '--persist-to', data], {
    cwd: api,
    stdio: 'pipe',
  });

const get = (path: string, init?: { method?: string; headers?: HeadersInit }) =>
  worker.fetch(`http://localhost${path}`, init as never);

const FIELDS = '{ id title artist mood src duration sourceUrl licenseUrl }';

const graphql = async <T>(query: string, variables = {}) => {
  const response = await worker.fetch('http://localhost/api/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  return (await response.json()) as {
    data: T;
    errors?: { message: string }[];
  };
};

const byMood = async (mood: string) => {
  const query = `query ($mood: Mood!) { songsByMood(mood: $mood) ${FIELDS} }`;
  const { data } = await graphql<{ songsByMood: Song[] }>(query, { mood });
  return data.songsByMood;
};

const search = async (text: string) => {
  const query = `query ($text: String!) { searchSongs(text: $text) ${FIELDS} }`;
  const { data } = await graphql<{ searchSongs: Song[] }>(query, { text });
  return data.searchSongs.map(({ title }) => title);
};

beforeAll(async () => {
  // Built by the web app, which these tests do not need
  mkdirSync(resolve(api, '../web/out'), { recursive: true });
  const file = join(data, 'music.mp3');
  writeFileSync(file, '0123456789');

  wrangler('d1', 'migrations', 'apply', 'lofi');
  const songs = [
    song({ title: 'Đêm Hà Nội', artist: 'Nguyễn Văn A' }),
    song({ title: 'Secrets', artist: 'Purrple Cat' }),
    song({ title: 'Good Night', mood: 'sleep' }),
  ];
  wrangler('d1', 'execute', 'lofi', '--command', insertSql(songs));
  wrangler('r2', 'object', 'put', 'lofi-music/a.mp3', '--file', file);

  worker = await unstable_startWorker({
    config: join(api, 'wrangler.jsonc'),
    dev: { persist: data, server: { port: 0 }, logLevel: 'error' },
  });
  await worker.ready;
});

afterAll(async () => {
  await worker?.dispose();
  rmSync(data, { recursive: true });
});

test('lists the songs of a mood', async () => {
  const songs = await byMood('chill');
  expect(songs.map(({ title }) => title)).toEqual(['Đêm Hà Nội', 'Secrets']);
});

test('returns everything the player needs', async () => {
  expect(await byMood('sleep')).toEqual([
    { id: '3', ...song({ title: 'Good Night', mood: 'sleep' }) },
  ]);
});

test('an unknown mood is refused', async () => {
  const { errors } = await graphql('{ songsByMood(mood: rock) { id } }');
  expect(errors?.[0].message).toContain('"rock" does not exist in "Mood"');
});

// The web app checks its queries against this file.
// After changing the schema, update it with: yarn workspace @lofi/api test -u
test('schema.graphql is up to date', async () => {
  const { data } = await graphql<IntrospectionQuery>(getIntrospectionQuery());
  await expect(`${printSchema(buildClientSchema(data))}\n`).toMatchFileSnapshot(
    '../schema.graphql'
  );
});

test.each([
  ['dem', ['Đêm Hà Nội']],
  ['ĐÊM', ['Đêm Hà Nội']],
  ['nguyen noi', ['Đêm Hà Nội']],
  ['purr', ['Secrets']],
  ['night', ['Good Night']],
  ['"secrets" OR *', []],
  ['"', []],
  ['', []],
  ['x'.repeat(5000), []],
])('searching %s', async (text, expected) => {
  expect(await search(text)).toEqual(expected);
});

test('a removed song is no longer found', async () => {
  const add = insertSql([song({ title: 'Temporary' })]);
  wrangler('d1', 'execute', 'lofi', '--command', add);
  expect(await search('temporary')).toEqual(['Temporary']);
  const remove = "DELETE FROM songs WHERE title = 'Temporary'";
  wrangler('d1', 'execute', 'lofi', '--command', remove);
  expect(await search('temporary')).toEqual([]);
});

test.each([
  [undefined, 200, null, '0123456789'],
  ['bytes=0-1', 206, 'bytes 0-1/10', '01'],
  ['bytes=7-', 206, 'bytes 7-9/10', '789'],
  ['bytes=-2', 206, 'bytes 8-9/10', '89'],
  ['bytes=5-99', 206, 'bytes 5-9/10', '56789'],
  ['bytes=10-', 416, 'bytes */10', ''],
  ['bytes=0-1,3-4', 200, null, '0123456789'],
])('audio range %s', async (range, status, contentRange, body) => {
  const response = await get('/audio/a.mp3', {
    headers: range ? { range } : {},
  });
  expect(response.status).toBe(status);
  expect(response.headers.get('content-range')).toBe(contentRange);
  expect(await response.text()).toBe(body);
});

test('audio is cached, and missing files are reported', async () => {
  const etag = (await get('/audio/a.mp3', { method: 'HEAD' })).headers.get(
    'etag'
  )!;
  const again = await get('/audio/a.mp3', {
    headers: { 'if-none-match': etag },
  });
  expect(again.status).toBe(304);
  expect((await get('/audio/none.mp3')).status).toBe(404);
  expect((await get('/audio/%')).status).toBe(404);
});
