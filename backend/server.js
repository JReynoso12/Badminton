import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import bookingRoutes from './routes/booking.js'
import paymentRoutes from './routes/payment.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api', bookingRoutes)
app.use('/api', paymentRoutes)

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'BadmintonPro API' })
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
