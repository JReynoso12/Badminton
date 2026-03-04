import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { bookingService } from '../services/booking'

export const useBookingStore = defineStore('booking', () => {
  const reservations = ref([])
  const courts = ref([])
  const availability = ref({})
  const loading = ref(false)

  const upcomingBookings = computed(() =>
    reservations.value.filter((r) => new Date(r.date + ' ' + r.time) > new Date())
  )
  const pastBookings = computed(() =>
    reservations.value.filter((r) => new Date(r.date + ' ' + r.time) <= new Date())
  )

  async function fetchCourts() {
    loading.value = true
    try {
      courts.value = await bookingService.getCourts()
      return courts.value
    } finally {
      loading.value = false
    }
  }

  async function fetchAvailability(courtId, date) {
    loading.value = true
    try {
      const slots = await bookingService.getAvailability(courtId, date)
      availability.value[`${courtId}-${date}`] = slots
      return slots
    } finally {
      loading.value = false
    }
  }

  async function fetchReservations() {
    loading.value = true
    try {
      reservations.value = await bookingService.getReservations()
      return reservations.value
    } finally {
      loading.value = false
    }
  }

  async function createReservation(data) {
    const reservation = await bookingService.createReservation(data)
    reservations.value.unshift(reservation)
    return reservation
  }

  async function cancelReservation(id) {
    await bookingService.cancelReservation(id)
    reservations.value = reservations.value.filter((r) => r.id !== id)
  }

  return {
    reservations,
    courts,
    availability,
    loading,
    upcomingBookings,
    pastBookings,
    fetchCourts,
    fetchAvailability,
    fetchReservations,
    createReservation,
    cancelReservation,
  }
})
