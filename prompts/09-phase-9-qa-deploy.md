# TASK 09 — PHASE 9: FINAL QA, SECURITY & DEPLOYMENT READINESS

Jangan deploy ke production tanpa persetujuan pemilik project.

## QA checklist
- lint, TypeScript, unit, integration, E2E, production build
- auth lifecycle
- user data isolation dan RLS audit
- invitation CRUD
- template switching/data preservation
- public invitation visibility rules
- guest token privacy
- RSVP and wishes abuse protection
- QR permissions/double check-in
- Midtrans webhook verification/idempotency
- admin authorization
- upload constraints
- responsive viewport review
- accessibility and keyboard navigation
- SEO metadata, sitemap, robots, social previews
- performance review and image optimization

## Deployment readiness
- staging dan production env terpisah
- `.env.example` lengkap
- secrets hanya di deployment environment
- database migration runbook
- backup/recovery plan
- error monitoring/logging plan
- custom domain/DNS/HTTPS checklist
- rollback plan

## Final report
Berikan tabel checklist pass/fail/not tested dengan bukti command atau test output. Catat semua known issues dan risiko yang belum ditutup. Jangan mengklaim production-ready bila masih ada blocker kritis. Tunggu persetujuan sebelum deployment production.
