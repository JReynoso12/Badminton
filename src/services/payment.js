import api from './api'

export const paymentService = {
  async pay(payload) {
    const { data } = await api.post('/pay', payload)
    return data
  },

  async getPayments() {
    const { data } = await api.get('/payments')
    return data
  },
}
