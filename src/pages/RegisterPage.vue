<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'
import AppNavbar from '../components/AppNavbar.vue'
import AppFooter from '../components/AppFooter.vue'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await authStore.register({ name: name.value, email: email.value, password: password.value })
    router.push('/dashboard')
  } catch (e) {
    error.value = e.response?.data?.error || e.message || 'Registration failed. Please try again.'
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
          <h1 class="text-2xl font-bold text-charcoal mb-2">Create your account</h1>
          <p class="text-soft-gray mb-6">Start booking badminton courts in seconds</p>

          <form @submit.prevent="submit" class="space-y-4">
            <div v-if="error" class="p-3 rounded-xl bg-red-50 text-red-600 text-sm">
              {{ error }}
            </div>
            <div>
              <label class="block text-sm font-medium text-charcoal mb-2">Full name</label>
              <input
                v-model="name"
                type="text"
                required
                class="w-full px-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent outline-none transition-all"
                placeholder="Jane Doe"
              />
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
                minlength="6"
                class="w-full px-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <button type="submit" class="btn-primary w-full" :disabled="loading">
              {{ loading ? 'Creating account...' : 'Create account' }}
            </button>
          </form>

          <p class="mt-6 text-center text-soft-gray text-sm">
            Already have an account?
            <router-link to="/login" class="text-electric font-medium hover:underline">Sign in</router-link>
          </p>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
