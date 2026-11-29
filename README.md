# JahanSaaS Solutions Platform (v2.0)

Security-hardened, multi-industry B2B & B2C SaaS platform serving **Pharmacies**, **Schools**, **Clinics**, **Retail Stores**, and **Enterprises**.

## Architecture

- **Frontend (`/frontend`)**: Vite + React 18 + TypeScript + Tailwind CSS + Three.js (`React.lazy` WebGL hero with reduced-motion fallback) + Framer Motion + PWA manifest.
- **Backend (`/backend`)**: Node.js + Express + TypeScript + Prisma ORM (SQLite for local dev, PostgreSQL for Render production) + Zod + `bcryptjs` + `jsonwebtoken` + Helmet CSP + CSRF protection + tiered rate limiting.
- **Deployment**:
  - **Vercel** (`vercel.json`) for the frontend SPA.
  - **Render** (`render.yaml`) for the backend API & managed PostgreSQL database (`/api/health`).

## Local Development

1. **Configure Environment Files** (never commit `.env` files):
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
2. **Install Dependencies**:
   ```bash
   npm --prefix backend install
   npm --prefix frontend install
   ```
3. **Initialize & Seed Local SQLite Database**:
   ```bash
   npm run db:setup
   npm run db:seed
   ```
4. **Run Backend & Frontend**:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```
   - Frontend: `http://localhost:5173`
   - Backend Health: `http://localhost:5000/api/health`

### Seeded Local Dev Accounts (`npm run db:seed`)
- **Super Admin**: `superadmin@jahansaas.com` / `DemoPassword123!`
- **Admin**: `admin@jahansaas.com` / `DemoPassword123!`
- **Pharmacy User**: `user@jahansaas.com` / `DemoPassword123!`
- **School User**: `school@jahansaas.com` / `DemoPassword123!`

## Verification Commands

```bash
npm run typecheck
npm run build
npm run test:backend
```

## Deploying to Vercel & Render

1. **Render (Backend + PostgreSQL)**:
   - Connect your GitHub repo in Render as a **Blueprint** (uses `render.yaml`) or create a Web Service with Root Directory `backend`, Build Command `npm install && npm run build:render`, Start Command `npm start`, Health Check Path `/api/health`.
   - Set `CORS_ORIGINS` to your Vercel URL (e.g. `https://your-app.vercel.app`) and `COOKIE_SAME_SITE=none`.
2. **Vercel (Frontend)**:
   - Import the same GitHub repository in Vercel (Root Directory `.` — `vercel.json` is preconfigured).
   - Set Environment Variable `VITE_API_URL` to your Render API URL (e.g. `https://jahansaas-api.onrender.com`).
   - Redeploy so SPA routes and cross-origin `HttpOnly` cookies connect cleanly.
