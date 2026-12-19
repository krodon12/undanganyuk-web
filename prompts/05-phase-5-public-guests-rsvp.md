# TASK 05 — PHASE 5: PUBLIC INVITATION, GUESTS & RSVP

Pastikan template engine dan editor selesai.

## Public invitation
Bangun `/i/[slug]` dengan rendering template yang dipilih dan data invitation yang sudah published. Implementasikan cover/opening, couple profile, event schedule, countdown, map link, love story, gallery, optional music, dan footer.

## Guest management
- guest groups
- guest CRUD
- CSV import dengan preview, validasi, duplicate handling, dan error report
- personalized guest links memakai token acak yang aman
- guest list hanya terlihat oleh pemilik/role yang berwenang

## RSVP & wishes
- attendance response
- jumlah tamu sesuai batas yang diatur pemilik
- wishes/messages
- moderasi/disable wishes bila pemilik menghendaki
- spam protection/rate limit
- statistik RSVP di dashboard

## Security
Jangan expose full guest list dari public API. Token personal jangan mudah ditebak dan jangan menggunakkan nama tamu sebagai secret. Batasi payload dan rate-limit public endpoints.

## QA
Uji published vs draft, slug invalid, guest token valid/invalid, RSVP submission, duplicate submission policy, spam protection, dan isolation antar invitation.
