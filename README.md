# Store Ratings Platform

Full-stack implementation for the coding challenge.

## Quick Start

### 1) Prereqs
- Node 20+
- Docker + Docker Compose (to run PostgreSQL)
- VS Code recommended

### 2) Start database
```bash
docker compose up -d
```

### 3) Backend (first run)
```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```
The server runs on **http://localhost:4000**

Default seeded users:
- **Admin**: admin@example.com / `Admin@123!`
- **Owner**: owner@example.com / `Owner@123!`
- **User**: user@example.com / `User@123!`

### 4) Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on **http://localhost:5173**

### Test flow
- Sign in as **user** → view stores, submit/modify ratings.
- Sign in as **admin** → dashboard metrics, manage users/stores, filtering & sorting.
- Sign in as **owner** → see raters list & average rating for own store.

> If Prisma shows connectivity errors, ensure Docker container `sr-postgres` is up:
> `docker ps` then `docker logs sr-postgres`.

## Tech
- Backend: Express.js + Prisma + PostgreSQL (Docker)
- Auth: JWT, bcrypt
- Validation: Zod
- Frontend: React (Vite), React Router

