import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { parseArgs } from 'node:util';
import { type Mood, MOODS } from '@lofi/db';
import { bundledSongs } from '@lofi/db/bundled';
import { parseFile } from 'music-metadata';
import {
  fromJamendo,
  insertSql,
  type NewSong,
  searchJamendo,
} from './songs.ts';

const HELP = `Manage the songs. Changes your own computer only, unless you add --live.

  yarn song add <file.mp3> --mood <mood> [--title --artist --source --license]
  yarn song jamendo "<search>" --mood <mood> [--limit 20]
  yarn song list
  yarn song remove <id>
  yarn song seed          Add the songs shipped with the web app

Moods: ${MOODS.join(', ')}. Title and artist default to the tags of the file.
--source is the page of the song, --license the page of its licence.`;

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    mood: { type: 'string' },
    title: { type: 'string' },
    artist: { type: 'string' },
    source: { type: 'string' },
    license: { type: 'string' },
    limit: { type: 'string', default: '20' },
    live: { type: 'boolean', default: false },
    'persist-to': { type: 'string' },
  },
});
const [command, argument] = positionals;

const api = resolve(import.meta.dirname, '..');
// Paths are relative to where "yarn song" was typed, not to this workspace
const here = process.env.INIT_CWD ?? process.cwd();

const target = values.live ? ['--remote'] : ['--local'];
if (values['persist-to']) target.push('--persist-to', values['persist-to']);

const wrangler = (...args: string[]) =>
  execFileSync('wrangler', [...args, ...target], {
    cwd: api,
    encoding: 'utf8',
    env: { ...process.env, WRANGLER_HIDE_BANNER: 'true' },
    stdio: ['ignore', 'pipe', 'inherit'],
  });

const query = (sql: string) => {
  const output = wrangler('d1', 'execute', 'lofi', '--json', '--command', sql);
  return JSON.parse(output)[0] as {
    results: Record<string, string | number | null>[];
    meta: { changes: number };
  };
};

const getMood = (): Mood => {
  const mood = MOODS.find((name) => name === values.mood);
  if (!mood) throw new Error(`Add --mood with one of: ${MOODS.join(', ')}`);
  return mood;
};

const requireArgument = (name: string) => {
  if (!argument) throw new Error(`Missing ${name}`);
  return argument;
};

/** The name holds a hash of the content, so it never changes meaning */
const upload = (path: string) => {
  const hash = createHash('sha256').update(readFileSync(path)).digest('hex');
  const key = `${hash.slice(0, 16)}.mp3`;
  wrangler(
    'r2',
    'object',
    'put',
    `lofi-music/${key}`,
    '--file',
    path,
    '--content-type',
    'audio/mpeg'
  );
  return `/audio/${key}`;
};

const insert = (songs: NewSong[]) => {
  const before = query('SELECT count(*) AS n FROM songs').results[0].n;
  query(insertSql(songs));
  const after = query('SELECT count(*) AS n FROM songs').results[0].n;
  const added = Number(after) - Number(before);
  const skipped = songs.length - added;
  console.log(
    `Added ${added}${skipped ? `, ${skipped} already there` : ''} (${values.live ? 'live site' : 'this computer only'})`
  );
};

const add = async () => {
  const path = resolve(here, requireArgument('the mp3 file'));
  const mood = getMood();
  const { common, format } = await parseFile(path);
  if (format.container !== 'MPEG') throw new Error('Only mp3 files work');
  const title = values.title ?? common.title ?? basename(path, '.mp3');
  insert([
    {
      title,
      artist: values.artist ?? common.artist ?? null,
      mood,
      src: upload(path),
      duration: format.duration ?? null,
      sourceUrl: values.source ?? null,
      licenseUrl: values.license ?? null,
    },
  ]);
};

const jamendo = async () => {
  const text = requireArgument('what to search for');
  const mood = getMood();
  const clientId = process.env.JAMENDO_CLIENT_ID;
  if (!clientId) {
    throw new Error(
      'Get a free client id at https://devportal.jamendo.com, then add this line to apps/api/.env:\nJAMENDO_CLIENT_ID=<your client id>'
    );
  }

  const songs = (await searchJamendo(clientId, text, Number(values.limit))).map(
    (track) => fromJamendo(track, mood)
  );
  if (!songs.length) return console.log('No songs found');
  songs.forEach(({ title, artist, sourceUrl, licenseUrl }, i) => {
    console.log(`${i + 1}. ${title}, by ${artist}`);
    console.log(`   Listen: ${sourceUrl}   Licence: ${licenseUrl}`);
  });

  const input = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const answer = await input.question(
    'Numbers to add (such as 1 3 5), or all: '
  );
  input.close();
  const picked =
    answer.trim() === 'all'
      ? songs
      : songs.filter((_, i) => answer.split(/\D+/).includes(String(i + 1)));
  if (!picked.length) return console.log('Nothing added');
  insert(picked);
};

const list = () => {
  const { results } = query(
    'SELECT id, mood, title, artist FROM songs ORDER BY mood, id'
  );
  console.table(results);
};

const remove = () => {
  const id = Number(requireArgument('the id, from "yarn song list"'));
  if (!Number.isInteger(id)) throw new Error('The id must be a number');
  const [song] = query(`SELECT title, src FROM songs WHERE id = ${id}`).results;
  if (!song) throw new Error(`No song has the id ${id}`);
  query(`DELETE FROM songs WHERE id = ${id}`);
  const src = String(song.src);
  if (src.startsWith('/audio/')) {
    wrangler('r2', 'object', 'delete', `lofi-music/${src.slice(7)}`);
  }
  console.log(`Removed ${song.title}`);
};

const seed = () => {
  const files = resolve(api, '../web/public');
  insert(
    bundledSongs.map((song) => ({ ...song, src: upload(files + song.src) }))
  );
};

const commands: Record<string, () => unknown> = {
  add,
  jamendo,
  list,
  remove,
  seed,
};

try {
  if (command && commands[command]) await commands[command]();
  else console.log(HELP);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
