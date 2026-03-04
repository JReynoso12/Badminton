<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../store/auth'
import { useBookingStore } from '../../store/booking'
import { Calendar, CalendarCheck, Crown, ChevronRight, Heart, Clock3 } from 'lucide-vue-next'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'

const router = useRouter()
const authStore = useAuthStore()
const bookingStore = useBookingStore()

onMounted(async () => {
  await bookingStore.fetchReservations()
})

const selectedDate = ref(new Date().toISOString().split('T')[0])
const selectedSlot = ref('18:00')

const quickSlots = ['06:00', '08:00', '10:00', '13:00', '16:00', '18:00', '20:00']

const favoriteCourts = [
  { id: 1, name: 'Court A', detail: 'Best for fast rallies' },
  { id: 2, name: 'Court B', detail: 'Balanced lighting and spacing' },
  { id: 3, name: 'Court C', detail: 'Premium lane and spectator area' },
]

const calendarOptions = computed(() => ({
  plugins: [dayGridPlugin, interactionPlugin],
  initialView: 'dayGridMonth',
  headerToolbar: { start: 'prev', center: 'title', end: 'next' },
  height: 280,
  events: bookingStore.upcomingBookings.map((r) => ({
    title: r.courtName,
    date: r.date,
    start: `${r.date}T${r.time}`,
  })),
}))

function quickBook() {
  router.push('/dashboard/book')
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-charcoal">Player Dashboard</h1>

    <!-- Stats cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="card p-6 rounded-2xl">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-soft-gray text-sm font-medium">Upcoming Bookings</p>
            <p class="text-2xl font-bold text-charcoal mt-1">{{ bookingStore.upcomingBookings.length }}</p>
          </div>
          <div class="w-12 h-12 rounded-xl bg-navy/10 flex items-center justify-center">
            <Calendar class="w-6 h-6 text-navy" />
          </div>
        </div>
      </div>
      <div class="card p-6 rounded-2xl">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-soft-gray text-sm font-medium">Total Bookings</p>
            <p class="text-2xl font-bold text-charcoal mt-1">{{ bookingStore.reservations.length }}</p>
          </div>
          <div class="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center">
            <CalendarCheck class="w-6 h-6 text-navy" />
          </div>
        </div>
      </div>
      <div class="card p-6 rounded-2xl">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-soft-gray text-sm font-medium">Membership</p>
            <p class="text-2xl font-bold text-charcoal mt-1">Regular</p>
            <p class="text-xs text-soft-gray mt-1">Upgrade to VIP for peak-hour priority</p>
          </div>
          <div class="w-12 h-12 rounded-xl bg-navy/10 flex items-center justify-center">
            <Crown class="w-6 h-6 text-navy" />
          </div>
        </div>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Calendar -->
      <div class="card p-6 rounded-2xl lg:col-span-2">
        <h2 class="font-semibold text-charcoal mb-4">Calendar Preview</h2>
        <FullCalendar :options="calendarOptions" />
      </div>

      <!-- Quick Book -->
      <div class="card p-6 rounded-2xl">
        <h2 class="font-semibold text-charcoal mb-1">Quick Book</h2>
        <p class="text-sm text-soft-gray mb-4">Choose your preferred date and slot.</p>
        <div class="space-y-3">
          <label class="block text-sm font-medium text-charcoal">Date</label>
          <input
            v-model="selectedDate"
            type="date"
            class="w-full border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-navy/20"
          />
          <label class="block text-sm font-medium text-charcoal pt-2">Time Slot</label>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="slot in quickSlots"
              :key="slot"
              @click="selectedSlot = slot"
              class="px-3 py-2 rounded-xl border text-sm font-medium transition-colors"
              :class="selectedSlot === slot ? 'bg-navy text-white border-navy' : 'bg-white text-charcoal border-slate-300 hover:border-navy'"
            >
              {{ slot }}
            </button>
          </div>
          <button @click="quickBook" class="btn-accent w-full mt-2">Book Selected Slot</button>
        </div>
      </div>
    </div>

    <div class="grid lg:grid-cols-2 gap-6">
      <div class="card p-6 rounded-2xl">
        <h2 class="font-semibold text-charcoal mb-4">Favorite Courts</h2>
        <div class="space-y-3">
          <button
            v-for="court in favoriteCourts"
            :key="court.id"
            @click="router.push('/courts')"
            class="w-full flex items-center justify-between p-4 rounded-xl border border-soft-gray-light hover:border-navy hover:bg-navy/5 transition-all duration-300 group"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-lime/20 flex items-center justify-center transition-colors">
                <Heart class="w-5 h-5 text-navy" />
              </div>
              <div class="text-left">
                <p class="font-medium text-charcoal">{{ court.name }}</p>
                <p class="text-sm text-soft-gray">{{ court.detail }}</p>
              </div>
            </div>
            <ChevronRight class="w-5 h-5 text-soft-gray group-hover:text-navy" />
          </button>
        </div>
      </div>

      <div class="card p-6 rounded-2xl">
        <h2 class="font-semibold text-charcoal mb-4">Reservation Actions</h2>
        <div class="space-y-4">
          <button
            @click="router.push('/dashboard/book')"
            class="w-full flex items-center justify-between p-4 rounded-xl border border-soft-gray-light hover:border-navy hover:bg-navy/5 transition-all duration-300 group"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-navy/10 flex items-center justify-center transition-colors">
                <Calendar class="w-5 h-5 text-navy" />
              </div>
              <div class="text-left">
                <p class="font-medium text-charcoal">Book a Court</p>
                <p class="text-sm text-soft-gray">Reserve your next game</p>
              </div>
            </div>
            <ChevronRight class="w-5 h-5 text-soft-gray group-hover:text-navy" />
          </button>
          <button
            @click="router.push('/dashboard/reservations')"
            class="w-full flex items-center justify-between p-4 rounded-xl border border-soft-gray-light hover:border-navy hover:bg-navy/5 transition-all duration-300 group"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-lime/20 flex items-center justify-center transition-colors">
                <Clock3 class="w-5 h-5 text-navy" />
              </div>
              <div class="text-left">
                <p class="font-medium text-charcoal">Manage Reservations</p>
                <p class="text-sm text-soft-gray">Reschedule or review upcoming matches</p>
              </div>
            </div>
            <ChevronRight class="w-5 h-5 text-soft-gray group-hover:text-navy" />
          </button>
        </div>
      </div>
    </div>

    <!-- Upcoming bookings preview -->
    <div class="card p-6 rounded-2xl">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-semibold text-charcoal">Upcoming</h2>
        <router-link
          v-if="bookingStore.upcomingBookings.length > 0"
          to="/dashboard/reservations"
          class="text-navy text-sm font-medium hover:underline"
        >
          View all
        </router-link>
      </div>
      <div v-if="bookingStore.upcomingBookings.length === 0" class="py-12 text-center">
        <CalendarCheck class="w-12 h-12 text-soft-gray mx-auto mb-4 opacity-50" />
        <p class="text-soft-gray font-medium">No bookings yet</p>
        <p class="text-soft-gray text-sm mt-1">Reserve your first badminton court to get started</p>
        <button @click="router.push('/dashboard/book')" class="btn-primary mt-4">
          Book a Court
        </button>
      </div>
      <div v-else class="space-y-3">
        <div
          v-for="booking in bookingStore.upcomingBookings.slice(0, 3)"
          :key="booking.id"
          class="flex items-center justify-between p-4 rounded-xl bg-soft-gray-light/50"
        >
          <div>
            <p class="font-medium text-charcoal">{{ booking.courtName }}</p>
            <p class="text-sm text-soft-gray">{{ booking.date }} at {{ booking.time }}</p>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">{{ booking.status }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
