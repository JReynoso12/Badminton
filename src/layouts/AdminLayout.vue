<script setup>
import { useRouter } from 'vue-router'
import { LayoutDashboard, ArrowLeft } from 'lucide-vue-next'

const router = useRouter()
</script>

<template>
  <div class="min-h-screen bg-soft-gray-light pt-16">
    <div class="max-w-7xl mx-auto p-6">
      <button
        @click="router.push('/dashboard')"
        class="flex items-center gap-2 text-charcoal hover:text-electric mb-6 transition-colors"
      >
        <ArrowLeft class="w-4 h-4" />
        Back to Dashboard
      </button>
      <router-view />
    </div>
  </div>
</template>
