# TASK 03 — PHASE 3: INVITATION MANAGEMENT

Pastikan Phase 2 sudah lulus termasuk tes isolasi dua user.

## Implementasi
- create/read/update/archive/delete undangan
- owner-scoped data access server-side
- slug unik dan aman
- status draft/published/archived
- nama pasangan, deskripsi, tanggal, timezone acara, dan informasi dasar
- dashboard memakai data Supabase nyata
- validasi Zod di server
- pagination/filter bila diperlukan
- loading, empty, error, success states

## Aturan
- Jangan mengandalkan `user_id` dari client.
- Jangan mengizinkan user mengubah data milik user lain.
- Jangan publikasikan undangan draft secara tidak sengaja.
- Handle race condition slug unik dan error database.

## QA
Uji CRUD dengan dua akun, validasi form, slug collision, unauthorized access, dan build.

Jangan mulai template editor pada fase ini. Laporkan hasil dan sisa pekerjaan.
