import api from './api'

// Mock data for demo - replace with real API
const MOCK_COURTS = [
  { id: 1, name: 'Court A', image: '/badminton-photo.png', pricePerHour: 45 },
  { id: 2, name: 'Court B', image: '/badminton-photo.png', pricePerHour: 45 },
  { id: 3, name: 'Court C (Premium)', image: '/badminton-photo.png', pricePerHour: 65 },
]

const TIME_SLOTS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']

export const bookingService = {
  async getCourts() {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_COURTS), 300))
  },

  async getAvailability(courtId, date) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const booked = Math.random() > 0.6 ? ['10:00', '14:00', '18:00'] : []
        resolve(
          TIME_SLOTS.map((time) => ({
            time,
            available: !booked.includes(time),
          }))
        )
      }, 300)
    })
  },

  async getReservations() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, courtName: 'Court A', date: '2025-03-05', time: '10:00', status: 'confirmed' },
          { id: 2, courtName: 'Court B', date: '2025-03-07', time: '14:00', status: 'confirmed' },
        ])
      }, 300)
    })
  },

  async createReservation(data) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now(),
          ...data,
          status: 'confirmed',
        })
      }, 500)
    })
  },

  async cancelReservation(id) {
    return new Promise((resolve) => setTimeout(resolve, 300))
  },
}
