# TASK 04 — PHASE 4: TEMPLATE ENGINE & INVITATION EDITOR

Pastikan Phase 3 selesai. Rancang schema konten sebelum coding dan dokumentasikan di `docs/ARCHITECTURE.md` / `docs/DATABASE_SCHEMA.md`.

## Implementasi
- template catalog data-driven
- metadata template, category, thumbnail, preview, entitlement, version
- schema konten undangan yang tervalidasi dan berversi
- theme configuration terpisah dari invitation content
- reusable section renderer
- editor berbasis section
- edit nama, profil, event, story, gallery, maps, music, dan section visibility
- live preview
- upload media melalui Supabase Storage dengan validasi MIME/size/ownership
- autosave dengan debounce, indikator saving/saved/error, dan strategi konflik yang aman
- manual save bila diperlukan

## Aturan penting
Mengganti template tidak boleh menghapus data konten. Template lama harus punya strategi compatibility/fallback. Jangan menyimpan React component/function di database; simpan konfigurasi data tervalidasi.

## QA
- ganti template berkali-kali dan pastikan data tetap utuh
- refresh editor dan pastikan perubahan tersimpan
- simulasi network/save error
- upload file invalid/terlalu besar
- uji unauthorized invitation ID
- test preview vs public renderer

Jangan membuat pembayaran premium sesungguhnya pada fase ini. Gunakan entitlement mock/dev hanya bila ditandai jelas.
