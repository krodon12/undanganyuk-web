"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  invitationCreateSchema,
  invitationUpdateSchema,
  invitationIdSchema,
  firstZodError,
  generateSlug,
  stripTitles,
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

function parseForm(formData: FormData) {
  return {
    title: formData.get("title"),
    coupleA: formData.get("coupleA"),
    coupleB: formData.get("coupleB"),
    eventDate: formData.get("eventDate"),
    eventTimezone: formData.get("eventTimezone") || "Asia/Jakarta",
    description: formData.get("description") || undefined,
  };
}

export async function createInvitationAction(
  _prev: FormState | undefined,
  formData: FormData,
): Promise<FormState> {
  const parsed = invitationCreateSchema.safeParse(parseForm(formData));
  if (!parsed.success) return { error: firstZodError(parsed.error) };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Sesi habis. Silakan login ulang." };

  // slug unik: 3x percobaan dengan suffix acak (race tetap ditangkap 23505)
  for (let attempt = 0; attempt < 3; attempt++) {
    const slug = generateSlug(
      parsed.data.title,
      stripTitles(parsed.data.coupleA),
      stripTitles(parsed.data.coupleB),
    );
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
      redirect("/dashboard?created=1");
    }
    if (error.code !== "23505") return { error: dbErrorMessage(error.code) };
  }
  return { error: "Gagal membuat slug unik. Coba lagi." };
}

export async function updateInvitationAction(
  _prev: FormState | undefined,
  formData: FormData,
): Promise<FormState> {
  const parsed = invitationUpdateSchema.safeParse({
    ...parseForm(formData),
    id: formData.get("id"),
  });
  if (!parsed.success) return { error: firstZodError(parsed.error) };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Sesi habis. Silakan login ulang." };

  const { error } = await supabase
    .from("invitations")
    .update({
      title: parsed.data.title,
      couple_a: parsed.data.coupleA,
      couple_b: parsed.data.coupleB,
      event_date: parsed.data.eventDate,
      event_timezone: parsed.data.eventTimezone,
      description: parsed.data.description ?? null,
    })
    .eq("id", parsed.data.id)
    .eq("user_id", user.id); // owner-scoped, RLS lapis kedua

  if (error) return { error: dbErrorMessage(error.code) };
  revalidatePath("/dashboard");
  redirect("/dashboard?updated=1");
}

/** transisi status: draft->published, published->archived, archived->draft */
export async function setStatusAction(formData: FormData): Promise<void> {
  const parsed = invitationIdSchema.safeParse(String(formData.get("id") ?? ""));
  if (!parsed.success) redirect("/dashboard?error=id");

  const status = String(formData.get("status") ?? "");
  if (!["draft", "published", "archived"].includes(status)) {
    redirect("/dashboard?error=status");
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  await supabase
    .from("invitations")
    .update({ status })
    .eq("id", parsed.data)
    .eq("user_id", user.id);

  revalidatePath("/dashboard");
  redirect("/dashboard");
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
  redirect("/dashboard?deleted=1");
}
