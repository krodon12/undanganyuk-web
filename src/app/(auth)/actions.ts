"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Server Actions auth — identitas & session ditangani server-side.
 * Error dikembalikan sebagai string kode (bukan detail internal).
 */

export type AuthState = { error?: string };

export async function loginAction(
  _prev: AuthState | undefined,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "Email dan password wajib diisi" };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.message.toLowerCase().includes("invalid login")) {
      return { error: "Email atau password salah" };
    }
    if (error.message.toLowerCase().includes("not confirmed")) {
      return { error: "Email belum dikonfirmasi. Cek inbox kamu." };
    }
    return { error: "Gagal masuk. Coba lagi nanti." };
  }

  redirect("/dashboard");
}

export async function daftarAction(
  _prev: AuthState | undefined,
  formData: FormData,
): Promise<AuthState> {
  const nama = String(formData.get("nama") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (nama.length < 3) return { error: "Nama minimal 3 karakter" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Format email tidak valid" };
  if (password.length < 8 || !/[0-9]/.test(password)) {
    return { error: "Password minimal 8 karakter dan mengandung angka" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: nama } },
  });

  if (error) {
    if (error.message.toLowerCase().includes("already registered")) {
      return { error: "Email sudah terdaftar. Coba masuk." };
    }
    return { error: "Pendaftaran gagal. Coba lagi nanti." };
  }

  redirect("/dashboard");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
