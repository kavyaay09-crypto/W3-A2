const { Pool } = require('pg');
require('dotenv').config();

if (!process.env.DATABASE_URL) {
  // Only matters if REPOSITORY=postgres; the in-memory path never touches this file.
  console.warn('DATABASE_URL is not set — the Postgres repository will fail to connect.');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;
