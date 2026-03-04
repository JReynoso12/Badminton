<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../../store/auth'
import { User } from 'lucide-vue-next'

const authStore = useAuthStore()
const name = ref(authStore.user?.name || '')
const email = ref(authStore.user?.email || '')
const saved = ref(false)

function save() {
  saved.value = true
  setTimeout(() => (saved.value = false), 2000)
}
</script>

<template>
  <div class="space-y-6 max-w-2xl">
    <h1 class="text-2xl font-bold text-charcoal">Profile</h1>

    <div class="card p-6">
      <div class="flex items-center gap-4 mb-8">
        <div class="w-16 h-16 rounded-full bg-electric/20 flex items-center justify-center">
          <User class="w-8 h-8 text-electric" />
        </div>
        <div>
          <h2 class="font-semibold text-charcoal text-lg">{{ authStore.user?.name }}</h2>
          <p class="text-soft-gray">{{ authStore.user?.email }}</p>
        </div>
      </div>

      <form @submit.prevent="save" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-charcoal mb-2">Name</label>
          <input
            v-model="name"
            type="text"
            class="w-full px-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-charcoal mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            disabled
            class="w-full px-4 py-3 rounded-xl border border-soft-gray-light bg-soft-gray-light/50 text-soft-gray"
          />
          <p class="text-xs text-soft-gray mt-1">Email cannot be changed</p>
        </div>
        <button type="submit" class="btn-primary" :class="{ 'opacity-70': saved }">
          {{ saved ? 'Saved!' : 'Save Changes' }}
        </button>
      </form>
    </div>
  </div>
</template>
