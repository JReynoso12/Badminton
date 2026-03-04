import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../store/auth'

const routes = [
  {
    path: '/',
    component: () => import('../layouts/DefaultLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('../pages/HomePage.vue'), meta: { requiresAuth: false } },
      { path: 'courts', name: 'Courts', component: () => import('../pages/CourtsPage.vue'), meta: { requiresAuth: false } },
      { path: 'pricing', name: 'Pricing', component: () => import('../pages/PricingPage.vue'), meta: { requiresAuth: false } },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../pages/LoginPage.vue'),
    meta: { requiresAuth: false, guestOnly: true, layout: 'none' },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../pages/RegisterPage.vue'),
    meta: { requiresAuth: false, guestOnly: true, layout: 'none' },
  },
  {
    path: '/dashboard',
    component: () => import('../layouts/DashboardLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('../pages/player/DashboardPage.vue'),
      },
      {
        path: 'book',
        name: 'BookCourt',
        component: () => import('../pages/player/BookCourtPage.vue'),
      },
      {
        path: 'reservations',
        name: 'MyReservations',
        component: () => import('../pages/player/ReservationsPage.vue'),
      },
      {
        path: 'history',
        name: 'History',
        component: () => import('../pages/player/HistoryPage.vue'),
      },
      {
        path: 'payments',
        name: 'Payments',
        component: () => import('../pages/player/PaymentsPage.vue'),
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('../pages/player/ProfilePage.vue'),
      },
    ],
  },
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: '',
        name: 'AdminDashboard',
        component: () => import('../pages/admin/AdminDashboardPage.vue'),
      },
    ],
  },
  {
    path: '/terms',
    name: 'Terms',
    component: () => import('../pages/TermsPage.vue'),
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('../pages/PrivacyPage.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../pages/NotFoundPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  const isAdmin = authStore.user?.role === 'admin'

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.meta.requiresAdmin && !isAdmin) {
    next({ name: 'Dashboard' })
  } else if (to.meta.guestOnly && isAuthenticated) {
    next({ name: 'Dashboard' })
  } else {
    next()
  }
})

export default router
