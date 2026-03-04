import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { paymentService } from '../services/payment'

export const usePaymentStore = defineStore('payment', () => {
  const transactions = ref([])
  const loading = ref(false)
  const error = ref('')

  const totalPaid = computed(() =>
    transactions.value
      .filter((t) => t.status === 'succeeded')
      .reduce((sum, t) => sum + Number(t.amount || 0), 0)
  )

  async function fetchPayments() {
    loading.value = true
    error.value = ''
    try {
      const initial = await paymentService.getPayments()
      if (Array.isArray(initial) && initial.length) {
        transactions.value = initial
      }
      return transactions.value
    } catch (err) {
      error.value = err.message || 'Failed to load payments.'
      return []
    } finally {
      loading.value = false
    }
  }

  async function processPayment(payload) {
    loading.value = true
    error.value = ''
    try {
      const payment = await paymentService.pay(payload)
      transactions.value.unshift(payment)
      return payment
    } catch (err) {
      error.value = err.message || 'Payment failed.'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    transactions,
    loading,
    error,
    totalPaid,
    fetchPayments,
    processPayment,
  }
})
