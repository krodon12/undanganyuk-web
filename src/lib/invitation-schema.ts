import { z } from "zod";

/**
 * Skema validasi invitation — dipakai Server Actions (server-side).
 * `ponytail:` field minimal Phase 3; event schedule/section penuh menyusul Phase 4-5.
 */
export const invitationCreateSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Judul minimal 3 karakter")
    .max(80, "Judul maksimal 80 karakter"),
  coupleA: z.string().trim().min(2, "Nama mempelai minimal 2 karakter").max(50),
  coupleB: z.string().trim().min(2, "Nama mempelai minimal 2 karakter").max(50),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal tidak valid"),
  eventTimezone: z.string().default("Asia/Jakarta"),
  description: z.string().trim().max(500, "Deskripsi maksimal 500 karakter").optional(),
});

export const invitationUpdateSchema = invitationCreateSchema.extend({
  id: z.string().uuid(),
});

export const invitationIdSchema = z.string().uuid("ID tidak valid");

export type InvitationInput = z.infer<typeof invitationCreateSchema>;
export type InvitationUpdateInput = z.infer<typeof invitationUpdateSchema>;

/** slug generator: "Andi & Sari" -> "andi-sari-x7k2" */
export function generateSlug(title: string, coupleA: string, coupleB: string): string {
  const base = `${coupleA}-${coupleB}`
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "undangan"}-${suffix}`;
}

/** normalisasi nama Indonesia utk slug: hilangkan gelar umum */
export function stripTitles(name: string): string {
  return name
    .replace(/\b(bapak|ibu|bpk|sdr|sdri|saudara|i|dr|haji|hajjah|h|and|dan|&)\b/gi, " ")
    .trim();
}

/** format error zod jadi pesan pertama */
export function firstZodError(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Data tidak valid";
}
