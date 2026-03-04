<script setup>
import { onMounted } from 'vue'
import { useBookingStore } from '../../store/booking'
import { Calendar, CalendarCheck } from 'lucide-vue-next'

const bookingStore = useBookingStore()

onMounted(() => bookingStore.fetchReservations())
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-charcoal">My Reservations</h1>

    <div v-if="bookingStore.loading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="card p-6 animate-pulse">
        <div class="h-5 bg-soft-gray-light rounded w-1/3 mb-4" />
        <div class="h-4 bg-soft-gray-light rounded w-1/2" />
      </div>
    </div>

    <div v-else-if="bookingStore.reservations.length === 0" class="card p-12 text-center">
      <CalendarCheck class="w-16 h-16 text-soft-gray mx-auto mb-4 opacity-50" />
      <p class="text-soft-gray font-medium text-lg">No reservations yet</p>
      <p class="text-soft-gray text-sm mt-1">Book your first badminton court to get started</p>
      <router-link to="/dashboard/book" class="btn-primary inline-block mt-6">
        Book a Court
      </router-link>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="r in bookingStore.reservations"
        :key="r.id"
        class="card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-electric/10 flex items-center justify-center flex-shrink-0">
            <Calendar class="w-6 h-6 text-electric" />
          </div>
          <div>
            <h3 class="font-semibold text-charcoal">{{ r.courtName }}</h3>
            <p class="text-soft-gray text-sm">{{ r.date }} at {{ r.time }}</p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <span class="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
            {{ r.status }}
          </span>
          <button
            v-if="new Date(r.date + ' ' + r.time) > new Date()"
            @click="bookingStore.cancelReservation(r.id)"
            class="text-red-600 text-sm font-medium hover:underline"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
