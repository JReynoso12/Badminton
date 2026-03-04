import api from './api'

export const authService = {
  async login(credentials) {
    // Mock for demo - replace with real API
    // Use admin@badmintonpro.com / any password for admin access
    const isAdmin = credentials.email.toLowerCase() === 'admin@badmintonpro.com'
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            id: 1,
            email: credentials.email,
            name: isAdmin ? 'Admin User' : 'Demo User',
            role: isAdmin ? 'admin' : 'player',
          },
          token: 'jwt-mock-token-' + Date.now(),
        })
      }, 500)
    })
  },

  async register(data) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            id: 1,
            email: data.email,
            name: data.name,
            role: 'player',
          },
          token: 'jwt-mock-token-' + Date.now(),
        })
      }, 500)
    })
  },

  async getProfile() {
    const token = localStorage.getItem('token')
    if (!token) throw new Error('No token')
    // Mock - in production, call api.get('/auth/me')
    return {
      id: 1,
      email: 'demo@badmintonpro.com',
      name: 'Demo User',
      role: 'player',
    }
  },
  // Helper: login as admin for demo
  async loginAsAdmin() {
    return this.login({ email: 'admin@badmintonpro.com', password: 'demo' })
  },
}
