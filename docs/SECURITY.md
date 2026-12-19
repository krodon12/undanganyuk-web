# Security — undanganyuk.com

> Status: Phase 0. Belum ada backend; dokumen ini menetapkan aturan dasar yang
> sudah berlaku sejak sekarang dan wajib dipatuhi fase berikutnya.

## Sudah berlaku (Phase 0)

- `.gitignore` mencakup `.env*` — file environment tidak pernah masuk git.
- `.env.example` hanya berisi nama variabel + placeholder kosong; tidak ada
  credential palsu yang terlihat valid.
- Tidak ada secret di source code, dokumentasi, atau log.
- Tidak ada integrasi backend/payment — permukaan serangan saat ini murni
  halaman statis.

## Aturan yang mengikat fase berikutnya

### Kredensial & environment
- Secret server-only (`SUPABASE_SERVICE_ROLE_KEY`, `MIDTRANS_SERVER_KEY`)
  **tidak pernah** diawali `NEXT_PUBLIC_` dan tidak pernah diimpor dari kode
  client. Verifikasi lewat audit bundle sebelum deploy.
- Credential diisi pemilik project langsung ke `.env.local`/Vercel env, tidak
  pernah lewat chat.

### Autentikasi & otorisasi (Phase 2+)
- Supabase RLS aktif untuk semua tabel berisi data pengguna; kebijakan
  owner-only diuji dengan minimal dua akun.
- Otorisasi diverifikasi ulang di server (route handler/server action); UI
  menyembunyikan tombol bukan pengaman.
- Peran admin dicek server-side pada setiap request admin, bukan hanya level route.

### Input & file (Phase 3+)
- Validasi + sanitasi input di server (Zod di boundary).
- Upload: whitelist MIME type, batas ukuran, nama file di-sanitize, aturan
  akses bucket storage eksplisit.

### Publik (Phase 5+)
- Halaman undangan publik tidak pernah mengekspos guest list; guest link
  memakai token acak (bukan nama tamu).
- Endpoint RSVP/ucapan dilindungi rate limit/kontrol setara.

### Payment (Phase 7)
- Status pembayaran & entitlement premium hanya ditetapkan proses server
  tervalidasi; webhook Midtrans diverifikasi signature-nya dan idempotent.
- Live mode tidak diaktifkan tanpa persetujuan pemilik project.

## Pelaporan

Bug keamanan dilaporkan ke pemilik project (email pada `docs/DEPLOYMENT.md`
setelah domain aktif) — jangan melalui issue publik.
