import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import pg from 'pg'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
// Load .env from backend/ or project root
dotenv.config({ path: path.join(__dirname, '..', '.env') })
dotenv.config({ path: path.join(__dirname, '..', '..', '.env') })

const conn = process.env.DATABASE_URL
if (!conn || typeof conn !== 'string') {
  console.error('DATABASE_URL is missing. Create backend/.env with:')
  console.error('  DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/badminton_db')
  process.exit(1)
}

const pool = new pg.Pool({ connectionString: conn })

async function migrate() {
  const schemaPath = path.join(__dirname, 'schema.sql')
  const schema = fs.readFileSync(schemaPath, 'utf8')

  try {
    await pool.query(schema)
    console.log('✓ Schema migrated successfully')
  } catch (err) {
    console.error('Migration failed:', err.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

migrate()
