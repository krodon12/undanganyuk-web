# TASK 02 — PHASE 2: SUPABASE, AUTH & DATABASE

Pastikan Phase 1 selesai dan direview. Baca AGENTS.md dan seluruh dokumen yang relevan.

## Tujuan
Hubungkan aplikasi ke Supabase dengan pola SSR yang didukung Next.js/Supabase saat implementasi.

## Implementasi
- konfigurasi Supabase browser/server menggunakan `@supabase/ssr`
- auth register, login, logout, callback, password recovery
- session refresh dan protected route sesuai pola versi framework terkini
- profile awal
- migration SQL untuk tabel minimum yang diperlukan fase ini
- relasi, foreign keys, indexes, constraints, created_at/updated_at
- RLS untuk data user-owned
- storage bucket dan policy jika upload dibutuhkan pada fase ini
- `.env.example` dan dokumentasi setup

Jangan menaruh service-role key pada client. Jangan percaya role atau user_id dari payload browser. Ambil identitas session dari server-side auth.

## Pengujian wajib
Gunakan dua akun terpisah (A dan B). Buktikan A tidak dapat membaca, mengubah, atau menghapus data milik B. Uji akses tanpa session, logout, expired/invalid session, dan jalur error.

## Batasan
Jangan implementasikan payment atau seluruh tabel bisnis sekaligus. Buat hanya schema yang benar-benar dibutuhkan dan dokumentasikan migration.

## Laporan
Daftar migration, policy RLS, konfigurasi auth, variable env (nama saja), test yang dijalankan, dan hasil. Jangan meminta secret melalui chat.
