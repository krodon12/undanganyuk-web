"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  invitationCreateSchema,
  invitationIdSchema,
  firstZodError,
  generateSlug,
} from "@/lib/invitation-schema";

/**
 * Server Actions CRUD undangan — Phase 3.
 * Aturan: user_id TIDAK pernah dari client; filter .eq("user_id", user.id)
 * di server + RLS sebagai lapisan kedua.
 */

export type FormState = { error?: string; success?: string };

/** susun pesan error DB (race slug, dll.) */
function dbErrorMessage(code?: string): string {
  if (code === "23505") return "Slug bentrok, coba simpan lagi";
  if (code === "42501") return "Tidak punya akses ke undangan ini";
  return "Terjadi kesalahan database. Coba lagi nanti.";
}

export async function createInvitationAction(
  _prev: FormState | undefined,
  formData: FormData,
): Promise<FormState> {
  const parsed = invitationCreateSchema.safeParse({
    title: formData.get("title"),
    coupleA: formData.get("coupleA"),
    coupleB: formData.get("coupleB"),
    eventDate: formData.get("eventDate"),
    eventTimezone: formData.get("eventTimezone") || "Asia/Jakarta",
    description: formData.get("description") || undefined,
  });
  if (!parsed.success) return { error: firstZodError(parsed.error) };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Sesi habis. Silakan login ulang." };

  // slug unik: 3x percobaan dengan suffix acak (race tetap ditangkap 23505)
  for (let attempt = 0; attempt < 3; attempt++) {
    const slug = generateSlug(parsed.data.title, parsed.data.coupleA, parsed.data.coupleB);
    const { error } = await supabase
      .from("invitations")
      .insert({
        slug,
        title: parsed.data.title,
        couple_a: parsed.data.coupleA,
        couple_b: parsed.data.coupleB,
        event_date: parsed.data.eventDate,
        event_timezone: parsed.data.eventTimezone,
        description: parsed.data.description ?? null,
      })
      .select("id")
      .single();

    if (!error) {
      revalidatePath("/dashboard");
      redirect("/dashboard");
    }
    if (error.code !== "23505") return { error: dbErrorMessage(error.code) };
  }
  return { error: "Gagal membuat slug unik. Coba lagi." };
}

export async function updateInvitationAction(
  _prev: FormState | undefined,
  formData: FormData,
): Promise<FormState> {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "draft");
  const parsed = invitationIdSchema.safeParse(id);
  if (!parsed.success) return { error: "ID tidak valid" };
  if (!["draft", "published", "archived"].includes(status)) {
    return { error: "Status tidak valid" };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Sesi habis. Silakan login ulang." };

  const { error } = await supabase
    .from("invitations")
    .update({ status })
    .eq("id", parsed.data)
    .eq("user_id", user.id); // owner-scoped, RLS lapis kedua

  if (error) return { error: dbErrorMessage(error.code) };
  revalidatePath("/dashboard");
  return { success: "Status diperbarui" };
}

export async function deleteInvitationAction(formData: FormData): Promise<void> {
  const parsed = invitationIdSchema.safeParse(String(formData.get("id") ?? ""));
  if (!parsed.success) redirect("/dashboard?error=id");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  await supabase
    .from("invitations")
    .delete()
    .eq("id", parsed.data)
    .eq("user_id", user.id);

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function archiveInvitationAction(formData: FormData): Promise<void> {
  const parsed = invitationIdSchema.safeParse(String(formData.get("id") ?? ""));
  if (!parsed.success) redirect("/dashboard?error=id");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // tombol yang sama dipakai Publish (dari draft) & Arsipkan
  const status = formData.get("publish") === "1" ? "published" : "archived";

  await supabase
    .from("invitations")
    .update({ status })
    .eq("id", parsed.data)
    .eq("user_id", user.id);

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
