<script setup>
import { MapPin, Mail, Phone, Twitter, Instagram, Facebook } from 'lucide-vue-next'
</script>

<template>
  <footer class="bg-navy text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div class="md:col-span-2">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 rounded-xl bg-lime text-navy flex items-center justify-center">
              <span class="text-navy font-bold text-lg">B</span>
            </div>
            <span class="font-bold text-xl">Badminton Club</span>
          </div>
          <p class="text-soft-gray text-sm max-w-sm">
            A professional booking platform for badminton clubs with real-time reservations, secure payments, and streamlined operations.
          </p>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Contact</h4>
          <ul class="space-y-3 text-soft-gray text-sm">
            <li class="flex items-center gap-2">
              <MapPin class="w-4 h-4 flex-shrink-0" />
              123 Shuttle Street, Sports City
            </li>
            <li class="flex items-center gap-2">
              <Mail class="w-4 h-4 flex-shrink-0" />
              hello@badmintonpro.com
            </li>
            <li class="flex items-center gap-2">
              <Phone class="w-4 h-4 flex-shrink-0" />
              (555) 123-4567
            </li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Community</h4>
          <div class="flex gap-4">
            <a href="#" class="p-2 rounded-xl bg-navy-light hover:bg-lime hover:text-navy transition-colors">
              <Twitter class="w-5 h-5" />
            </a>
            <a href="#" class="p-2 rounded-xl bg-navy-light hover:bg-lime hover:text-navy transition-colors">
              <Instagram class="w-5 h-5" />
            </a>
            <a href="#" class="p-2 rounded-xl bg-navy-light hover:bg-lime hover:text-navy transition-colors">
              <Facebook class="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      <div class="mt-12 pt-8 border-t border-navy-light flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-soft-gray text-sm">© {{ new Date().getFullYear() }} Badminton Club. All rights reserved.</p>
        <div class="flex gap-6 text-sm">
          <router-link to="/terms" class="text-soft-gray hover:text-white transition-colors">Terms & Conditions</router-link>
          <router-link to="/privacy" class="text-soft-gray hover:text-white transition-colors">Privacy Policy</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>
