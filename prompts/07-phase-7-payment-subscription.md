# TASK 07 — PHASE 7: PRICING, MIDTRANS & SUBSCRIPTIONS

Pastikan fitur inti invitation dan guest sudah stabil.

## Implementasi
- subscription plans dan feature entitlements
- checkout/order server-side
- Midtrans Snap sandbox
- payment transaction records
- notification/webhook endpoint
- signature verification
- idempotent event processing
- status pending, settlement, expire, cancel, deny/failure sesuai provider
- subscription activation/expiry dan entitlement server-side
- halaman riwayat transaksi dan status pembayaran

## Security
- server key hanya di server
- jangan menganggap redirect sukses sebagai bukti pembayaran
- verifikasi notifikasi sesuai dokumentasi Midtrans terkini
- simpan event/idempotency key dan cegah proses ganda
- validasi jumlah, order ID, dan relasi user/order
- jangan mengaktifkan fitur premium dari request client

## QA
Gunakan sandbox dan uji minimal pending, settlement, expired, failed/cancel, invalid signature, duplicate webhook, dan order mismatch. Jangan aktifkan production/live mode tanpa persetujuan pemilik project.
