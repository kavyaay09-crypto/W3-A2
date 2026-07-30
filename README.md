# A2 Service — Postgres-backed storage

A small item-tracking API (`POST/GET/PATCH/DELETE /items`) that started with an
in-memory store and now runs against Postgres in Docker, with the app and
database started together via `docker compose up`.

## Quick start

```bash
cp .env.example .env
docker compose up --build
```

- App: http://localhost:3000
- Health check: http://localhost:3000/health → `{"status":"ok","repository":"postgres"}`
- Postgres: localhost:5432 (user `a2user`, password `a2pass`, db `a2db`)

To run the app against the in-memory store instead (no DB needed), set
`REPOSITORY=memory` in `.env` and run `npm install && npm start` directly —
no Docker required for that path.

## What actually changed to add Postgres

Being precise about this, since it's the point of the exercise:

- **New files, zero edits to existing logic:** `src/repositories/postgresItemRepository.js`
  implements the exact same interface as `src/repositories/inMemoryItemRepository.js`
  (documented in `src/repositories/ItemRepository.interface.js`) — same method
  names, same arguments, same return shapes.
- **`src/services/itemService.js` and `src/routes/items.js` were not touched.**
  They only ever call methods on whatever repository object they're given;
  they have no idea whether it's a `Map` in memory or a Postgres table.
- **One line did change:** in `src/index.js`, which repository class gets
  constructed is chosen by `REPOSITORY` in `.env`. That's the wiring, not the
  logic, and it's the only place the decision lives.

## Environment / secrets

- `.env` is gitignored and holds the real connection string.
- `.env.example` is committed and documents every variable with no real
  credentials in it.
- `docker-compose.yml` reads `.env` via `env_file`, then overrides
  `DATABASE_URL`'s host to `db` (the compose service name) so the app
  container can reach Postgres — from your host machine directly, you'd use
  `localhost` instead, which is why `.env.example` calls that out.

## Schema

`db/init.sql` creates the `items` table. Postgres' official image runs any
`.sql` file in `/docker-entrypoint-initdb.d/` automatically, but **only the
first time** a fresh volume is initialized — that's why editing `init.sql`
after the volume already exists won't do anything until you drop the volume
(`docker compose down -v`) and start over.

## Proving persistence

1. `docker compose up --build`
2. Create a couple of rows:
   ```bash
   curl -X POST localhost:3000/items -H 'Content-Type: application/json' \
     -d '{"name":"first item","description":"created before restart"}'
   curl -X POST localhost:3000/items -H 'Content-Type: application/json' \
     -d '{"name":"second item"}'
   curl localhost:3000/items   # confirm both rows are there
   ```
3. Restart everything — app container *and* the database container, not just
   the app process:
   ```bash
   docker compose down
   docker compose up
   ```
   (Deliberately not `down -v` — the whole point is the named volume,
   `pgdata`, is untouched by `down`/`up` and only wiped by `-v`.)
4. `curl localhost:3000/items` again — the same two rows come back with their
   original `id` and `created_at` values, confirming the data lived in the
   `pgdata` volume the whole time and not in process memory.

## Notes / limitations

- No migration tool — `init.sql` is a one-shot bootstrap script, fine for this
  stage but you'd want something like `node-pg-migrate` or Flyway once the
  schema needs to evolve after the volume already has data in it.
- No connection pooling tuning, retries, or graceful shutdown handling — kept
  minimal on purpose so the repository swap stays the visible story.
