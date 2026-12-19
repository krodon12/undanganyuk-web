# TASK 06 — PHASE 6: QR CHECK-IN & DIGITAL GIFTS

Pastikan Phase 5 selesai.

## QR check-in
- generate QR yang mengacu ke token opaque/secure, bukan data pribadi langsung
- halaman scanner untuk petugas yang berwenang
- verifikasi invitation/guest di server
- catat checked-in time dan actor
- tangani duplicate check-in dengan pesan yang jelas
- statistik kehadiran

## Digital gifts
- pemilik dapat memasukkan metode hadiah yang ingin ditampilkan
- tampilkan hanya informasi yang pemilik setujui
- jangan menyimpan data pembayaran kartu atau kredensial sensitif
- tombol salin rekening/nomor bila fitur dipakai

## QA
Uji QR tidak valid, token expired/revoked bila diterapkan, user tanpa izin, double scan, dan data tamu lintas undangan.
