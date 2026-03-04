<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useBookingStore } from '../../store/booking'
import { usePaymentStore } from '../../store/payment'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'
import { Check } from 'lucide-vue-next'
import PaymentModal from '../../components/payment/PaymentModal.vue'

const router = useRouter()
const route = useRoute()
const bookingStore = useBookingStore()
const paymentStore = usePaymentStore()

const selectedCourt = ref(null)
const selectedDate = ref(null)
const selectedTime = ref(null)

const showConfirmModal = ref(false)
const showPaymentModal = ref(false)
const showSuccessModal = ref(false)

const bookingInProgress = ref(false)
const paymentError = ref('')

const courtId = computed(() => {
  const id = route.query.courtId || selectedCourt.value?.id
  return id ? parseInt(id, 10) : null
})

const bookingTotal = computed(() => Number(selectedCourt.value?.pricePerHour || 0))

onMounted(async () => {
  await bookingStore.fetchCourts()

  if (courtId.value) {
    selectedCourt.value = bookingStore.courts.find((c) => c.id === courtId.value) || bookingStore.courts[0]
  } else {
    selectedCourt.value = bookingStore.courts[0]
  }

  if (!selectedCourt.value) return

  const today = new Date().toISOString().split('T')[0]
  selectedDate.value = today
  await bookingStore.fetchAvailability(selectedCourt.value.id, today)
})

const availabilityKey = computed(() =>
  selectedCourt.value && selectedDate.value ? `${selectedCourt.value.id}-${selectedDate.value}` : null
)

const timeSlots = computed(() => {
  if (!availabilityKey.value) return []
  return bookingStore.availability[availabilityKey.value] || []
})

watch([selectedCourt, selectedDate], async ([court, date]) => {
  if (!court || !date) return
  await bookingStore.fetchAvailability(court.id, date)
  selectedTime.value = null
})

const dateOptions = computed(() => {
  const options = []
  for (let i = 0; i < 14; i += 1) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    options.push({
      value: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
    })
  }
  return options
})

function openPaymentStep() {
  showConfirmModal.value = false
  paymentError.value = ''
  showPaymentModal.value = true
}

async function processPaymentAndBook(cardPayload) {
  if (!selectedCourt.value || !selectedDate.value || !selectedTime.value) return

  bookingInProgress.value = true
  paymentError.value = ''

  try {
    const payment = await paymentStore.processPayment({
      amount: bookingTotal.value,
      description: `Badminton reservation for ${selectedCourt.value.name}`,
      metadata: {
        courtId: selectedCourt.value.id,
        courtName: selectedCourt.value.name,
        date: selectedDate.value,
        time: selectedTime.value,
      },
      ...cardPayload,
    })

    await bookingStore.createReservation({
      courtId: selectedCourt.value.id,
      courtName: selectedCourt.value.name,
      date: selectedDate.value,
      time: selectedTime.value,
      price: bookingTotal.value,
      paymentId: payment.id,
      paidAt: payment.paidAt,
    })

    showPaymentModal.value = false
    showSuccessModal.value = true
    selectedTime.value = null
  } catch (err) {
    paymentError.value = err.message || 'Payment failed. Please try again.'
  } finally {
    bookingInProgress.value = false
  }
}

function closeSuccess() {
  showSuccessModal.value = false
  router.push('/dashboard/reservations')
}
</script>

<template>
  <div class="space-y-6 max-w-4xl">
    <h1 class="text-2xl font-bold text-charcoal">Book a Badminton Court</h1>

    <div class="card p-6 rounded-2xl">
      <h2 class="font-semibold text-charcoal mb-4">1. Select Court</h2>
      <div class="grid sm:grid-cols-3 gap-4">
        <button
          v-for="court in bookingStore.courts"
          :key="court.id"
          @click="selectedCourt = court"
          class="p-4 rounded-xl border-2 text-left transition-all duration-300"
          :class="selectedCourt?.id === court.id ? 'border-electric bg-electric/5' : 'border-soft-gray-light hover:border-electric/50'"
        >
          <p class="font-medium text-charcoal">{{ court.name }}</p>
          <p class="text-electric font-semibold mt-1">${{ court.pricePerHour }}/hr</p>
        </button>
      </div>
    </div>

    <div v-if="selectedCourt" class="card p-6 rounded-2xl">
      <h2 class="font-semibold text-charcoal mb-4">2. Select Date</h2>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="opt in dateOptions"
          :key="opt.value"
          @click="selectedDate = opt.value"
          class="px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all duration-300"
          :class="selectedDate === opt.value ? 'border-electric bg-electric text-white' : 'border-soft-gray-light hover:border-electric/50'"
        >
          {{ opt.label }}
        </button>
      </div>
    </div>

    <div v-if="selectedCourt && selectedDate" class="card p-6 rounded-2xl">
      <h2 class="font-semibold text-charcoal mb-4">3. Select Time</h2>
      <div v-if="bookingStore.loading" class="grid grid-cols-4 sm:grid-cols-6 gap-2">
        <div v-for="i in 12" :key="i" class="h-12 bg-soft-gray-light rounded-xl animate-pulse" />
      </div>
      <div v-else class="grid grid-cols-4 sm:grid-cols-6 gap-2">
        <button
          v-for="slot in timeSlots"
          :key="slot.time"
          @click="slot.available && (selectedTime = slot.time)"
          :disabled="!slot.available"
          class="py-2 px-3 rounded-xl text-sm font-medium transition-all duration-300"
          :class="
            !slot.available
              ? 'bg-soft-gray-light text-soft-gray cursor-not-allowed'
              : selectedTime === slot.time
              ? 'bg-electric text-white'
              : 'bg-soft-gray-light hover:bg-electric/10 hover:border-electric/50 border border-transparent'
          "
        >
          {{ slot.time }}
        </button>
      </div>
    </div>

    <div v-if="selectedCourt && selectedDate && selectedTime" class="flex justify-end">
      <button @click="showConfirmModal = true" class="btn-primary">Continue to Payment</button>
    </div>

    <div v-if="!bookingStore.loading && bookingStore.courts.length === 0" class="card p-12 text-center">
      <p class="text-soft-gray">No badminton courts available. Please try again later.</p>
    </div>

    <Dialog :open="showConfirmModal" @close="showConfirmModal = false" class="relative z-50">
      <div class="fixed inset-0 bg-charcoal/50 backdrop-blur-sm" aria-hidden="true" />
      <div class="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel class="bg-white rounded-2xl shadow-soft max-w-md w-full p-6">
          <DialogTitle class="text-lg font-semibold text-charcoal mb-4">Confirm Booking</DialogTitle>
          <div class="space-y-3 text-charcoal">
            <p><span class="text-soft-gray">Court:</span> {{ selectedCourt?.name }}</p>
            <p><span class="text-soft-gray">Date:</span> {{ selectedDate }}</p>
            <p><span class="text-soft-gray">Time:</span> {{ selectedTime }}</p>
            <p>
              <span class="text-soft-gray">Total:</span>
              <span class="font-semibold text-electric">${{ bookingTotal }}</span>
            </p>
          </div>
          <div class="flex gap-3 mt-6">
            <button @click="showConfirmModal = false" class="btn-secondary flex-1">Cancel</button>
            <button @click="openPaymentStep" class="btn-primary flex-1">Proceed</button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>

    <PaymentModal
      :open="showPaymentModal"
      :amount="bookingTotal"
      title="Payment"
      :description="`Pay to reserve ${selectedCourt?.name || 'badminton court'} at ${selectedTime || '--:--'}`"
      :loading="bookingInProgress"
      :error-message="paymentError"
      @close="showPaymentModal = false"
      @pay="processPaymentAndBook"
    />

    <Dialog :open="showSuccessModal" @close="closeSuccess" class="relative z-50">
      <div class="fixed inset-0 bg-charcoal/50 backdrop-blur-sm" aria-hidden="true" />
      <div class="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel class="bg-white rounded-2xl shadow-soft max-w-md w-full p-8 text-center">
          <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <Check class="w-8 h-8 text-green-600" />
          </div>
          <DialogTitle class="text-xl font-semibold text-charcoal mb-2">Payment Successful!</DialogTitle>
          <p class="text-soft-gray mb-6">Your payment and booking are confirmed.</p>
          <button @click="closeSuccess" class="btn-primary w-full">View My Reservations</button>
        </DialogPanel>
      </div>
    </Dialog>
  </div>
</template>
