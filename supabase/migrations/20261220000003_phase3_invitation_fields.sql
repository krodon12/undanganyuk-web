-- Phase 3 — kolom tambahan invitations (couple, event info, timezone)
ALTER TABLE public.invitations
  ADD COLUMN IF NOT EXISTS couple_a text,
  ADD COLUMN IF NOT EXISTS couple_b text,
  ADD COLUMN IF NOT EXISTS event_date date,
  ADD COLUMN IF NOT EXISTS event_timezone text NOT NULL DEFAULT 'Asia/Jakarta',
  ADD COLUMN IF NOT EXISTS description text;

-- index pagination
CREATE INDEX IF NOT EXISTS idx_invitations_user_created
  ON public.invitations (user_id, created_at DESC);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.invitations TO authenticated;
