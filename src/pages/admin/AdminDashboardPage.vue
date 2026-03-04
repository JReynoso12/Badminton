<script setup>
import { computed, ref } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import {
  DollarSign,
  Calendar,
  MapPin,
  Users,
  Activity,
  Wrench,
  PlusCircle,
  ListFilter,
  Trophy,
} from 'lucide-vue-next'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const chartData = ref({
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Revenue ($)',
      data: [420, 380, 510, 480, 620, 890, 720],
      backgroundColor: 'rgba(10, 31, 68, 0.85)',
      borderRadius: 8,
    },
  ],
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: 'rgba(0,0,0,0.05)' },
    },
    x: {
      grid: { display: false },
    },
  },
}

const stats = [
  { label: 'Total Revenue', value: '$12,450', icon: DollarSign },
  { label: "Today's Bookings", value: '24', icon: Calendar },
  { label: 'Active Badminton Courts', value: '6', icon: MapPin },
  { label: 'Registered Users', value: '1,284', icon: Users },
]

const allBookings = [
  { id: 1, user: 'John D.', court: 'Court A', date: 'Mar 4, 2026', time: '10:00 AM', payment: 'Paid', status: 'Confirmed' },
  { id: 2, user: 'Jane S.', court: 'Court B', date: 'Mar 4, 2026', time: '11:00 AM', payment: 'Paid', status: 'Confirmed' },
  { id: 3, user: 'Mike R.', court: 'Court C', date: 'Mar 4, 2026', time: '2:00 PM', payment: 'Pending', status: 'Pending' },
  { id: 4, user: 'Sarah L.', court: 'Court A', date: 'Mar 5, 2026', time: '4:00 PM', payment: 'Paid', status: 'Confirmed' },
  { id: 5, user: 'Tom K.', court: 'Court B', date: 'Mar 5, 2026', time: '6:00 PM', payment: 'Paid', status: 'Confirmed' },
  { id: 6, user: 'Kyle P.', court: 'Court D', date: 'Mar 6, 2026', time: '8:00 AM', payment: 'Pending', status: 'Pending' },
]

const sortBy = ref('date')

const recentBookings = computed(() => allBookings.slice(0, 4))

const sortedBookings = computed(() => {
  const items = [...allBookings]
  if (sortBy.value === 'court') return items.sort((a, b) => a.court.localeCompare(b.court))
  if (sortBy.value === 'member') return items.sort((a, b) => a.user.localeCompare(b.user))
  return items.sort((a, b) => a.date.localeCompare(b.date))
})
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-charcoal">Admin Dashboard</h1>

    <!-- Stats row -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white rounded-2xl p-6 shadow-card border border-soft-gray-light/50"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-soft-gray text-sm font-medium">{{ stat.label }}</p>
            <p class="text-2xl font-bold text-charcoal mt-1">{{ stat.value }}</p>
          </div>
          <div class="w-12 h-12 rounded-xl bg-navy/10 flex items-center justify-center">
            <component :is="stat.icon" class="w-6 h-6 text-navy" />
          </div>
        </div>
      </div>
    </div>

    <!-- Court and tournament management -->
    <div class="grid lg:grid-cols-3 gap-6">
      <div class="bg-white rounded-2xl p-6 shadow-card border border-soft-gray-light/50">
        <h2 class="font-semibold text-charcoal mb-4">Court Management</h2>
        <div class="space-y-3">
          <button class="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 hover:border-navy hover:bg-navy/5 transition-colors">
            <span class="flex items-center gap-2 text-charcoal font-medium"><PlusCircle class="w-4 h-4 text-navy" /> Add Court</span>
            <span class="text-soft-gray text-sm">Action</span>
          </button>
          <button class="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 hover:border-navy hover:bg-navy/5 transition-colors">
            <span class="flex items-center gap-2 text-charcoal font-medium"><Wrench class="w-4 h-4 text-navy" /> Schedule Maintenance</span>
            <span class="text-soft-gray text-sm">Action</span>
          </button>
          <button class="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 hover:border-navy hover:bg-navy/5 transition-colors">
            <span class="flex items-center gap-2 text-charcoal font-medium"><ListFilter class="w-4 h-4 text-navy" /> Court Status Overview</span>
            <span class="text-soft-gray text-sm">View</span>
          </button>
        </div>
      </div>
      <div class="bg-white rounded-2xl p-6 shadow-card border border-soft-gray-light/50">
        <h2 class="font-semibold text-charcoal mb-4">Payment Summary</h2>
        <div class="space-y-3 text-sm">
          <div class="flex items-center justify-between p-3 rounded-xl bg-soft-gray-light">
            <span class="text-soft-gray">Paid Transactions</span>
            <span class="font-semibold text-charcoal">142</span>
          </div>
          <div class="flex items-center justify-between p-3 rounded-xl bg-soft-gray-light">
            <span class="text-soft-gray">Pending Payments</span>
            <span class="font-semibold text-charcoal">11</span>
          </div>
          <div class="flex items-center justify-between p-3 rounded-xl bg-soft-gray-light">
            <span class="text-soft-gray">Monthly Revenue</span>
            <span class="font-semibold text-charcoal">$12,450</span>
          </div>
        </div>
      </div>
      <div class="bg-white rounded-2xl p-6 shadow-card border border-soft-gray-light/50">
        <h2 class="font-semibold text-charcoal mb-4">Tournament Scheduling</h2>
        <div class="p-4 rounded-xl bg-lime/15 border border-lime/40">
          <p class="text-charcoal font-medium flex items-center gap-2 mb-2"><Trophy class="w-4 h-4 text-navy" /> Weekend Challenge Cup</p>
          <p class="text-sm text-soft-gray mb-3">Registration closes Friday, 6:00 PM.</p>
          <button class="btn-primary w-full">Manage Brackets</button>
        </div>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Revenue chart -->
      <div class="lg:col-span-2 bg-white rounded-2xl p-6 shadow-card border border-soft-gray-light/50">
        <h2 class="font-semibold text-charcoal mb-4">Revenue (Last 7 Days)</h2>
        <div class="h-64">
          <Bar :data="chartData" :options="chartOptions" />
        </div>
      </div>

      <!-- Recent activity -->
      <div class="bg-white rounded-2xl p-6 shadow-card border border-soft-gray-light/50">
        <h2 class="font-semibold text-charcoal mb-4">Recent Activity</h2>
        <div class="space-y-4">
          <div
            v-for="b in recentBookings"
            :key="b.id"
            class="flex items-center gap-3 p-3 rounded-xl bg-soft-gray-light/30"
          >
            <div class="w-8 h-8 rounded-full bg-navy/10 flex items-center justify-center flex-shrink-0">
              <Activity class="w-4 h-4 text-navy" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-medium text-charcoal text-sm truncate">{{ b.user }} booked {{ b.court }}</p>
              <p class="text-xs text-soft-gray">{{ b.time }} · {{ b.status }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Booking table -->
    <div class="bg-white rounded-2xl shadow-card border border-soft-gray-light/50 overflow-hidden">
      <div class="p-6 border-b border-soft-gray-light flex items-center justify-between gap-4">
        <h2 class="font-semibold text-charcoal">Booking Table</h2>
        <select
          v-model="sortBy"
          class="border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20"
        >
          <option value="date">Sort by Date</option>
          <option value="court">Sort by Court</option>
          <option value="member">Sort by Member</option>
        </select>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="bg-soft-gray-light/30">
              <th class="text-left px-6 py-4 text-sm font-medium text-charcoal">User</th>
              <th class="text-left px-6 py-4 text-sm font-medium text-charcoal">Court</th>
              <th class="text-left px-6 py-4 text-sm font-medium text-charcoal">Date</th>
              <th class="text-left px-6 py-4 text-sm font-medium text-charcoal">Time</th>
              <th class="text-left px-6 py-4 text-sm font-medium text-charcoal">Payment</th>
              <th class="text-left px-6 py-4 text-sm font-medium text-charcoal">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="b in sortedBookings"
              :key="b.id"
              class="border-b border-soft-gray-light last:border-0 hover:bg-soft-gray-light/20 transition-colors"
            >
              <td class="px-6 py-4 text-charcoal">{{ b.user }}</td>
              <td class="px-6 py-4 text-charcoal">{{ b.court }}</td>
              <td class="px-6 py-4 text-soft-gray">{{ b.date }}</td>
              <td class="px-6 py-4 text-soft-gray">{{ b.time }}</td>
              <td class="px-6 py-4 text-soft-gray">{{ b.payment }}</td>
              <td class="px-6 py-4">
                <span
                  class="px-3 py-1 rounded-full text-xs font-medium"
                  :class="b.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'"
                >
                  {{ b.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
