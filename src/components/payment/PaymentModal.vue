<script setup>
import { computed, ref, watch } from 'vue'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'
import { Lock, CreditCard } from 'lucide-vue-next'

const props = defineProps({
  open: { type: Boolean, default: false },
  amount: { type: Number, default: 0 },
  title: { type: String, default: 'Complete Payment' },
  description: { type: String, default: '' },
  loading: { type: Boolean, default: false },
  errorMessage: { type: String, default: '' },
})

const emit = defineEmits(['close', 'pay'])

const cardName = ref('')
const cardNumber = ref('')
const expiry = ref('')
const cvc = ref('')

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      cardName.value = ''
      cardNumber.value = ''
      expiry.value = ''
      cvc.value = ''
    }
  }
)

const canSubmit = computed(() => {
  const digits = cardNumber.value.replace(/\s+/g, '')
  return cardName.value.trim() && digits.length >= 16 && expiry.value.trim() && cvc.value.trim().length >= 3
})

function formatCardNumber(event) {
  const digits = event.target.value.replace(/\D/g, '').slice(0, 16)
  cardNumber.value = digits.replace(/(.{4})/g, '$1 ').trim()
}

function formatExpiry(event) {
  const digits = event.target.value.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) {
    expiry.value = `${digits.slice(0, 2)}/${digits.slice(2)}`
  } else {
    expiry.value = digits
  }
}

function onPay() {
  if (!canSubmit.value || props.loading) return
  emit('pay', {
    cardName: cardName.value,
    cardNumber: cardNumber.value,
    expiry: expiry.value,
    cvc: cvc.value,
  })
}
</script>

<template>
  <Dialog :open="open" @close="emit('close')" class="relative z-50">
    <div class="fixed inset-0 bg-charcoal/50 backdrop-blur-sm" aria-hidden="true" />
    <div class="fixed inset-0 flex items-center justify-center p-4">
      <DialogPanel class="bg-white rounded-2xl shadow-soft max-w-md w-full p-6">
        <DialogTitle class="text-lg font-semibold text-charcoal mb-1">{{ title }}</DialogTitle>
        <p v-if="description" class="text-sm text-soft-gray mb-5">{{ description }}</p>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-charcoal mb-2">Name on card</label>
            <input
              v-model="cardName"
              type="text"
              class="w-full px-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent outline-none"
              placeholder="Jim Halpert"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-charcoal mb-2">Card number</label>
            <div class="relative">
              <CreditCard class="w-4 h-4 text-soft-gray absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                :value="cardNumber"
                @input="formatCardNumber"
                inputmode="numeric"
                class="w-full pl-10 pr-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent outline-none"
                placeholder="4242 4242 4242 4242"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-charcoal mb-2">Expiry</label>
              <input
                :value="expiry"
                @input="formatExpiry"
                inputmode="numeric"
                class="w-full px-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent outline-none"
                placeholder="MM/YY"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-charcoal mb-2">CVC</label>
              <input
                v-model="cvc"
                type="password"
                maxlength="4"
                inputmode="numeric"
                class="w-full px-4 py-3 rounded-xl border border-soft-gray-light focus:ring-2 focus:ring-electric focus:border-transparent outline-none"
                placeholder="123"
              />
            </div>
          </div>

          <div class="rounded-xl bg-soft-gray-light/60 p-4 flex items-center justify-between">
            <span class="text-sm text-soft-gray">Amount</span>
            <span class="font-semibold text-charcoal">${{ amount.toFixed(2) }}</span>
          </div>

          <p v-if="errorMessage" class="text-sm text-red-600">{{ errorMessage }}</p>

          <div class="flex items-center gap-2 text-xs text-soft-gray">
            <Lock class="w-3.5 h-3.5" />
            Secure demo checkout. No real charge is made.
          </div>
        </div>

        <div class="flex gap-3 mt-6">
          <button @click="emit('close')" class="btn-secondary flex-1" :disabled="loading">Cancel</button>
          <button @click="onPay" class="btn-primary flex-1" :disabled="!canSubmit || loading">
            {{ loading ? 'Processing...' : `Pay $${amount.toFixed(2)}` }}
          </button>
        </div>
      </DialogPanel>
    </div>
  </Dialog>
</template>
