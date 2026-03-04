import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '../services/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  async function login(credentials) {
    const { user: u, token: t } = await authService.login(credentials)
    user.value = u
    token.value = t
    localStorage.setItem('token', t)
    return u
  }

  async function register(data) {
    const { user: u, token: t } = await authService.register(data)
    user.value = u
    token.value = t
    localStorage.setItem('token', t)
    return u
  }

  async function fetchUser() {
    if (!token.value) return null
    try {
      user.value = await authService.getProfile()
      return user.value
    } catch {
      logout()
      return null
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    login,
    register,
    fetchUser,
    logout,
  }
})
