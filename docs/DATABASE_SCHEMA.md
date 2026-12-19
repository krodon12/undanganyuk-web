# Database Schema — undanganyuk.com

> Status: Phase 4. Update per fase. Migration di `supabase/migrations/`.

## Tabel

### profiles (Phase 2)

| Kolom | Tipe | Catatan |
| --- | --- | --- |
| id | uuid PK | = auth.users.id, cascade delete |
| full_name | text | dari metadata signup |
| email | text NOT NULL | |
| plan | text | free/premium/business, default free |
| created_at / updated_at | timestamptz | trigger set_updated_at |

### invitations (Phase 2 + 3 + 4)

| Kolom | Tipe | Catatan |
| --- | --- | --- |
| id | uuid PK | gen_random_uuid() |
| user_id | uuid NOT NULL → profiles | server-side dari auth.uid(), anti-spoof trigger |
| slug | text NOT NULL UNIQUE | generate server-side, suffix acak, retry 23505 |
| title | text NOT NULL | 3–80 char (Zod) |
| status | text | draft/published/archived, default draft |
| couple_a / couple_b | text | nama mempelai |
| event_date | date | tanggal acara |
| event_timezone | text | default 'Asia/Jakarta' |
| description | text | max 500 |
| theme_slug | text | default 'floral-elegance' — konfigurasi visual SAJA |
| content | jsonb | dokumen konten berversi, default '{}' — lihat Content v1 |
| content_version | int | default 1 — migrasi dokumen konten |
| created_at / updated_at | timestamptz | trigger set_updated_at |

Indexes: `idx_invitations_user (user_id)`, `idx_invitations_slug (slug)`,
`idx_invitations_user_created (user_id, created_at DESC)`.

## RLS

- **authenticated (owner)**: full CRUD baris milik sendiri (`auth.uid() = user_id`).
- **anon**: SELECT hanya `status = 'published'` (untuk `/i/[slug]`).
- insert/update/delete anon: ditolak.
- `user_id` selalu ditimpa trigger `enforce_user_id()` dari session.

## Dokumen konten `content` (jsonb) — versi 1

Tidak ada React component/function di DB — hanya data tervalidasi Zod
(`src/lib/invitation-content.ts`). Struktur:

```jsonc
{
  "version": 1,
  "sections": {
    "couple": {
      "visible": true,
      "data": {
        "a": { "fullName": "Rizky Pratama", "photo": null, "parents": "Putra dari Bpk. ...", "bio": "" },
        "b": { "fullName": "Anisa Rahma", "photo": null, "parents": "Putri dari Bpk. ...", "bio": "" }
      }
    },
    "event": {
      "visible": true,
      "data": {
        "items": [
          { "name": "Akad Nikah", "date": "2027-02-14", "timeStart": "08:00",
            "timeEnd": "10:00", "venue": "Masjid Al-Ikhlas", "address": "Jl. ...",
            "mapsUrl": "" }
        ]
      }
    },
    "story": {
      "visible": true,
      "data": { "items": [ { "date": "2019-06-01", "title": "Pertama bertemu", "text": "...", "photo": null } ] }
    },
    "gallery": {
      "visible": true,
      "data": { "items": [ { "url": "https://...supabase.co/storage/...", "alt": "" } ] }
    },
    "quote": { "visible": true, "data": { "text": "...", "source": "QS. Ar-Rum: 21" } },
    "music": { "visible": false, "data": { "url": "", "title": "" } }
  }
}
```

Aturan:
- Section tidak ada di dokumen = pakai default (kosong, visible).
- Zod schema `invitationContentSchema` memvalidasi; parser gagal → fallback default (jangan crash renderer).
- `content_version` untuk migrasi ke depan; renderer tahu cara baca v1.

## Media (Phase 4 — Supabase Storage)

- Bucket `invitation-media`, path `{user_id}/{invitation_id}/{filename}`.
- Validasi: MIME `image/jpeg|png|webp|avif`, max 5 MB, audio `audio/mpeg|max 10 MB`.
- Ownership dicek server-side sebelum grant path (RLS storage policy + service check).
- URL yang disimpan di `content` HARUS berasal dari bucket sendiri; renderer hanya menerima URL domain Supabase project (anti hotlink injection).
