# NebulaOne

> **One space. Your entire life.**

An AI-powered **Personal Life OS** designed to centralize academics, internships, technical projects, learning resources, habits, daily planning, productivity analytics, and long-term ambitions into a single calm, responsive workspace.

## Current Phase

This repository contains the **frontend foundation, design system, navigation shell, domain models, repository interfaces, and local mock/localStorage persistence**.

No external databases, authentication providers, Redis instances, or AI APIs are required to run the app right now.

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript (`strict: true`)
- **Styling & UI:** Tailwind CSS v4, shadcn/ui conventions (Radix UI), Lucide React, Motion
- **State & Data:** Zustand, TanStack Query, React Hook Form, Zod
- **Visualization & Scheduling:** Recharts, FullCalendar, `date-fns`
- **UX & Tooling:** `next-themes`, Sonner, ESLint, Prettier, `pnpm`

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root route automatically redirects to `/dashboard`.

## Scripts

```bash
pnpm dev           # Start Next.js development server
pnpm build         # Create production build
pnpm start         # Run production server
pnpm lint          # Run ESLint
pnpm typecheck     # Run TypeScript type validation
pnpm format        # Format code with Prettier
```

## Architecture

```text
src/
├── app/
│   ├── (workspace)/      # 14 Life OS module routes sharing WorkspaceShell
│   ├── layout.tsx        # Root metadata, fonts, and AppProviders
│   ├── manifest.ts       # PWA web app manifest
│   ├── loading.tsx       # Global loading skeleton
│   ├── error.tsx         # Global error boundary
│   └── not-found.tsx     # 404 page
├── components/
│   ├── ui/               # Reusable shadcn/ui primitives
│   ├── layout/           # Sidebar, Topbar, WorkspaceShell
│   ├── shared/           # PageHeader, StatCard, EmptyState, QuickSearch, ThemeToggle
│   ├── charts/           # Recharts components
│   └── forms/            # Shared form building blocks (future)
├── features/             # Feature-sliced module views
├── hooks/                # TanStack Query hooks & hydration guard
├── repositories/         # Provider-agnostic interfaces + localStorage mock implementations
├── services/             # Service layer facade (future FastAPI/Redis/Gemini hooks)
├── stores/               # Zustand UI state store
├── providers/            # Theme, QueryClient, Motion, Tooltip, Toaster providers
├── types/                # Strongly typed domain models
├── constants/            # Priority, category, and stage metadata
├── config/               # Site & navigation configuration
├── utils/                # Date and formatting helpers
├── lib/                  # className helper & hydration-safe localStorage wrapper
└── mocks/                # Realistic mock data for Hanish (AIML student)
```

## Future Backend Integration

The UI reads and writes exclusively through `src/hooks/use-nebula-data.ts` → `src/services/` → `src/repositories/`.

When ready to integrate real services, add a Supabase implementation of `NebulaRepositories` and switch `NEXT_PUBLIC_DATA_PROVIDER=supabase` in `.env.local` (see `.env.example`).

Planned integrations:
- Supabase PostgreSQL, Auth, Realtime, Storage & Cron
- Upstash Redis caching & rate limiting
- Gemini API & Python FastAPI AI planning microservice
- Web Push Notifications & full offline PWA caching
- Docker & Vercel deployment
