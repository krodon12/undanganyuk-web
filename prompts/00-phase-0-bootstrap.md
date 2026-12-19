# TASK 00 — PHASE 0: INITIALIZE UNDANGANYUK.COM

Baca `AGENTS.md` dan `docs/PROJECT_ROADMAP.md` terlebih dahulu. Kerjakan hanya Phase 0.

## Tujuan
Membangun repository baru untuk undanganyuk.com dari folder project yang sedang dibuka. Jangan menggunakan starter project lama.

## Langkah
1. Periksa `pwd`, isi direktori, Git status, Node.js, package manager, dan versi tool yang tersedia.
2. Jangan menimpa project atau file yang sudah ada. Jika folder tidak kosong, audit dulu dan laporkan risiko sebelum inisialisasi.
3. Pilih package manager yang tersedia dan konsisten; dokumentasikan pilihan.
4. Buat Next.js App Router project dengan TypeScript strict, Tailwind CSS, ESLint, `src/`, dan alias `@/*`.
5. Pilih versi stabil yang kompatibel dan dokumentasikan versi framework/dependency utama.
6. Tambahkan shadcn/ui foundation dan Lucide React bila sesuai dengan versi stack.
7. Buat struktur direktori awal untuk marketing, auth, dashboard, editor, public invitation, admin, components, features, lib, types, dan config. Hindari membuat modul kosong secara berlebihan.
8. Implementasikan design tokens brand dari `AGENTS.md` dan layout shell minimal yang konsisten. Jangan bangun seluruh halaman pada fase ini.
9. Buat/rapikan `README.md`, `.gitignore`, `.env.example`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/SECURITY.md`, `docs/TESTING.md`, dan `docs/DEPLOYMENT.md`.
10. Pastikan `.env.local` dan secret masuk `.gitignore`. Jangan membuat credential palsu.
11. Tambahkan script `typecheck` dan `test` hanya jika dapat diset dengan benar. Jangan membuat script yang sekadar `echo success`.
12. Jalankan lint, typecheck, dan production build. Perbaiki error yang berasal dari pekerjaan ini.

## Batasan
- Jangan integrasikan Supabase Auth atau database dulu.
- Jangan integrasikan Midtrans.
- Jangan membuat guest management, QR check-in, dan payment.
- Jangan deploy ke production.
- Jangan menjalankan command destruktif tanpa konfirmasi.

## Laporan wajib
- status complete/partial/blocked
- hasil pemeriksaan environment
- struktur folder
- dependency dan versi utama
- file yang dibuat/diubah
- command yang benar-benar dijalankan
- hasil lint/typecheck/build
- asumsi dan blocker
- rencana detail Phase 1

Selesaikan Phase 0 saja. Jangan melanjutkan Phase 1 secara otomatis.
