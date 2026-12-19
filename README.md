# undanganyuk.com

Platform SaaS undangan digital (pernikahan & acara) untuk pasar Indonesia.
Dibangun dengan Next.js App Router, TypeScript strict, Tailwind CSS v4, dan
shadcn/ui — lihat [AGENTS.md](./AGENTS.md) untuk aturan project lengkap.

## Status

**Phase 0 — Project initialization & architecture** (lihat
[docs/PROJECT_ROADMAP.md](./docs/PROJECT_ROADMAP.md)).

Fase ini hanya fondasi: struktur folder, design tokens, lint/typecheck/build.
Belum ada integrasi Supabase, payment, atau halaman marketing lengkap.

## Stack

- Next.js (App Router) + React + TypeScript strict
- Tailwind CSS v4 (token via `@theme` di `src/app/globals.css`)
- shadcn/ui primitives (manual, di `src/components/ui`) + Lucide React
- Lint: ESLint (flat config) · Typecheck: `tsc --noEmit` · Test: Jest (belum ada suite)

## Menjalankan

```bash
npm install
npm run dev        # development
npm run lint       # ESLint
npm run typecheck  # TypeScript strict
npm run test       # Jest (passWithNoTests pada Phase 0)
npm run build      # production build
```

## Struktur

```text
src/
├── app/                  # App Router routes
│   ├── (marketing)/      # halaman publik (/ , /fitur , /tema ...)
│   ├── (auth)/           # /login , /daftar
│   ├── (dashboard)/      # /dashboard/*
│   ├── editor/[invitationId]/
│   ├── i/[slug]/         # undangan publik
│   └── admin/
├── components/
│   ├── ui/               # shadcn-style primitives
│   ├── marketing/ | dashboard/ | editor/ | invitation/ | admin/
├── features/             # domain modules (fitur per fase)
├── lib/                  # helpers & utils
├── config/               # konfigurasi tooling
└── types/                # tipe domain bersama
docs/                     # arsitektur, design system, security, testing, deployment
```

## Environment

Salin `.env.example` ke `.env.local` dan isi sendiri. Jangan pernah commit
`.env.local` atau secret (sudah masuk `.gitignore`).
