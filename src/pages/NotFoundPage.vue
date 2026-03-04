<script setup>
import { useRouter } from 'vue-router'
import { Home } from 'lucide-vue-next'

const router = useRouter()
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-soft-gray-light px-4">
    <div class="text-center">
      <p class="text-8xl font-bold text-electric/30 mb-4">404</p>
      <h1 class="text-2xl font-bold text-charcoal mb-2">Page Not Found</h1>
      <p class="text-soft-gray mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <button @click="router.push('/')" class="btn-primary inline-flex items-center gap-2">
        <Home class="w-5 h-5" />
        Back to Home
      </button>
    </div>
  </div>
</template>
