import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/** Supabase client anon untuk data publik (tanpa cookies) — aman di-cache. */
export function createClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
