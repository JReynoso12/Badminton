<script setup>
import AppNavbar from '../components/AppNavbar.vue'
import AppFooter from '../components/AppFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppNavbar />
    <main class="flex-1 pt-16">
      <div class="max-w-3xl mx-auto px-4 py-16">
        <h1 class="text-3xl font-bold text-charcoal mb-8">Privacy Policy</h1>
        <div class="space-y-6 text-soft-gray">
          <p class="text-charcoal">
            Last updated: {{ new Date().toLocaleDateString() }}
          </p>
          <p>
            BadmintonPro ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our badminton court booking platform.
          </p>
          <h2 class="text-charcoal font-semibold text-xl mt-8">Information We Collect</h2>
          <p>
            We collect information you provide directly: name, email address, payment information, and booking history. We also automatically collect device information and usage data when you access our services.
          </p>
          <h2 class="text-charcoal font-semibold text-xl mt-8">How We Use Your Information</h2>
          <p>
            We use your information to process bookings, send confirmation emails, improve our services, and communicate with you about your account. We do not sell your personal information to third parties.
          </p>
          <h2 class="text-charcoal font-semibold text-xl mt-8">Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your data. Payment information is processed through secure, PCI-compliant payment processors.
          </p>
          <p class="mt-8">
            Contact us at privacy@badmintonpro.com with any privacy-related questions.
          </p>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
