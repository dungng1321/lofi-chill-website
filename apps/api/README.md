# API and song library

NestJS on a Cloudflare Worker. It serves the web app, the GraphQL API at
`/api/graphql` and the music. The schema is in `schema.graphql`. Songs are listed in D1 (`packages/db`) and mp3 files are kept in R2.

## Add songs

Commands change your own computer only. Add `--live` to change the live site.

```sh
# An mp3 file: title and artist default to its tags
yarn song add ~/Music/rain.mp3 --mood chill --title "Rain" --artist "Someone"

# Pick from Jamendo, a library of Creative Commons music
yarn song jamendo "lofi rain" --mood sleep

yarn song list
yarn song remove 12
```

Jamendo needs a free client id from https://devportal.jamendo.com in
`apps/api/.env`, as `JAMENDO_CLIENT_ID=...`. Its API is for non-commercial
sites without ads, and each song must link back to its page: the web app does
this with the saved source.

Only add mp3 files that you may share publicly.

## Run it

```sh
yarn song seed   # once, to have some songs
yarn build       # the web app, served by the Worker
yarn dev:api     # http://localhost:8787
yarn dev         # the web app with live reload, on http://localhost:3005
```

The schema is built from the classes in `src/songs`. After changing them, update
`schema.graphql` with `yarn workspace @lofi/api test -u`.

## Publish

```sh
yarn wrangler login   # once, in apps/api
yarn deploy           # builds the web app, updates the database and publishes
```

The song commands do not need this: songs added with `--live` show up at once.
