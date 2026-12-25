# Deployment Guide

## Prerequisites
- Node.js 20+
- Docker Desktop
- PostgreSQL 16+
- Redis 7+

## Local development
1. Copy .env.example to .env and update credentials.
2. Run docker-compose up -d postgres redis.
3. Install dependencies: npm install.
4. Run migrations: npm --workspace backend run prisma:migrate
5. Seed data: npm --workspace backend run prisma:seed
6. Start apps:
   - npm run dev:website
   - npm run dev:admin
   - npm run dev:backend

## Production
- Deploy website and admin to Vercel.
- Deploy backend to Render or Railway.
- Configure environment variables for PostgreSQL, Redis, Cloudinary, Stripe, Razorpay, and Firebase.

## Docker
- docker compose up --build
