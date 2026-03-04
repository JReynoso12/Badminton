<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBookingStore } from '../store/booking'
const router = useRouter()
const bookingStore = useBookingStore()

onMounted(() => bookingStore.fetchCourts())
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <h1 class="text-3xl font-bold text-charcoal mb-4">Our Badminton Courts</h1>
    <p class="text-soft-gray mb-12 max-w-2xl">Choose from our premium badminton courts. All include pro lighting, changing rooms, and racket storage.</p>

    <!-- Loading skeleton -->
    <div v-if="bookingStore.loading" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 6" :key="i" class="card animate-pulse">
        <div class="aspect-[4/3] bg-soft-gray-light rounded-xl mb-4" />
        <div class="h-5 bg-soft-gray-light rounded w-1/3 mb-2" />
        <div class="h-4 bg-soft-gray-light rounded w-1/4" />
      </div>
    </div>

    <!-- Courts grid -->
    <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="court in bookingStore.courts"
        :key="court.id"
        class="card-hover overflow-hidden group cursor-pointer"
        @click="router.push({ name: 'BookCourt', query: { courtId: court.id } })"
      >
        <div class="aspect-[4/3] overflow-hidden">
          <img
            :src="court.image"
            :alt="court.name"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div class="p-6">
          <h3 class="font-semibold text-charcoal text-lg mb-2">{{ court.name }}</h3>
          <p class="text-electric font-semibold mb-4">${{ court.pricePerHour }}/hr</p>
          <button class="btn-primary w-full">
            View Availability
          </button>
        </div>
      </div>
    </div>

    <div v-if="!bookingStore.loading && bookingStore.courts.length === 0" class="text-center py-20">
      <p class="text-soft-gray text-lg">No badminton courts available at the moment.</p>
      <p class="text-soft-gray text-sm mt-2">Check back soon for new court listings.</p>
    </div>
  </div>
</template>
