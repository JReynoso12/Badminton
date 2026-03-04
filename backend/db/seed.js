import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import pg from 'pg'
import bcrypt from 'bcryptjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '..', '.env') })
dotenv.config({ path: path.join(__dirname, '..', '..', '.env') })

const conn = process.env.DATABASE_URL
if (!conn || typeof conn !== 'string') {
  console.error('DATABASE_URL is missing. Create backend/.env with your PostgreSQL connection string.')
  process.exit(1)
}

const pool = new pg.Pool({ connectionString: conn })

async function seed() {
  try {
    // Seed courts
    await pool.query(`
      INSERT INTO courts (name, image, price_per_hour) VALUES
        ('Court A', '/badminton-photo.png', 45),
        ('Court B', '/badminton-photo.png', 45),
        ('Court C (Premium)', '/badminton-photo.png', 65)
      ON CONFLICT (name) DO NOTHING
    `)
    console.log('✓ Courts seeded')

    // Create admin user (admin@badmintonpro.com / admin123)
    const adminHash = await bcrypt.hash('admin123', 10)
    await pool.query(`
      INSERT INTO users (email, name, password_hash, role)
      VALUES ('admin@badmintonpro.com', 'Admin User', $1, 'admin')
      ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash, role = 'admin'
    `, [adminHash])
    console.log('✓ Admin user created (admin@badmintonpro.com / admin123)')

    console.log('✓ Seed completed')
  } catch (err) {
    console.error('Seed failed:', err.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

seed()
