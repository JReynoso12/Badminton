<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../store/auth'
import {
  LayoutDashboard,
  CalendarPlus,
  CalendarCheck,
  History,
  Wallet,
  User,
  ChevronRight,
  Shield,
  LogOut,
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Book Badminton Court', path: '/dashboard/book', icon: CalendarPlus },
  { name: 'My Reservations', path: '/dashboard/reservations', icon: CalendarCheck },
  { name: 'History', path: '/dashboard/history', icon: History },
  { name: 'Payments', path: '/dashboard/payments', icon: Wallet },
  { name: 'Profile', path: '/dashboard/profile', icon: User },
]

function isActive(path) {
  if (path === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(path)
}

function handleLogout() {
  authStore.logout()
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-soft-gray-light">
    <div class="flex">
      <!-- Sidebar -->
      <aside class="w-64 min-h-screen bg-white border-r border-soft-gray-light fixed left-0 top-0 pt-16 flex flex-col">
        <nav class="p-6 space-y-2 flex-1">
          <router-link
            v-if="authStore.isAdmin"
            to="/admin"
            class="flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 mb-4"
            :class="route.path.startsWith('/admin') ? 'bg-charcoal text-white' : 'hover:bg-soft-gray-light text-charcoal'"
          >
            <div class="flex items-center gap-3">
              <Shield class="w-5 h-5" />
              <span class="font-medium">Admin</span>
            </div>
            <ChevronRight class="w-4 h-4 opacity-40" />
          </router-link>
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300"
            :class="isActive(item.path) ? 'bg-electric text-white' : 'hover:bg-soft-gray-light text-charcoal'"
          >
            <div class="flex items-center gap-3">
              <component :is="item.icon" class="w-5 h-5" />
              <span class="font-medium">{{ item.name }}</span>
            </div>
            <ChevronRight class="w-4 h-4" :class="isActive(item.path) ? 'opacity-80' : 'opacity-40'" />
          </router-link>
        </nav>
        <div class="p-6 pt-0">
          <button
            @click="handleLogout"
            class="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-red-600 hover:bg-red-50 transition-all duration-300"
          >
            <div class="flex items-center gap-3">
              <LogOut class="w-5 h-5" />
              <span class="font-medium">Logout</span>
            </div>
            <ChevronRight class="w-4 h-4 opacity-40" />
          </button>
        </div>
      </aside>

      <!-- Main content -->
      <main class="flex-1 ml-64 pt-16 p-6 min-h-screen">
        <router-view />
      </main>
    </div>
  </div>
</template>
