<script setup>
import { onMounted } from 'vue'
import { useBookingStore } from '../../store/booking'
import { History } from 'lucide-vue-next'

const bookingStore = useBookingStore()

onMounted(() => bookingStore.fetchReservations())
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-charcoal">Booking History</h1>

    <div v-if="bookingStore.pastBookings.length === 0" class="card p-12 text-center">
      <History class="w-16 h-16 text-soft-gray mx-auto mb-4 opacity-50" />
      <p class="text-soft-gray font-medium text-lg">No past bookings</p>
      <p class="text-soft-gray text-sm mt-1">Your completed reservations will appear here</p>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="r in bookingStore.pastBookings"
        :key="r.id"
        class="card p-6 flex flex-col sm:flex-row sm:items-center justify-between"
      >
        <div>
          <h3 class="font-semibold text-charcoal">{{ r.courtName }}</h3>
          <p class="text-soft-gray text-sm">{{ r.date }} at {{ r.time }}</p>
        </div>
        <span class="px-3 py-1 rounded-full text-xs font-medium bg-soft-gray-light text-soft-gray mt-2 sm:mt-0">
          Completed
        </span>
      </div>
    </div>
  </div>
</template>
