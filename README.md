# BadmintonPro — Badminton Court Reservation

A modern, professional badminton court booking web app built with Vue 3, Tailwind CSS, PostgreSQL, and a premium design system.

## Features

- **Landing Page** — Hero, features, court preview, CTA
- **Courts** — Browse and view court availability
- **Pricing** — Transparent pricing plans
- **Player Dashboard** — Stats, calendar, quick booking, reservations
- **Admin Dashboard** — Revenue chart, booking table, recent activity
- **Reservation Flow** — Court → Date → Time → Payment → Success
- **Auth** — JWT login, register, persisted sessions
- **Database** — PostgreSQL for users, courts, reservations, payments
- **Legal** — Terms & Conditions, Privacy Policy
- **404 Page** — Custom not-found experience

## Tech Stack

**Frontend**
- Vue 3 + Vite
- Tailwind CSS (Premium Club theme)
- Vue Router + Pinia
- Headless UI, FullCalendar, Chart.js, Axios, Lucide Icons

**Backend**
- Node.js + Express
- PostgreSQL (pg)
- JWT (jsonwebtoken), bcryptjs, CORS

## Project Structure

```
├── src/                 # Vue frontend
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── services/        # API clients
│   ├── store/
│   └── router/
├── backend/             # Express API
│   ├── db/              # Schema, migrations, seed
│   ├── middleware/
│   ├── routes/
│   └── server.js
└── public/
```

## Database Setup (PostgreSQL)

### 1. Create database

```bash
# Using psql
createdb badminton_db

# Or in psql:
CREATE DATABASE badminton_db;
```

### 2. Configure backend

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/badminton_db
JWT_SECRET=your-secret-key-change-in-production
PORT=3001
```

### 3. Run migrations & seed

```bash
cd backend
npm install
npm run db:migrate
npm run db:seed
```

This creates:
- Tables: `users`, `courts`, `reservations`, `payments`
- 3 courts (Court A, B, C)
- Admin user: **admin@badmintonpro.com** / **admin123**

## Quick Start

### Terminal 1: Backend API

```bash
cd backend
npm install
npm run dev
```

Runs at `http://localhost:3001`

### Terminal 2: Frontend

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

The frontend proxies `/api` to the backend during development.

### Demo Credentials

- **Admin:** admin@badmintonpro.com / admin123
- **Player:** Register a new account

## Build

```bash
npm run build
npm run preview
```

For production, run the backend separately and set `VITE_API_URL` to your API URL.

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/auth/login | No | Login |
| POST | /api/auth/register | No | Register |
| GET | /api/auth/me | Yes | Get profile |
| GET | /api/courts | No | List courts |
| GET | /api/courts/:id/availability?date= | No | Time slots |
| GET | /api/reservations | Yes | My reservations |
| POST | /api/reservations | Yes | Create reservation |
| DELETE | /api/reservations/:id | Yes | Cancel reservation |
| POST | /api/pay | Yes | Process payment |
| GET | /api/payments | Yes | Payment history |
