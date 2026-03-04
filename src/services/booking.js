import api from './api'

export const bookingService = {
  async getCourts() {
    const { data } = await api.get('/courts')
    return data
  },

  async getAvailability(courtId, date) {
    const { data } = await api.get(`/courts/${courtId}/availability`, { params: { date } })
    return data
  },

  async getReservations() {
    const { data } = await api.get('/reservations')
    return data
  },

  async createReservation(reservationData) {
    const { data } = await api.post('/reservations', reservationData)
    return data
  },

  async cancelReservation(id) {
    await api.delete(`/reservations/${id}`)
  },
}
