-- ============================================================
-- Migration 2 (fix): user_id dipaksa dari session server-side.
-- Trigger BEFORE INSERT menimpa user_id dengan auth.uid() —
-- client tidak bisa spoof kepemilikan via payload.
-- ============================================================
ALTER TABLE public.invitations ALTER COLUMN user_id SET DEFAULT auth.uid();

CREATE OR REPLACE FUNCTION public.enforce_user_id()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.user_id := auth.uid();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS invitations_enforce_user_id ON public.invitations;
CREATE TRIGGER invitations_enforce_user_id
  BEFORE INSERT ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.enforce_user_id();

-- Policy insert: cukup authenticated; kepemilikan ditentukan trigger,
-- bukan payload client (RLS with_check(auth.uid()=user_id) dievaluasi
-- sebelum trigger NEW dipatch, sehingga insert tanpa user_id gagal).
DROP POLICY IF EXISTS "users can insert own invitations" ON public.invitations;
CREATE POLICY "authenticated can insert invitations"
  ON public.invitations FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Grant eksplisit (project baru: default privileges belum mencakup)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.profiles TO anon, authenticated;
GRANT UPDATE ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.invitations TO authenticated;
