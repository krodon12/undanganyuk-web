# Arsitektur — undanganyuk.com

> Status: Phase 0. Dokumen ini berkembang mengikuti implementasi per fase.

## Ringkasan

SaaS undangan digital. Pengguna (pasangan/penyelenggara acara) membuat
undangan, mengisi konten lewat editor, membagikan halaman publik
`/i/[slug]`, dan menerima RSVP/ucapan/kado. Admin mengelola platform lewat
`/admin`.

## Stack

| Layer | Teknologi |
| --- | --- |
| Framework | Next.js App Router (React Server Components default) |
| Bahasa | TypeScript strict (`tsconfig.strict`, no unchecked access) |
| Styling | Tailwind CSS v4, token di `src/app/globals.css` (`@theme`) |
| UI | shadcn/ui primitives + Lucide React |
| Database/Auth/Storage | Supabase (PostgreSQL, Auth via `@supabase/ssr`, Storage) — *Phase 2+* |
| Form | React Hook Form + Zod — *fase sesuai kebutuhan* |
| State editor | Zustand — *hanya bila dibutuhkan (Phase 4)* |
| Payment | Midtrans Snap — *Phase 7* |
| Deployment | Vercel |
| E2E | Playwright — *Phase 9* |

## Prinsip

1. **Pemisahan layer** — presentation (`src/app`, `src/components`),
   business logic (`src/features`), data access (`src/lib` server modules),
   types (`src/types`). Komponen UI tidak mengakses database langsung.
2. **Server Components default** — Client Components hanya untuk interaksi
   (form, editor, interaksi media).
3. **Authorization di server** — RLS Supabase + pengecekan server-side;
   frontend tidak pernah jadi pengaman.
4. **Template terpisah dari konten** — konten undangan tersimpan sebagai
   dokumen berversi; tema hanya konfigurasi visual. Ganti tema tidak pernah
   menyentuh konten pelanggan.
5. **Timezone** — tanggal acara disimpan sebagai timestamp UTC/offset-aware,
   ditampilkan sesuai timezone acara (default `Asia/Jakarta`).

## Route groups (Phase 0)

```text
src/app/
├── (marketing)/    # publik, SEO: /, /fitur, /tema, /harga, /faq, ...
├── (auth)/         # /login, /daftar, /lupa-password, /reset-password, /auth/callback
├── (dashboard)/    # login-required: /dashboard/*
├── editor/[invitationId]/   # editor undangan
├── i/[slug]/       # renderer undangan publik
└── admin/          # role-restricted
```

## Data (rencana per fase)

Entitas inti diantisipasi di AGENTS.md §9 (`profiles`, `invitations`,
`invitation_events`, `guests`, `rsvps`, `wishes`, `orders`, dst.) namun
migration dibuat **per fase**, tidak sekaligus. Skema terdokumentasi di
`docs/DATABASE_SCHEMA.md` mulai Phase 2.

## Sekret

`.env.local` tidak pernah masuk git. Variabel server-only (`SUPABASE_SERVICE_ROLE_KEY`,
`MIDTRANS_SERVER_KEY`) tidak pernah diawali `NEXT_PUBLIC_`. Lihat
`.env.example` dan `docs/SECURITY.md`.
