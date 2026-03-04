# BadmintonPro — Badminton Court Reservation

A modern, professional badminton court booking web app built with Vue 3, Tailwind CSS, and a premium design system.

## Features

- **Landing Page** — Hero, features, court preview, CTA
- **Courts** — Browse and view court availability
- **Pricing** — Transparent pricing plans
- **Player Dashboard** — Stats, calendar, quick booking, reservations
- **Admin Dashboard** — Revenue chart, booking table, recent activity
- **Reservation Flow** — Court → Date → Time → Confirm → Success
- **Auth** — Login, register (JWT-ready, mock for demo)
- **Legal** — Terms & Conditions, Privacy Policy
- **404 Page** — Custom not-found experience

## Tech Stack

- **Vue 3** + **Vite**
- **Tailwind CSS** (Premium Club theme)
- **Vue Router** + **Pinia**
- **Headless UI**
- **FullCalendar** (day grid)
- **Chart.js** + vue-chartjs
- **Axios**
- **Lucide Icons**

## Design System

**Premium Club Theme**
- Dark Charcoal `#2D2D2D`
- Electric Blue `#2563EB`
- Soft Gray `#9CA3AF`
- Accent Orange `#F97316`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── layouts/       # DefaultLayout, DashboardLayout, AdminLayout
├── pages/         # Route pages
│   ├── player/    # Dashboard, BookCourt, Reservations, History, Profile
│   └── admin/     # AdminDashboard
├── services/      # auth, booking, api
├── store/         # Pinia: auth, booking
├── utils/         # toast, etc.
└── router/        # Vue Router config
```

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

### Demo Credentials

- **Player:** Any email/password (register or login with any credentials)
- **Admin:** `admin@badmintonpro.com` / any password

## Build

```bash
npm run build
npm run preview
```

## Backend Integration

Replace mock services in `src/services/` with real API calls:

- `auth.js` — Login, register, getProfile → your `/api/auth/*` endpoints
- `booking.js` — Courts, availability, reservations → your `/api/bookings/*` endpoints

Use `src/services/api.js` (Axios instance with JWT interceptor) for authenticated requests.
