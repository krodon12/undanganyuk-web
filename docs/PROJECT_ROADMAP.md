# Roadmap — undanganyuk.com

## Prinsip pengerjaan
Satu fase dikerjakan dan direview sebelum fase berikutnya dimulai. Gunakan branch Git bila alur kerja memungkinkan. Jangan menganggap fase complete hanya karena halaman terlihat.

## Phase 0 — Project initialization & architecture
**Tujuan:** fondasi repo baru yang sehat.

Deliverables:
- Next.js App Router + TypeScript strict + Tailwind + ESLint.
- struktur folder awal yang terdokumentasi.
- design tokens awal.
- `AGENTS.md`, README, `.env.example`, dan dokumen arsitektur/roadmap.
- script lint, typecheck, test (bila sudah disiapkan), dan build.

Acceptance criteria:
- aplikasi berjalan di local development.
- lint, typecheck, dan production build lulus.
- tidak ada secret di repository.
- belum ada asumsi bahwa Supabase/payment telah aktif.

## Phase 1 — Design system & marketing frontend
**Tujuan:** membangun pengalaman publik dan bahasa visual.

Deliverables:
- design system dan reusable UI primitives.
- homepage, fitur, katalog tema, detail tema, pricing, FAQ, login/register UI.
- dashboard shell dan navigation skeleton.
- minimal tiga konsep tema undangan yang benar-benar berbeda.
- responsive states mobile/tablet/desktop.

Acceptance criteria:
- tidak ada horizontal overflow pada viewport 375, 430, 768, 1440 px.
- navigasi dan CTA memiliki tujuan jelas.
- form UI memiliki validasi dan error states.
- mock data ditandai sebagai demo, tidak diklaim tersambung ke backend.
- lint, typecheck, build lulus.

## Phase 2 — Supabase foundation, auth & database
**Tujuan:** autentikasi dan data layer yang aman.

Deliverables:
- Supabase SSR client/server setup.
- auth registration/login/logout/password recovery/callback.
- profiles dan tabel inti minimum.
- migrations, indexes, foreign keys, RLS policies.
- storage buckets dan aturan akses yang sesuai.

Acceptance criteria:
- session berjalan server-side dengan pola SSR yang didukung.
- user A tidak dapat membaca/mengubah data user B.
- RLS diuji memakai minimal dua akun.
- secret hanya berada di server/environment.

## Phase 3 — Invitation management
**Tujuan:** pelanggan dapat membuat dan mengelola undangan.

Deliverables:
- create/read/update/archive/delete invitation sesuai aturan bisnis.
- slug unik dan status draft/published.
- event details, timezone, data pasangan.
- dashboard data nyata dari Supabase.

Acceptance criteria:
- owner-only CRUD terbukti lewat RLS dan server authorization.
- slug unik ditangani dengan benar.
- validasi tanggal dan field wajib berjalan.
- error/loading/empty states tersedia.

## Phase 4 — Template engine & invitation editor
**Tujuan:** satu editor mendukung banyak template.

Deliverables:
- template catalog dari data.
- schema konten undangan yang berversi.
- theme configuration terpisah dari konten.
- editor section, theme settings, media picker/upload.
- preview dan public renderer dasar.
- autosave dengan indikator status dan penanganan konflik/error.

Acceptance criteria:
- mengganti template tidak menghapus konten.
- konten validasi sesuai schema.
- preview sesuai data tersimpan.
- upload hanya menerima file yang diizinkan.

## Phase 5 — Public invitation & guest management
**Tujuan:** undangan publik dan daftar tamu.

Deliverables:
- `/i/[slug]` renderer responsif.
- event details, countdown, maps, story, gallery, music.
- guest groups, guest CRUD, import CSV dengan validasi.
- guest-specific tokens/links.
- RSVP dan wishes.

Acceptance criteria:
- undangan published dapat dibuka tanpa login.
- draft/private invitation tidak bocor.
- public page tidak mengekspos daftar tamu.
- RSVP/wishes masuk ke undangan yang benar dan terlindungi dari abuse.

## Phase 6 — QR check-in & digital gifts
**Tujuan:** mendukung pengalaman acara.

Deliverables:
- QR unik per guest/token.
- scan/check-in UI.
- duplicate check-in handling.
- digital gift information dan instruksi transfer.

Acceptance criteria:
- QR tidak memberi akses ke data sensitif.
- check-in hanya dilakukan pihak berwenang.
- check-in ganda ditangani secara eksplisit.
- informasi hadiah hanya menampilkan data yang pemilik pilih untuk dipublikasikan.

## Phase 7 — Pricing, Midtrans & subscription
**Tujuan:** monetisasi.

Deliverables:
- plan/feature entitlements.
- order dan payment records.
- Midtrans Snap sandbox integration.
- webhook signature verification dan idempotency.
- status pending/settlement/expire/cancel/failure.

Acceptance criteria:
- status pembayaran tidak berasal dari frontend redirect saja.
- webhook diverifikasi server-side.
- webhook duplicate tidak mengaktifkan entitlement dua kali.
- entitlement premium dihitung dan dicek server-side.
- live mode tidak diaktifkan tanpa persetujuan pemilik project.

## Phase 8 — Admin dashboard
**Tujuan:** operasi platform.

Deliverables:
- role/permission management.
- user, template, plan, order, subscription management.
- admin activity logs.
- analytics dasar.

Acceptance criteria:
- akses admin diverifikasi server-side.
- setiap aksi sensitif tercatat.
- user biasa tidak dapat mengakses admin API atau data.

## Phase 9 — QA, security, SEO & deployment
**Tujuan:** kesiapan production.

Deliverables:
- E2E critical paths.
- security review dan RLS audit.
- performance dan accessibility review.
- SEO metadata, sitemap, robots, social previews.
- deployment runbook, backup/recovery plan, monitoring/error logging.
- production readiness checklist.

Acceptance criteria:
- lint/typecheck/test/build lulus.
- critical flows lulus E2E.
- tidak ada secret di repo/client bundle.
- environment staging dan production dipisah.
- production deployment hanya setelah owner memberi persetujuan.
