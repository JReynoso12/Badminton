<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'
import {
  Menu,
  X,
  Home,
  MapPin,
  CreditCard,
  LogIn,
  UserPlus,
  ChevronDown,
  LayoutDashboard,
  LogOut,
} from 'lucide-vue-next'
import { Menu as HeadlessMenu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'

const router = useRouter()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Courts', path: '/courts', icon: MapPin },
  { name: 'Pricing', path: '/pricing', icon: CreditCard },
]

function goTo(path) {
  router.push(path)
  mobileMenuOpen.value = false
}

function handleLogout() {
  authStore.logout()
  router.push('/')
  mobileMenuOpen.value = false
}
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
          <router-link to="/" class="flex items-center gap-2">
            <div class="w-10 h-10 rounded-xl bg-navy flex items-center justify-center shadow-card">
            <span class="text-white font-bold text-lg">B</span>
          </div>
            <div class="leading-tight">
              <span class="block font-bold text-charcoal text-lg">Badminton Club</span>
              <span class="block text-xs text-soft-gray -mt-0.5">Professional Booking</span>
            </div>
        </router-link>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-8">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="text-charcoal hover:text-navy transition-colors duration-300 font-medium"
          >
            {{ item.name }}
          </router-link>

          <div v-if="authStore.isAuthenticated" class="flex items-center gap-4">
            <router-link
              to="/dashboard"
              class="flex items-center gap-2 text-charcoal hover:text-navy transition-colors"
            >
              <LayoutDashboard class="w-5 h-5" />
              Dashboard
            </router-link>
            <HeadlessMenu as="div" class="relative">
              <MenuButton class="flex items-center gap-2 p-2 rounded-xl hover:bg-soft-gray-light transition-colors">
                <div class="w-8 h-8 rounded-full bg-lime/25 flex items-center justify-center">
                  <span class="text-navy font-semibold text-sm">{{ authStore.user?.name?.[0] || 'U' }}</span>
                </div>
                <ChevronDown class="w-4 h-4 text-soft-gray" />
              </MenuButton>
              <transition
                enter-active-class="transition duration-100 ease-out"
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100"
                leave-active-class="transition duration-75 ease-in"
                leave-from-class="opacity-100 scale-100"
                leave-to-class="opacity-0 scale-95"
              >
                <MenuItems class="absolute right-0 mt-2 w-48 rounded-2xl bg-white shadow-soft py-2 border border-slate-200">
                  <MenuItem v-slot="{ active }">
                    <button
                      @click="goTo('/dashboard/profile')"
                      :class="[active ? 'bg-soft-gray-light' : '', 'w-full px-6 py-2 text-left flex items-center gap-2']"
                    >
                      Profile
                    </button>
                  </MenuItem>
                  <MenuItem v-slot="{ active }">
                    <button
                      @click="handleLogout"
                      :class="[active ? 'bg-soft-gray-light' : '', 'w-full px-6 py-2 text-left flex items-center gap-2 text-red-600']"
                    >
                      <LogOut class="w-4 h-4" />
                      Logout
                    </button>
                  </MenuItem>
                </MenuItems>
              </transition>
            </HeadlessMenu>
          </div>
          <div v-else class="flex items-center gap-3">
            <button @click="goTo('/login')" class="text-charcoal hover:text-navy font-medium transition-colors">
              Login
            </button>
            <button @click="goTo('/register')" class="btn-primary flex items-center gap-2">
              <UserPlus class="w-4 h-4" />
              Register
            </button>
          </div>
        </div>

        <!-- Mobile menu button -->
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden p-2 rounded-xl hover:bg-soft-gray-light">
          <Menu v-if="!mobileMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileMenuOpen" class="md:hidden border-t border-soft-gray-light bg-white">
        <div class="px-4 py-4 space-y-2">
          <button
            v-for="item in navItems"
            :key="item.path"
            @click="goTo(item.path)"
            class="block w-full text-left px-4 py-3 rounded-xl hover:bg-soft-gray-light"
          >
            {{ item.name }}
          </button>
          <div v-if="authStore.isAuthenticated" class="pt-2 border-t">
            <button @click="goTo('/dashboard')" class="block w-full text-left px-4 py-3 rounded-xl hover:bg-soft-gray-light">
              Dashboard
            </button>
            <button @click="handleLogout" class="block w-full text-left px-4 py-3 rounded-xl hover:bg-soft-gray-light text-red-600">
              Logout
            </button>
          </div>
          <div v-else class="pt-2 border-t flex gap-2">
            <button @click="goTo('/login')" class="flex-1 btn-secondary py-2">Login</button>
            <button @click="goTo('/register')" class="flex-1 btn-primary py-2">Register</button>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>
