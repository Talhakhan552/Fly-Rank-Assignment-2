# A2 Assignment - Postgres Integration

## Setup
1. Copy `.env.example` to `.env`
2. Run `docker compose up --build`
3. App runs on `http://localhost:3000`, Postgres on `5432`

## Architecture
- Swapped `InMemoryRepo` for `PostgresRepo` — same interface (`create`,
  `getById`, `list`, `update`, `delete`).
- Routes required minimal changes: added `async/await` since Postgres
  queries are asynchronous (the in-memory version was synchronous).
  No business logic, route paths, or request/response shapes changed —
  only the sync→async mechanics needed for a real DB call.
## Persistence Proof
1. Created two todos via POST `/todos`.
2. Ran `docker compose down` (stops app + Postgres container, keeps volume).
3. Ran `docker compose up` again.
4. GET `/todos` returned both todos (ids 1 and 2) with original
   timestamps — confirming data survived the full stack restart via
   the `postgres_data` Docker volume.

## Files
- `docker-compose.yml` — app + Postgres services
- `init.sql` — creates `todos` table on first container start
- `.env` / `.env.example` — DB connection string (`.env` gitignored)
- `repos/PostgresRepo.js` — Postgres implementation of repo interface
- `repos/InMemoryRepo.js` — original in-memory implementation (kept for reference)