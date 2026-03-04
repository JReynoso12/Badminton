import { Router } from 'express'
import { query } from '../db/index.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()

// Protected: process payment (simplified - in production use Stripe etc.)
router.post('/pay', authMiddleware, async (req, res) => {
  try {
    const { amount, description, metadata, cardName, cardNumber } = req.body
    if (amount == null || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount required' })
    }

    const last4 = (cardNumber || '').replace(/\s+/g, '').slice(-4)
    if (last4.length < 4) {
      return res.status(400).json({ error: 'Valid card number required' })
    }

    const { rows } = await query(
      `INSERT INTO payments (user_id, amount, description, last4, metadata)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, amount, status, description, last4, paid_at AS "paidAt"`,
      [req.user.id, amount, description || null, last4, metadata ? JSON.stringify(metadata) : null]
    )

    const payment = rows[0]
    res.status(201).json({
      id: `pay_${payment.id}`,
      amount: Number(payment.amount),
      status: 'succeeded',
      description: payment.description,
      last4: payment.last4,
      paidAt: payment.paidAt,
    })
  } catch (err) {
    console.error('Payment error:', err)
    res.status(500).json({ error: 'Payment failed' })
  }
})

// Protected: get user's payments
router.get('/payments', authMiddleware, async (req, res) => {
  try {
    const { rows } = await query(
      `SELECT id, amount, status, description, last4, paid_at AS "paidAt", created_at AS "createdAt"
       FROM payments
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.user.id]
    )
    res.json(rows.map((r) => ({
      id: `pay_${r.id}`,
      amount: Number(r.amount),
      status: r.status,
      description: r.description,
      last4: r.last4,
      paidAt: r.paidAt,
    })))
  } catch (err) {
    console.error('Get payments error:', err)
    res.status(500).json({ error: 'Failed to get payments' })
  }
})

export default router
