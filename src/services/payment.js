export const paymentService = {
  async pay({ amount, cardName, cardNumber, expiry, cvc, description, metadata }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const sanitized = (cardNumber || '').replace(/\s+/g, '')
        if (!cardName || sanitized.length < 16 || !expiry || !cvc) {
          reject(new Error('Please provide valid payment details.'))
          return
        }

        resolve({
          id: `pay_${Date.now()}`,
          amount,
          currency: 'USD',
          status: 'succeeded',
          description,
          metadata,
          last4: sanitized.slice(-4),
          brand: 'VISA',
          paidAt: new Date().toISOString(),
        })
      }, 900)
    })
  },

  async getPayments() {
    return new Promise((resolve) => {
      setTimeout(() => resolve([]), 250)
    })
  },
}
