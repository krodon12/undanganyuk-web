import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase client untuk Client Components.
 * Pakai publishable (anon) key — aman di browser, RLS melindungi data.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
