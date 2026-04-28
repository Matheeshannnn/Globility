import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

const schema = `
  CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    country_code CHAR(2) NOT NULL,
    country_name VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(100) NOT NULL DEFAULT 'Anonymous',
    created_at TIMESTAMP DEFAULT NOW()
  );

  CREATE INDEX IF NOT EXISTS posts_country_code_idx ON posts(country_code);
`

async function init() {
  try {
    await pool.query(schema)
    console.log('Database initialized')
    await pool.end()
  } catch (err) {
    console.error('Failed to initialize database:', err.message)
    process.exit(1)
  }
}

init()
