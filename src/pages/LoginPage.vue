<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../store/auth'
import AppNavbar from '../components/AppNavbar.vue'
import AppFooter from '../components/AppFooter.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await authStore.login({ email: email.value, password: password.value })
    const redirect = route.query.redirect || '/dashboard'
    router.push(redirect)
  } catch (e) {
    error.value = e.response?.data?.error || e.message || 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppNavbar />
    <main class="flex-1 pt-16 flex items-center justify-center p-6">
      <div class="w-full max-w-md">
        <div class="card p-8">
          <h1 class="text-2xl font-bold text-charcoal mb-2">Welcome back</h1>
          <p class="text-soft-gray mb-6">Sign in to your BadmintonPro account</p>

          <form @submit.prevent="submit" class="space-y-4">
            <div v-if="error" class="p-3 rounded-xl bg-red-50 text-red-600 text-sm">
              {{ error }}
            </div>
            <div>
              <label class="block text-sm font-medium text-charcoal mb-2">Email</label>
              <input
                v-model="email"
                type="email"
                required
                class="w-full px-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent outline-none transition-all"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-charcoal mb-2">Password</label>
              <input
                v-model="password"
                type="password"
                required
                class="w-full px-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <button type="submit" class="btn-primary w-full" :disabled="loading">
              {{ loading ? 'Signing in...' : 'Sign in' }}
            </button>
          </form>

          <p class="mt-6 text-center text-soft-gray text-sm">
            Don't have an account?
            <router-link to="/register" class="text-electric font-medium hover:underline">Create one</router-link>
          </p>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
