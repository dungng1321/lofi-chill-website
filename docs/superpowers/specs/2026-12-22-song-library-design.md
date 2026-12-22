# Song library on Cloudflare: design

## Why

Adding a song means editing code and committing an mp3, artists are not
credited, and a longer list would be hard to browse. The owner wants many more
songs, artist names and search, in a monorepo with a web app, a backend and a
database, hosted on Cloudflare.

## Goals

- Add a song with one command, without a code change or a deploy.
- Show the artist next to the title, in the player and on the lock screen.
- Search titles and artists across all moods, with or without accents.
- Stay within Cloudflare's free plan.

Not goals: visitor uploads, accounts, an admin page, a custom domain.

## Decisions

| Topic        | Decision                                                      | By                 |
| ------------ | ------------------------------------------------------------- | ------------------ |
| Backend      | NestJS                                                        | owner              |
| Adding songs | owner only, from the command line                             | owner              |
| Hosting      | one Cloudflare Worker for web, API and music                  | proposed, approved |
| Web          | Next.js static export: everything already runs in the browser | proposed, approved |
| Data         | D1 for song details, R2 for the mp3 files                     | proposed, approved |

Approaches considered: a JSON file in the repo (simplest, but every song needs
a deploy), and visitor uploads or an admin page (need login, moderation and
copyright handling).

## Structure

- `apps/web`: the Next.js app.
- `apps/api`: the NestJS Worker and the `song:add` command.
- `packages/db`: D1 migrations, the `Song` type and the search text rules.

## Later decisions (owner, same day)

- Look: the "cassette" mockup. The scene sits in a window beside a cassette
  deck, mood tabs and the song list; on phones they stack.
- The API is GraphQL (`@nestjs/graphql` with Apollo) at `/api/graphql`, with
  the two queries below.
- Songs can also come from Jamendo (Creative Commons). Only the details and the
  stream link are saved, and the web links back to each song's page. If such a
  song cannot be played, the player moves on to the next one.

## Behaviour

- `songsByMood(mood)`: songs of a mood, oldest first, at most 500.
- `searchSongs(text)`: at most 50 matches from every mood. Each word
  matches the start of a word in the title or artist.
- `GET /audio/<file>`: streams from R2 with range requests, which iPhones and
  seeking need. It bypasses NestJS to save CPU time (10 ms per request on the
  free plan).
- Picking a search result plays it and switches to its mood.
- If the API cannot be reached, the web uses the 11 bundled songs. This also
  keeps the Vercel site working during the move.
- An unknown artist is left out rather than guessed.

NestJS on Workers was tried first: `httpServerHandler` from `cloudflare:node`
runs it unchanged, in about 4 ms of CPU per search on a laptop.
