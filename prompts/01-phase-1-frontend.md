# TASK 01 — PHASE 1: DESIGN SYSTEM & FRONTEND

Baca `AGENTS.md`, roadmap, dan dokumen arsitektur/design system. Pastikan Phase 0 lulus sebelum mulai.

## Scope
Bangun UI responsif untuk marketing website, template catalog, auth screens, dashboard shell, dan tiga demo invitation themes.

## Halaman
- `/` homepage
- `/fitur`
- `/tema`
- `/tema/[slug]`
- `/harga`
- `/faq`
- `/login`
- `/daftar`
- `/dashboard` shell
- halaman demo/preview tema

## Visual
Gunakan identitas undanganyuk.com dari `AGENTS.md`. Buat desain original dan premium. Gunakan imagery yang relevan dan legal; hindari placeholder rusak. Tiga tema demo harus berbeda secara layout, typography, komposisi section, dan karakter visual: elegant floral, minimalist modern, luxury classic.

## Interaksi
- navbar desktop/mobile
- filter kategori tema
- kartu tema membuka detail
- tombol preview berfungsi
- CTA punya tujuan yang jelas
- form UI tervalidasi di sisi client untuk demo
- dashboard navigation bekerja
- loading/empty/error states sesuai konteks

Gunakan mock data hanya untuk preview fase UI dan beri batas jelas bahwa belum tersambung ke backend.

## QA
Uji viewport 375, 430, 768, 1440 px. Pastikan tidak ada horizontal overflow, broken links, console error, atau tombol mati. Jalankan lint, typecheck, test yang tersedia, dan build.

## Batasan
Jangan integrasikan Supabase, payment, email, atau WhatsApp sungguhan. Jangan mulai Phase 2 otomatis.

## Laporan
Cantumkan halaman, komponen reusable, file berubah, hasil responsive review, command/test yang dijalankan, screenshot/browser preview bila tool tersedia, known issues, dan status acceptance criteria.
