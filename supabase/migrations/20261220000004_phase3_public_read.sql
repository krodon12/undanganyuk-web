-- Phase 3b — public read undangan published (untuk halaman /i/[slug])
-- anon hanya bisa SELECT baris ber-status published. Draft & archived tetap privat.

GRANT SELECT ON public.invitations TO anon;

CREATE POLICY "public can view published invitations"
  ON public.invitations FOR SELECT
  TO anon
  USING (status = 'published');
