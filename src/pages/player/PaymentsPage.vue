<script setup>
import { onMounted } from 'vue'
import { Wallet, Receipt } from 'lucide-vue-next'
import { usePaymentStore } from '../../store/payment'

const paymentStore = usePaymentStore()

onMounted(() => {
  paymentStore.fetchPayments()
})
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-charcoal">Payments</h1>

    <div class="grid sm:grid-cols-2 gap-6">
      <div class="card p-6">
        <p class="text-soft-gray text-sm">Total Paid</p>
        <p class="text-2xl font-bold text-charcoal mt-1">${{ paymentStore.totalPaid.toFixed(2) }}</p>
      </div>
      <div class="card p-6">
        <p class="text-soft-gray text-sm">Transactions</p>
        <p class="text-2xl font-bold text-charcoal mt-1">{{ paymentStore.transactions.length }}</p>
      </div>
    </div>

    <div v-if="paymentStore.loading" class="space-y-3">
      <div v-for="i in 3" :key="i" class="card p-5 animate-pulse">
        <div class="h-4 w-1/3 rounded bg-soft-gray-light mb-3" />
        <div class="h-4 w-1/2 rounded bg-soft-gray-light" />
      </div>
    </div>

    <div v-else-if="paymentStore.transactions.length === 0" class="card p-12 text-center">
      <Wallet class="w-14 h-14 mx-auto text-soft-gray opacity-60 mb-4" />
      <p class="text-charcoal font-medium">No payments yet</p>
      <p class="text-soft-gray text-sm mt-1">Once you book and pay for a badminton court, transactions will show here.</p>
    </div>

    <div v-else class="space-y-3">
      <div
        v-for="tx in paymentStore.transactions"
        :key="tx.id"
        class="card p-5 flex items-center justify-between"
      >
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-electric/10 flex items-center justify-center">
            <Receipt class="w-5 h-5 text-electric" />
          </div>
          <div>
            <p class="font-medium text-charcoal">{{ tx.description || 'Badminton Court Reservation Payment' }}</p>
            <p class="text-sm text-soft-gray">**** {{ tx.last4 }} · {{ new Date(tx.paidAt).toLocaleString() }}</p>
          </div>
        </div>
        <div class="text-right">
          <p class="font-semibold text-charcoal">${{ Number(tx.amount).toFixed(2) }}</p>
          <p class="text-xs" :class="tx.status === 'succeeded' ? 'text-green-600' : 'text-amber-600'">
            {{ tx.status }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
