-- Runs automatically once, the first time the postgres data volume is empty
-- (docker-entrypoint-initdb.d convention). Safe to re-run manually thanks to
-- IF NOT EXISTS.

CREATE TABLE IF NOT EXISTS items (
    id          SERIAL PRIMARY KEY,
    name        TEXT NOT NULL,
    description TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
