-- Phase 4 — template engine & editor: kolom konten + storage
ALTER TABLE public.invitations
  ADD COLUMN IF NOT EXISTS theme_slug text NOT NULL DEFAULT 'floral-elegance',
  ADD COLUMN IF NOT EXISTS content jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS content_version int NOT NULL DEFAULT 1;

-- ganti template bebas: TIDAK menyentuh content (kolom terpisah by design)

-- ============================================================
-- Storage: bucket invitation-media + RLS ownership
-- ============================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('invitation-media', 'invitation-media', true)
ON CONFLICT (id) DO NOTHING;

-- owner upload hanya ke path-nya sendiri: {user_id}/{invitation_id}/{filename}
CREATE POLICY "owner can upload own media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'invitation-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "owner can update own media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'invitation-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "owner can delete own media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'invitation-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- bucket public: semua boleh baca (halaman undangan publik)
CREATE POLICY "public read media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'invitation-media');
