import { pool } from "../utils/db";
import { log } from "../utils/logger";

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS candidates (
      id SERIAL PRIMARY KEY,
      name TEXT,
      skills TEXT[],
      resume_text TEXT,
      embedding vector(1536)
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS jobs (
      id SERIAL PRIMARY KEY,
      title TEXT,
      description TEXT,
      embedding vector(1536)
    );
  `);

  log("Tables ensured", "info");
}
