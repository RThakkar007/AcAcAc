# Arctic AC

Premium HVAC booking and service management platform, structured for one-click GitHub push and zero-config Vercel deployment.

## Structure
- `/` — Customer Website (Next.js 15 + React 19 + Tailwind CSS)
- `/admin` — Admin Operations Console
- `/api/health`, `/api/services`, `/api/bookings` — Ready-to-run Next.js API routes
- `backend/` — Optional NestJS + Prisma + PostgreSQL + Redis API (for Render, Railway, or Docker)
- `apps/customer_app/` & `apps/technician_app/` — Flutter mobile app sources
- `docs/` — Architecture, API, ER diagram, and deployment guides

## Local Development
```bash
npm install
npm run dev
```
Open:
- Website: http://localhost:3000
- Admin Console: http://localhost:3000/admin
- API Health: http://localhost:3000/api/health

## Deploy to Vercel (Zero Config)
1. Push this repository to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repo.
3. Click **Deploy** — no Root Directory or build command changes needed.

## Optional Backend (Docker)
```bash
docker compose up --build
```
See `.env.example` and `docs/DEPLOYMENT_GUIDE.md` for optional database and payment gateway environment variables.
