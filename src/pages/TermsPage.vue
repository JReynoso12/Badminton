<script setup>
import AppNavbar from '../components/AppNavbar.vue'
import AppFooter from '../components/AppFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppNavbar />
    <main class="flex-1 pt-16">
      <div class="max-w-3xl mx-auto px-4 py-16">
        <h1 class="text-3xl font-bold text-charcoal mb-8">Terms & Conditions</h1>
        <div class="prose prose-charcoal max-w-none space-y-6 text-soft-gray">
          <p class="text-charcoal">
            Last updated: {{ new Date().toLocaleDateString() }}
          </p>
          <p>
            Welcome to BadmintonPro. By accessing or using our badminton court booking platform, you agree to be bound by these Terms and Conditions.
          </p>
          <h2 class="text-charcoal font-semibold text-xl mt-8">1. Booking Policy</h2>
          <p>
            Badminton court reservations must be paid in full at the time of booking. Cancellations made more than 24 hours in advance will receive a full refund. Cancellations within 24 hours are non-refundable.
          </p>
          <h2 class="text-charcoal font-semibold text-xl mt-8">2. Badminton Court Usage</h2>
          <p>
            Users are responsible for the condition of the badminton court during their reserved time. Any damage caused will be charged to the account holder. Proper athletic attire and non-marking shoes are required.
          </p>
          <h2 class="text-charcoal font-semibold text-xl mt-8">3. Membership</h2>
          <p>
            Monthly and annual memberships are billed in advance. Cancellation requests must be submitted at least 7 days before the next billing cycle. No partial refunds for unused membership periods.
          </p>
          <p class="mt-8">
            For questions regarding these terms, please contact us at legal@badmintonpro.com.
          </p>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
