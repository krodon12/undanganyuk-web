# Deployment — undanganyuk.com

> Status: Phase 0 — belum ada deployment. Target platform: Vercel.
> Production deployment **butuh persetujuan eksplisit pemilik project** (AGENTS.md §3.11).

## Target

- Hosting: Vercel (Next.js App Router).
- Database/Auth/Storage: Supabase (disiapkan Phase 2).
- Payment: Midtrans Snap (Phase 7, mode sandbox dulu).

## Prasyarat saat deployment pertama

1. Repo ter-push ke Git remote (GitHub).
2. Import project ke Vercel, set framework Next.js.
3. Isi environment variables di Vercel (bukan di source):
   - Public: `NEXT_PUBLIC_APP_URL`, nanti `NEXT_PUBLIC_SUPABASE_URL`,
     `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - Server-only: nanti `SUPABASE_SERVICE_ROLE_KEY`, `MIDTRANS_SERVER_KEY`.
4. Domain `undanganyuk.com` (dan `www`) diarahkan ke Vercel.
5. Environment production dan preview/development dipisah.

## Checklist pra-production (Phase 9)

- [ ] lint, typecheck, unit test, production build lulus
- [ ] E2E critical paths lulus
- [ ] audit bundle: tidak ada secret server-only di client
- [ ] RLS audit selesai (lihat docs/SECURITY.md)
- [ ] monitoring/error logging terpasang
- [ ] backup/recovery plan terdokumentasi
- [ ] owner memberi persetujuan eksplisit

## Rollback

Vercel deployment bersifat immutable — rollback = promosikan deployment
sebelumnya lewat dashboard/CLI. Database migration dibuat mundur-aman
(tidak destruktif tanpa persetujuan).
