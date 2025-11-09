# JWT Protected Routes (React + Express)

A minimal demo implementing protected routes with JWT verification.

## Prerequisites
- Node.js 18+ and npm

## Quick Start
### 1) API Server
```bash
cd server
npm install
npm run dev      # or: npm start
# default: http://localhost:5000
```

### 2) Client (React + Vite)
```bash
cd client
npm install
npm run dev
# open http://localhost:5173
```

### Login Credentials (demo)
- Email: demo@site.com
- Password: secret123

## How it works
- Client stores JWT in localStorage (for demo). Axios sends `Authorization: Bearer <token>`.
- `RequireAuth` guard calls `/api/auth/me` to validate and either renders children or redirects to `/login`.
- Protected data example: `/api/notes`.

## Environment
- Server `.env` supports: `JWT_SECRET`, `CLIENT_ORIGIN`, `PORT`.
- Client supports `VITE_API_URL` (default `http://localhost:5000/api`).

> ⚠️ Security note: For production prefer **httpOnly secure cookies** instead of localStorage for tokens, add CSRF protection, and use proper password storage (bcrypt). This repo keeps things simple for learning.
