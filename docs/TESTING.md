# Testing — undanganyuk.com

> Status: Phase 0 — infrastruktur test ada (Jest, `passWithNoTests`), suite
> belum ada. Playwright menyusul di fase E2E (Phase 9 / sesuai kebutuhan).

## Quality gate per fase

| Check | Command | Status Phase 0 |
| --- | --- | --- |
| Lint | `npm run lint` | ✅ dijalankan |
| Typecheck (strict) | `npm run typecheck` | ✅ dijalankan |
| Unit test | `npm run test` | ✅ dijalankan (belum ada suite) |
| Production build | `npm run build` | ✅ dijalankan |
| E2E (Playwright) | — | ⬜ belum disiapkan |

## Rencana per fase

- **Phase 1** — uji manual responsive (375/430/768/1440 px): tanpa horizontal
  overflow, tanpa console error, semua link/tombol punya perilaku.
- **Phase 2** — test RLS/otorisasi dengan dua akun: user A tidak bisa
  baca/tulis data user B.
- **Phase 3+** — unit test validasi (slug, tanggal, field wajib) dan
  authorization di server.
- **Phase 5+** — test bahwa undangan draft tidak bocor lewat `/i/[slug]`.
- **Phase 7** — test idempotency webhook & verifikasi signature.
- **Phase 9** — Playwright E2E critical paths: daftar → login → buat undangan →
  publish → RSVP → check-in.

## Aturan

- Jangan mengklaim test lulus bila tidak dijalankan; catat test yang belum ada
  beserta alasannya.
- Setiap bug yang diperbaiki mendapat regression test bila murah untuk dibuat.
