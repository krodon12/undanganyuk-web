"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  invitationIdSchema,
  firstZodError,
} from "@/lib/invitation-schema";
import {
  mergeContent,
  sectionCoupleSchema,
  sectionEventSchema,
  sectionStorySchema,
  sectionGallerySchema,
  sectionQuoteSchema,
  sectionMusicSchema,
  type ContentSections,
} from "@/lib/invitation-content";
import { getTemplate, canUseTemplate } from "@/lib/templates";
import { z } from "zod";

/**
 * Server Actions editor — Phase 4.
 * Save konten (merge per section), ganti template (konten tetap utuh),
 * upload media ke Supabase Storage dengan validasi MIME/size/ownership.
 */

export type EditorState = { error?: string; savedAt?: string };

/** cek ownership: return invitation row milik user, atau null */
async function getOwnedInvitation(supabase: Awaited<ReturnType<typeof createClient>>, id: string) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("invitations")
    .select("id, user_id, plan:profiles(plan)")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();
  if (!data) return null;
  return { row: data, user };
}

const themeChangeSchema = z.object({
  id: z.string().uuid(),
  themeSlug: z.string().min(1).max(60),
});

/** ganti template — konten TIDAK disentuh */
export async function changeTemplateAction(
  _prev: EditorState | undefined,
  formData: FormData,
): Promise<EditorState> {
  const parsed = themeChangeSchema.safeParse({
    id: formData.get("id"),
    themeSlug: formData.get("themeSlug"),
  });
  if (!parsed.success) return { error: "Data tidak valid" };

  const supabase = await createClient();
  const owned = await getOwnedInvitation(supabase, parsed.data.id);
  if (!owned) return { error: "Tidak punya akses ke undangan ini" };

  const template = getTemplate(parsed.data.themeSlug);
  if (template.slug !== parsed.data.themeSlug) {
    return { error: "Template tidak ditemukan — dipakai fallback" };
  }

  // entitlement: free gak bisa pakai premium (mock, payment Phase 7)
  const plan = (owned.row as { plan?: { plan?: string } }).plan?.plan ?? "free";
  if (!canUseTemplate(plan, template)) {
    return { error: `Template ${template.nama} khusus paket Premium` };
  }

  const { error } = await supabase
    .from("invitations")
    .update({ theme_slug: template.slug })
    .eq("id", parsed.data.id)
    .eq("user_id", owned.user.id);

  if (error) return { error: "Gagal mengganti template" };
  revalidatePath(`/editor/${parsed.data.id}`);
  revalidatePath("/dashboard");
  return { savedAt: new Date().toISOString() };
}

const sectionPatchSchema = z.object({
  id: z.string().uuid(),
});

/**
 * save konten per section — merge ke dokumen lama (section tak dikirim tetap utuh).
 * body field `sections` = JSON string dari client.
 */
export async function saveContentAction(
  _prev: EditorState | undefined,
  formData: FormData,
): Promise<EditorState> {
  const parsed = sectionPatchSchema.safeParse({ id: formData.get("id") });
  if (!parsed.success) return { error: "ID tidak valid" };

  // parse patch dari client
  let patch: Partial<ContentSections>;
  try {
    const raw = JSON.parse(String(formData.get("sections") ?? "{}"));
    const p = z.object({
      couple: sectionCoupleSchema.optional(),
      event: sectionEventSchema.optional(),
      story: sectionStorySchema.optional(),
      gallery: sectionGallerySchema.optional(),
      quote: sectionQuoteSchema.optional(),
      music: sectionMusicSchema.optional(),
    }).safeParse(raw);
    if (!p.success) return { error: firstZodError(p.error) };
    patch = p.data;
  } catch {
    return { error: "Data konten tidak valid" };
  }

  const supabase = await createClient();
  const owned = await getOwnedInvitation(supabase, parsed.data.id);
  if (!owned) return { error: "Tidak punya akses ke undangan ini" };

  // baca konten lama, merge
  const { data: current } = await supabase
    .from("invitations")
    .select("content")
    .eq("id", parsed.data.id)
    .eq("user_id", owned.user.id)
    .single();

  const merged = mergeContent(current?.content, patch);

  const { error } = await supabase
    .from("invitations")
    .update({ content: merged, content_version: 1 })
    .eq("id", parsed.data.id)
    .eq("user_id", owned.user.id);

  if (error) return { error: "Gagal menyimpan. Coba lagi." };
  revalidatePath(`/editor/${parsed.data.id}`);
  revalidatePath("/dashboard");
  return { savedAt: new Date().toISOString() };
}

// ---------- upload media ----------
const ALLOWED_IMAGE = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const ALLOWED_AUDIO = new Set(["audio/mpeg"]);
const MAX_IMAGE = 5 * 1024 * 1024; // 5 MB
const MAX_AUDIO = 10 * 1024 * 1024; // 10 MB

export type UploadState = { error?: string; url?: string };

/** upload foto/audio ke storage. formData: id, file, kind (photo|audio) */
export async function uploadMediaAction(
  _prev: UploadState | undefined,
  formData: FormData,
): Promise<UploadState> {
  const id = String(formData.get("id") ?? "");
  const kind = String(formData.get("kind") ?? "photo");
  const file = formData.get("file");

  if (!invitationIdSchema.safeParse(id).success) return { error: "ID tidak valid" };
  if (!(file instanceof File) || file.size === 0) return { error: "File tidak ada" };

  const isPhoto = kind === "photo";
  const allowed = isPhoto ? ALLOWED_IMAGE : ALLOWED_AUDIO;
  const maxSize = isPhoto ? MAX_IMAGE : MAX_AUDIO;

  if (!allowed.has(file.type)) {
    return { error: `Format ${file.type || "tidak dikenal"} tidak didukung` };
  }
  if (file.size > maxSize) {
    return { error: `Maksimal ${Math.round(maxSize / 1024 / 1024)} MB` };
  }

  const supabase = await createClient();
  const owned = await getOwnedInvitation(supabase, id);
  if (!owned) return { error: "Tidak punya akses ke undangan ini" };

  // path: {user_id}/{invitation_id}/{timestamp}-{safe-name}
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
  const path = `${owned.user.id}/${id}/${Date.now()}-${safeName}`;

  const { error: upErr } = await supabase.storage
    .from("invitation-media")
    .upload(path, file, { contentType: file.type, upsert: false });

  if (upErr) return { error: "Upload gagal: " + upErr.message };

  const { data: pub } = supabase.storage.from("invitation-media").getPublicUrl(path);
  return { url: pub.publicUrl };
}
