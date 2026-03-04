<script setup>
import { Suspense } from 'vue'
import LoadingSpinner from './components/LoadingSpinner.vue'
</script>

<template>
  <Suspense>
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    <template #fallback>
      <LoadingSpinner />
    </template>
  </Suspense>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
