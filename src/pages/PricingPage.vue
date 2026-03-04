<script setup>
import { useRouter } from 'vue-router'
import { Check } from 'lucide-vue-next'

const router = useRouter()

const plans = [
  {
    name: 'Pay as you go',
    price: 0,
    description: 'Perfect for casual players',
    features: ['Book any badminton court, any time', 'Pay per session', 'No commitment', 'Cancel anytime'],
    cta: 'Start Booking',
    primary: false,
  },
  {
    name: 'Monthly Member',
    price: 49,
    description: 'For regular players',
    features: ['10% off all bookings', 'Priority reservation window', 'Free cancellation up to 24h', 'Member-only events'],
    cta: 'Get Membership',
    primary: true,
  },
  {
    name: 'Annual Pro',
    price: 399,
    description: 'Best value for serious players',
    features: ['20% off all bookings', '48h priority window', 'Free monthly clinic', 'Dedicated support'],
    cta: 'Go Pro',
    primary: false,
  },
]
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <h1 class="text-3xl font-bold text-charcoal text-center mb-4">Simple, Transparent Pricing</h1>
    <p class="text-soft-gray text-center max-w-2xl mx-auto mb-16">Choose the plan that fits your game. No hidden fees.</p>

    <div class="grid md:grid-cols-3 gap-8">
      <div
        v-for="plan in plans"
        :key="plan.name"
        class="card p-6 rounded-2xl relative"
        :class="plan.primary ? 'ring-2 ring-electric shadow-soft' : ''"
      >
        <div v-if="plan.primary" class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-electric text-white text-sm font-medium rounded-full">
          Most Popular
        </div>
        <h3 class="font-semibold text-charcoal text-xl mb-2">{{ plan.name }}</h3>
        <p class="text-soft-gray text-sm mb-6">{{ plan.description }}</p>
        <div class="mb-6">
          <span class="text-3xl font-bold text-charcoal">${{ plan.price }}</span>
          <span v-if="plan.price > 0" class="text-soft-gray">/mo</span>
        </div>
        <ul class="space-y-3 mb-8">
          <li v-for="feature in plan.features" :key="feature" class="flex items-center gap-2 text-charcoal text-sm">
            <Check class="w-5 h-5 text-electric flex-shrink-0" />
            {{ feature }}
          </li>
        </ul>
        <button
          @click="router.push('/register')"
          :class="plan.primary ? 'btn-primary w-full' : 'btn-secondary w-full'"
        >
          {{ plan.cta }}
        </button>
      </div>
    </div>
  </div>
</template>
