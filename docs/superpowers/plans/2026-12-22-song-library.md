# Song library: plan

Spec: `docs/superpowers/specs/2026-12-22-song-library-design.md`. Every pull
request targets `develop` and must pass format, lint, typecheck, tests, build.

1. **Monorepo.** Move the app to `apps/web`, export static files, keep Vercel
   and CI working. Nothing changes for visitors.
2. **Backend.** `packages/db` (migration, `Song`, `toSearchText`), `apps/api`
   (songs endpoint, audio streaming, `song:add`), tests against a local D1/R2.
3. **Web.** Load songs from the API with the bundled list as fallback, show
   artists, add search.
4. **Go live.** Create the D1 database and R2 bucket in the owner's Cloudflare
   account, import the 11 songs, deploy, check on a phone. The local asset
   server ignores range requests, which iPhones need for video: if the real one
   does too, serve the scene videos from R2 like the music.
5. **Clean up**, once Cloudflare is stable: remove Vercel and the mp3 files.

Review focus: accents and `đ` in search; quotes or symbols in a search; slow
or failing API; typing in the search box must not trigger player shortcuts;
the song that is playing must not restart when the list loads.
