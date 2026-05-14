# Honeypot Memory Allocator

A premium academic simulation platform for secure operating system memory allocation using honeypot pages, threat detection, and fragmentation analytics.

## Features

- Real-time simulation of memory allocation algorithms
- Honeypot page insertion and attacker interaction
- Advanced memory visualization with animated allocation blocks
- Comparative algorithm performance charts
- Threat detection logs, live attack feed, and security scoring
- Fragmentation and efficiency analytics
- Clean modern UI with responsive layout and motion transitions

## Tech Stack

- Frontend: React, TypeScript, Vite, TailwindCSS, Framer Motion, Zustand, Recharts
- Backend: Node.js, Express.js, TypeScript

## Setup

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

Open the browser at `http://localhost:4173` for the frontend and `http://localhost:5345/api/health` for backend health.

## Project Structure

- `frontend/src/components` — reusable layout and UI components
- `frontend/src/pages` — landing page, dashboard, visualization, threat detection, comparison, analytics, about
- `frontend/src/utils` — allocator engine and simulation utilities
- `frontend/src/hooks` — Zustand state management
- `backend/src` — simple Express API for service metadata and feedback

## Notes

This implementation models an academic honeypot memory allocator with dynamic segment insertion, attack simulation, compaction, and robust metrics calculation.
