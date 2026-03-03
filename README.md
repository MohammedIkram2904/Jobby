# Jobby - Service Marketplace

A production-ready full-stack service marketplace application connecting clients with skilled professionals (plumbers, carpenters, electricians, etc.).

## Tech Stack
- **Frontend**
  - React.js (Vite) + JavaScript
  - Tailwind CSS + shadcn/ui
  - React Router
  - TanStack Query
  - Clerk (Authentication)
  - Socket.io-client
- **Backend**
  - Node.js + Express.js
  - Prisma ORM
  - PostgreSQL (Neon DB)
  - Cloudinary (Image Uploads)
  - Clerk SDK (Auth Middleware)
  - Socket.io (Real-time updates)

---

## Getting Started

### Prerequisites
- Node.js v18+
- PostgreSQL database (or Neon DB connection string)
- Clerk account
- Cloudinary account

### 1. Clone & Setup
Install dependencies in both folders:

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### 2. Environment Variables
Create `.env` files from `.env.example`s in both directories.

**frontend/.env**
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_API_URL=http://localhost:5000/api
```

**backend/.env**
```env
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/jobby?schema=public"
CLERK_SECRET_KEY=sk_test_...
CLERK_PUBLISHABLE_KEY=pk_test_...
CLOUDINARY_CLOUD_NAME=name
CLOUDINARY_API_KEY=key
CLOUDINARY_API_SECRET=secret
```

### 3. Database Setup (Prisma)
Navigate to the `backend` folder and run:
```bash
npx prisma db push
npx prisma generate
```

### 4. Running the App

**Start Backend Development Server (Port 5000)**
```bash
cd backend
npm run dev
```

**Start Frontend Development Server (Port 5173)**
```bash
cd frontend
npm run dev
```

---

## Core Features
1. **Client Flow**: Users can browse professionals, filter by skill, view ratings, and book a professional.
2. **Professional Flow**: Professionals can set up basic profiles with skills, see incoming requests, and accept/reject bookings securely.
3. **Authentication**: Fully secured by Clerk.
4. **Data Sync**: Clerk accounts sync with local PostgreSQL Database on sign-up via backend routes (`/api/auth/sync`).
