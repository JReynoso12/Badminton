<script setup>
import { useRouter } from 'vue-router'
import {
  CalendarClock,
  LayoutGrid,
  CreditCard,
  Trophy,
  BarChart3,
  Star,
  ArrowRight,
} from 'lucide-vue-next'

const router = useRouter()

const features = [
  {
    icon: CalendarClock,
    title: 'Real-Time Booking',
    description: 'Check live court availability and lock in your preferred time in seconds.',
  },
  {
    icon: LayoutGrid,
    title: 'Court Management',
    description: 'Handle multiple courts, schedules, and maintenance windows from one dashboard.',
  },
  {
    icon: CreditCard,
    title: 'Payment Tracking',
    description: 'Track paid, pending, and completed transactions with clear revenue snapshots.',
  },
  {
    icon: Trophy,
    title: 'Tournament Management',
    description: 'Set up tournaments, monitor participants, and keep brackets organized.',
  },
]

const courts = [
  { id: 1, name: 'Court A', details: 'Wood flooring · LED lighting', image: '/badminton-photo.png' },
  { id: 2, name: 'Court B', details: 'Climate controlled · Tournament ready', image: '/pickleball-photo.png' },
  { id: 3, name: 'Court C', details: 'Premium lane spacing · Spectator seats', image: '/badminton-photo.png' },
]

const testimonials = [
  {
    name: 'Alden Reyes',
    role: 'Club Member',
    quote: 'The booking flow is fast and reliable. I can reserve a court in less than a minute before work.',
  },
  {
    name: 'Mira Santos',
    role: 'Team Captain',
    quote: 'Scheduling weekly training is much easier now. Real-time slots prevent double bookings.',
  },
  {
    name: 'Jules Navarro',
    role: 'Tournament Organizer',
    quote: 'The admin tools and reports made our event operations look highly professional.',
  },
]
</script>

<template>
  <div class="bg-soft-gray-light">
    <!-- Hero Section -->
    <section class="relative min-h-[88vh] flex items-center justify-center overflow-hidden">
      <div
        class="absolute inset-0 bg-cover bg-center"
        style="background-image: url('/badminton-photo.png')"
      />
      <div class="absolute inset-0 bg-navy/75 backdrop-blur-[1px]" />
      <div class="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <p class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm mb-6">
          <Star class="w-4 h-4 text-lime" />
          Trusted by badminton clubs and active players
        </p>
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Book Your Badminton Court in Seconds
        </h1>
        <p class="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          A modern booking system with real-time schedules, secure payments, and admin analytics for professional club operations.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button @click="router.push('/dashboard/book')" class="btn-accent flex items-center justify-center gap-2">
            Reserve Your Court Now
            <ArrowRight class="w-4 h-4" />
          </button>
          <button @click="router.push('/courts')" class="btn-ghost">
            View Court Availability
          </button>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-charcoal text-center mb-4">Professional Features</h2>
        <p class="text-soft-gray text-center max-w-2xl mx-auto mb-16">
          Automation and analytics built for modern badminton club management.
        </p>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="card-hover p-6 rounded-2xl"
          >
            <div class="w-12 h-12 rounded-xl bg-lime/15 flex items-center justify-center mb-4">
              <component :is="feature.icon" class="w-6 h-6 text-navy" />
            </div>
            <h3 class="font-semibold text-charcoal text-lg mb-2">{{ feature.title }}</h3>
            <p class="text-soft-gray text-sm">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Court Gallery -->
    <section class="py-20 bg-soft-gray-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-charcoal text-center mb-4">Court Gallery</h2>
        <p class="text-soft-gray text-center max-w-2xl mx-auto mb-16">
          Showcase your actual courts to build trust and increase bookings.
        </p>
        <div class="grid md:grid-cols-3 gap-6">
          <div
            v-for="court in courts"
            :key="court.id"
            class="card-hover overflow-hidden group"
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
              <p class="text-soft-gray mb-4">{{ court.details }}</p>
              <button
                @click="router.push('/courts')"
                class="text-navy font-semibold hover:underline flex items-center gap-1"
              >
                Book This Court
                <ArrowRight class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-charcoal text-center mb-4">What Members Say</h2>
        <p class="text-soft-gray text-center max-w-2xl mx-auto mb-12">
          Feedback from players and organizers using the platform every week.
        </p>
        <div class="grid md:grid-cols-3 gap-6">
          <article
            v-for="item in testimonials"
            :key="item.name"
            class="bg-soft-gray-light border border-slate-200 rounded-2xl p-6"
          >
            <p class="text-charcoal leading-relaxed mb-6">"{{ item.quote }}"</p>
            <div>
              <p class="font-semibold text-charcoal">{{ item.name }}</p>
              <p class="text-sm text-soft-gray">{{ item.role }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-navy">
      <div class="max-w-3xl mx-auto px-4 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Upgrade Your Club Experience?
        </h2>
        <p class="text-white/80 mb-10">
          Deliver a professional booking journey with real-time scheduling, automated confirmations, and premium member experience.
        </p>
        <button
          @click="router.push('/register')"
          class="btn-accent text-lg px-8 py-4"
        >
          Reserve Your Court Now
        </button>
      </div>
    </section>
  </div>
</template>
