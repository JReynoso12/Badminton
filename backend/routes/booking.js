import { Router } from 'express'
import { query } from '../db/index.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()
const TIME_SLOTS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']

// Public: get courts
router.get('/courts', async (req, res) => {
  try {
    const { rows } = await query(
      'SELECT id, name, image, price_per_hour AS "pricePerHour" FROM courts ORDER BY id'
    )
    res.json(rows)
  } catch (err) {
    console.error('Get courts error:', err)
    res.status(500).json({ error: 'Failed to get courts' })
  }
})

// Public: get availability for a court on a date
router.get('/courts/:courtId/availability', async (req, res) => {
  try {
    const { courtId } = req.params
    const { date } = req.query
    if (!date) {
      return res.status(400).json({ error: 'Date required' })
    }

    const { rows } = await query(
      `SELECT time FROM reservations WHERE court_id = $1 AND date = $2 AND status = 'confirmed'`,
      [courtId, date]
    )
    const booked = rows.map((r) => r.time)

    const slots = TIME_SLOTS.map((time) => ({
      time,
      available: !booked.includes(time),
    }))
    res.json(slots)
  } catch (err) {
    console.error('Get availability error:', err)
    res.status(500).json({ error: 'Failed to get availability' })
  }
})

// Protected: get user's reservations
router.get('/reservations', authMiddleware, async (req, res) => {
  try {
    const { rows } = await query(
      `SELECT r.id, r.court_name AS "courtName", r.date, r.time, r.status
       FROM reservations r
       WHERE r.user_id = $1 AND r.status != 'cancelled'
       ORDER BY r.date DESC, r.time DESC`,
      [req.user.id]
    )
    res.json(rows)
  } catch (err) {
    console.error('Get reservations error:', err)
    res.status(500).json({ error: 'Failed to get reservations' })
  }
})

// Protected: create reservation
router.post('/reservations', authMiddleware, async (req, res) => {
  try {
    const { courtId, courtName, date, time, price, paymentId, paidAt } = req.body
    if (!courtId || !courtName || !date || !time || price == null) {
      return res.status(400).json({ error: 'courtId, courtName, date, time, and price required' })
    }

    const { rows } = await query(
      `INSERT INTO reservations (user_id, court_id, court_name, date, time, price, payment_id, paid_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, court_name AS "courtName", date, time, status`,
      [req.user.id, courtId, courtName, date, time, price, paymentId || null, paidAt ? new Date(paidAt) : null]
    )
    res.status(201).json({ ...rows[0], status: 'confirmed' })
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Time slot already booked' })
    }
    console.error('Create reservation error:', err)
    res.status(500).json({ error: 'Failed to create reservation' })
  }
})

// Protected: cancel reservation
router.delete('/reservations/:id', authMiddleware, async (req, res) => {
  try {
    const { rows } = await query(
      `UPDATE reservations SET status = 'cancelled' WHERE id = $1 AND user_id = $2 RETURNING id`,
      [req.params.id, req.user.id]
    )
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' })
    }
    res.json({ ok: true })
  } catch (err) {
    console.error('Cancel reservation error:', err)
    res.status(500).json({ error: 'Failed to cancel reservation' })
  }
})

export default router
