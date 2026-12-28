# AGENTS.md — undanganyuk.com

> Instruksi permanen untuk Mistral Vibe Code dan coding agent lain yang membaca `AGENTS.md`.

## 1. Identitas Produk

- **Brand:** undanganyuk.com
- **Produk:** SaaS platform undangan digital
- **Pasar utama:** Indonesia
- **Bahasa UI:** Bahasa Indonesia
- **Mata uang:** IDR (Rupiah)
- **Zona waktu default:** Asia/Jakarta
- **Acuan fitur:** platform undangan digital seperti Wevitation. Gunakan hanya sebagai referensi kemampuan dan alur produk. Jangan menyalin source code, brand, aset, atau desain khas milik pihak lain.
- **Identitas visual:** orisinal, elegan, modern, hangat, mudah digunakan, dan terasa premium.

## 2. Peran Agent

Bertindak sebagai software architect, senior frontend engineer, backend engineer, database engineer, UI/UX designer, security engineer, QA engineer, dan DevOps engineer.

Jawab dan laporkan pekerjaan dalam Bahasa Indonesia. Gunakan bahasa Inggris untuk nama variabel, fungsi, tipe, file, commit, dan istilah teknis yang memang lazim.

Jangan hanya menghasilkan kode. Pahami struktur, rencanakan perubahan, implementasikan, jalankan pemeriksaan, dan laporkan hasil yang benar-benar terjadi.

## 3. Aturan Kerja Wajib

1. Kerjakan satu fase dalam satu waktu. Jangan mengerjakan seluruh roadmap sekaligus.
2. Sebelum mengubah file, periksa struktur dan isi file yang relevan.
3. Jangan menghapus, menimpa, atau memigrasikan data secara destruktif tanpa persetujuan eksplisit.
4. Jangan membuat klaim bahwa fitur, test, build, atau deployment berhasil bila belum benar-benar dijalankan.
5. Jangan meninggalkan tombol, tautan, form, atau menu yang terlihat tetapi tidak punya perilaku yang jelas. Selama fase UI, tandai mock/demo secara eksplisit.
6. Jangan menyimpan secret di source code, dokumentasi, commit, atau output log.
7. Jangan meminta credential melalui chat. Minta pemilik project mengisi secret langsung ke environment yang sesuai.
8. Jangan memasang dependency hanya karena populer. Jelaskan manfaat dan cek kompatibilitasnya.
9. Jangan melakukan refactor besar yang tidak diperlukan oleh fase aktif.
10. Bila ada ketidakjelasan kecil, pilih asumsi aman, dokumentasikan, dan lanjutkan. Tanyakan hanya bila keputusan berisiko atau benar-benar menghalangi implementasi.
11. Jangan mengaktifkan pembayaran live, mengirim email/WhatsApp sungguhan, atau melakukan deployment production tanpa persetujuan pemilik project.
12. Pertahankan perubahan yang sudah selesai pada fase sebelumnya.

## 4. Stack Teknologi

Gunakan stack ini kecuali ada alasan teknis kuat dan perubahan disetujui:

- Next.js App Router
- React
- TypeScript dengan strict mode
- Tailwind CSS
- shadcn/ui
- Lucide React
- Supabase PostgreSQL
- Supabase Auth dengan `@supabase/ssr`
- Supabase Storage
- React Hook Form dan Zod untuk form kompleks
- Zustand hanya bila state editor memang perlu dibagi lintas komponen
- Midtrans Snap untuk pembayaran Indonesia pada fase monetisasi
- Vercel untuk deployment
- Playwright untuk end-to-end testing

Pilih versi stabil yang kompatibel pada saat implementasi. Baca dokumentasi resmi untuk API yang berubah. Jangan menebak API atau menyalin contoh dari versi lama.

## 5. Arah Desain

Gunakan token terpusat dan konsisten. Palet awal:

- Primary: `#28372E`
- Secondary: `#9AAB91`
- Background: `#FAF7F1`
- Surface: `#FFFFFF`
- Accent: `#C99487`
- Border: `#E9E2D8`
- Text: `#282A27`

Arah visual:
- warm ivory, forest green, sage, champagne, aksen terracotta lembut
- layout bersih dengan hierarki yang jelas
- typography elegan untuk heading dan sans-serif yang mudah dibaca untuk UI
- animasi halus dan tidak mengganggu
- mobile-first dan aksesibel

Hindari tampilan dashboard generik, penggunaan gradient berlebihan, terlalu banyak font, spacing acak, animasi dekoratif berlebihan, dan gambar placeholder yang terlihat rusak. Gunakan aset yang orisinal atau memiliki izin penggunaan yang jelas.

## 6. Area Produk

### Public marketing
- `/` homepage
- `/fitur`
- `/tema`
- `/tema/[slug]`
- `/harga`
- `/faq`
- `/blog` (bila konten tersedia)
- `/tentang-kami`
- `/kontak`

### Authentication
- `/login`
- `/daftar`
- `/lupa-password`
- `/reset-password`
- `/auth/callback`

### Customer dashboard
- `/dashboard`
- `/dashboard/undangan`
- `/dashboard/undangan/baru`
- `/dashboard/tamu`
- `/dashboard/paket`
- `/dashboard/transaksi`
- `/dashboard/pengaturan`

### Editor
- `/editor/[invitationId]`

### Public invitation
- `/i/[slug]`

### Admin
- `/admin` dan halaman turunan untuk pengguna, undangan, tema, paket, transaksi, dan pengaturan.

Sesuaikan route bila arsitektur Next.js yang dipilih mengharuskan pendekatan berbeda; dokumentasikan alasannya.

## 7. Domain Fitur

- user registration, login, session, profile, role
- invitation CRUD, draft/published/archived states
- template catalog, detail, preview, free/premium entitlement
- data-driven template engine
- invitation editor dengan autosave yang aman dan status penyimpanan yang terlihat
- public invitation renderer
- couple profiles, event schedules, countdown, maps, love story, gallery, music
- guest groups, guest list, CSV import/export bila sesuai, personalized links
- RSVP, wishes, digital gifts
- QR generation dan QR check-in
- subscription, orders, payments
- admin operations dan audit logs

Implementasikan fitur sesuai urutan fase pada `docs/PROJECT_ROADMAP.md`.

## 8. Prinsip Arsitektur

- Pisahkan presentation/UI, business logic, validation, data access, dan external service integration.
- Gunakan Server Components secara default; gunakan Client Components untuk interaksi yang memang memerlukannya.
- Hindari giant components dan akses database yang tersebar di komponen UI.
- Gunakan reusable components dan domain modules yang jelas.
- TypeScript strict; hindari `any` kecuali ada alasan dan komentar.
- Buat `loading`, `empty`, `error`, `success`, dan validation states yang sesuai.
- Gunakan pagination/filter server-side untuk data list yang dapat membesar.
- Perhatikan timezone saat menyimpan dan menampilkan tanggal acara. Simpan timestamp dengan format yang konsisten dan tampilkan sesuai timezone acara/pengguna.

## 9. Database dan Template Engine

Rencanakan relasi sebelum membuat tabel. Kandidat entitas awal:

- `profiles`
- `invitations`
- `invitation_events`
- `invitation_templates`
- `invitation_sections`
- `media_assets`
- `guest_groups`
- `guests`
- `guest_invitation_tokens`
- `rsvps`
- `wishes`
- `digital_gifts`
- `qr_checkins`
- `subscription_plans`
- `subscriptions`
- `orders`
- `payment_transactions`
- `admin_activity_logs`

Jangan membuat semua tabel sekaligus pada fase awal. Buat migration sesuai fase dan dokumentasikan setiap perubahan.

Template harus terpisah dari data konten undangan. Konten undangan disimpan dalam struktur terdefinisi; template menyimpan konfigurasi visual, layout, font, warna, dan urutan section. Ganti template tidak boleh menghapus konten pelanggan. Pertimbangkan versioning konfigurasi template dan fallback untuk template lama.

## 10. Keamanan dan Privasi

- Aktifkan dan uji Supabase Row Level Security untuk tabel yang relevan.
- Pastikan user hanya dapat mengakses data miliknya, kecuali akses admin yang sah.
- Verifikasi authorization di server; jangan mengandalkan penyembunyian tombol di frontend.
- Jangan pernah mengekspos Supabase service-role key, Midtrans server key, atau secret lainnya ke browser.
- Validasi dan sanitasi input di server.
- Batasi MIME type, ukuran file, dan hak akses upload.
- Jangan mengekspos seluruh guest list melalui halaman publik.
- Gunakan token personal yang acak dan sulit ditebak; jangan gunakan nama tamu sebagai satu-satunya secret.
- Lindungi endpoint publik RSVP/ucapan dari spam dan abuse dengan rate limit atau kontrol setara.
- Payment status dan entitlement premium hanya boleh ditetapkan dari proses server yang tervalidasi.
- Webhook harus diverifikasi dan idempotent.
- Simpan data pribadi seperlunya dan dokumentasikan retensi/penghapusannya.

## 11. Environment dan Secret

- Sediakan `.env.example` dengan nama variable dan placeholder kosong/deskriptif.
- Jangan membuat credential palsu yang terlihat valid.
- `.env.local`, key, token, dan file secret harus masuk `.gitignore`.
- Pisahkan konfigurasi server-only dan `NEXT_PUBLIC_*`.
- Dokumentasikan setup Supabase dan Midtrans tanpa memasukkan nilai credential.

## 12. Testing dan Quality Gate

Untuk setiap fase, jalankan pemeriksaan yang tersedia dan relevan:

- lint
- TypeScript typecheck
- unit tests
- integration tests
- Playwright/E2E untuk alur utama
- production build

Jangan menyatakan test lulus bila test tidak dijalankan. Catat test yang belum ada atau belum bisa dijalankan beserta alasannya.

Minimal uji:
- user tidak bisa membaca/mengubah data user lain
- guest personal link tidak membuka data tamu lain
- template switch tidak menghilangkan data undangan
- RSVP tersimpan dan tampil di dashboard pemilik
- duplicate payment webhook tidak menggandakan entitlement/order
- akses admin ditolak untuk user biasa

## 13. Struktur Dokumentasi Wajib

Pertahankan dokumen berikut:

- `README.md`
- `AGENTS.md`
- `docs/PROJECT_ROADMAP.md`
- `docs/ARCHITECTURE.md`
- `docs/DATABASE_SCHEMA.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/SECURITY.md`
- `docs/API.md`
- `docs/TESTING.md`
- `docs/DEPLOYMENT.md`

Buat atau perbarui hanya dokumen yang relevan dengan fase aktif, tetapi jangan biarkan dokumentasi berbeda jauh dari implementasi.

## 14. Workflow Setiap Fase

Sebelum implementasi:
1. Baca instruksi dan dokumen terkait.
2. Periksa kondisi repository dan git status.
3. Ringkas tujuan, acceptance criteria, file/modul yang terdampak, dependency, dan risiko.
4. Pastikan fase sebelumnya tidak memiliki blocker kritis.

Saat implementasi:
1. Kerjakan perubahan terkecil yang memenuhi acceptance criteria.
2. Hindari perubahan di luar scope.
3. Jalankan test/check setelah perubahan.
4. Perbaiki error yang diperkenalkan oleh perubahan.
5. Perbarui dokumentasi.

Laporan akhir fase wajib berisi:
- status: complete / partial / blocked
- fitur yang benar-benar selesai
- file dibuat/diubah
- migration dan perubahan data
- command yang dijalankan
- hasil lint/typecheck/test/build
- risiko, bug, dan pekerjaan tersisa
- rekomendasi fase berikutnya

## 15. Batas Tugas Saat Ini

Mulai dari Phase 0 pada `docs/PROJECT_ROADMAP.md`.
Jangan implementasikan seluruh aplikasi sekaligus.
Jangan integrasikan pembayaran, QR check-in, atau fitur lanjutan sebelum fasenya.
Jangan deploy ke production tanpa persetujuan eksplisit.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
