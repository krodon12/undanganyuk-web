import { z } from "zod";

/**
 * Dokumen konten undangan — berversi, tervalidasi, TANPA code.
 * Disimpan di invitations.content (jsonb). Template/tema hanya konfigurasi
 * visual terpisah (theme_slug) — ganti tema tidak pernah menyentuh konten.
 */

// ---------- photo / media ----------
export const photoUrlSchema = z
  .string()
  .url()
  .refine(
    (url) => {
      try {
        const host = new URL(url).hostname;
        return host.endsWith("supabase.co");
      } catch {
        return false;
      }
    },
    "URL media harus dari storage resmi",
  );

// ---------- couple ----------
const personSchema = z.object({
  fullName: z.string().trim().max(120).default(""),
  photo: photoUrlSchema.nullable().default(null),
  parents: z.string().trim().max(300).default(""),
  bio: z.string().trim().max(1000).default(""),
});

const coupleDataSchema = z.object({
  a: personSchema.default(() => personSchema.parse({})),
  b: personSchema.default(() => personSchema.parse({})),
});

// ---------- event ----------
const eventItemSchema = z.object({
  name: z.string().trim().min(1).max(100),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).default(""),
  timeStart: z.string().regex(/^\d{2}:\d{2}$/).default(""),
  timeEnd: z.string().regex(/^\d{2}:\d{2}$/).default(""),
  venue: z.string().trim().max(200).default(""),
  address: z.string().trim().max(500).default(""),
  mapsUrl: z.string().url().max(500).or(z.literal("")).default(""),
});

const eventDataSchema = z.object({
  items: z.array(eventItemSchema).max(10).default([]),
});

// ---------- story ----------
const storyItemSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).default(""),
  title: z.string().trim().max(120).default(""),
  text: z.string().trim().max(2000).default(""),
  photo: photoUrlSchema.nullable().default(null),
});

const storyDataSchema = z.object({
  items: z.array(storyItemSchema).max(20).default([]),
});

// ---------- gallery ----------
const galleryItemSchema = z.object({
  url: photoUrlSchema,
  alt: z.string().trim().max(200).default(""),
});

const galleryDataSchema = z.object({
  items: z.array(galleryItemSchema).max(30).default([]),
});

// ---------- quote & music ----------
const quoteDataSchema = z.object({
  text: z.string().trim().max(600).default(""),
  source: z.string().trim().max(120).default(""),
});

const musicDataSchema = z.object({
  url: z
    .string()
    .url()
    .refine((u) => u.endsWith(".mp3") || u.includes("supabase.co") || u.includes("soundcloud.com") || u.includes("spotify"), "URL musik tidak didukung")
    .or(z.literal(""))
    .default(""),
  title: z.string().trim().max(120).default(""),
});

// ---------- section wrapper ----------
// `ponytail:` ditulis eksplisit per section — Zod 4 generic default masih rewel.
const sectionCouple = z.object({
  visible: z.boolean().default(true),
  data: coupleDataSchema.default(() => coupleDataSchema.parse({})),
});
const sectionEvent = z.object({
  visible: z.boolean().default(true),
  data: eventDataSchema.default(() => eventDataSchema.parse({ items: [] })),
});
const sectionStory = z.object({
  visible: z.boolean().default(true),
  data: storyDataSchema.default(() => storyDataSchema.parse({ items: [] })),
});
const sectionGallery = z.object({
  visible: z.boolean().default(true),
  data: galleryDataSchema.default(() => galleryDataSchema.parse({ items: [] })),
});
const sectionQuote = z.object({
  visible: z.boolean().default(true),
  data: quoteDataSchema.default(() => quoteDataSchema.parse({})),
});
const sectionMusic = z.object({
  visible: z.boolean().default(true),
  data: musicDataSchema.default(() => musicDataSchema.parse({})),
});

// section schemas di-export (dipakai editor-actions utk patch validation)
export const sectionCoupleSchema = sectionCouple;
export const sectionEventSchema = sectionEvent;
export const sectionStorySchema = sectionStory;
export const sectionGallerySchema = sectionGallery;
export const sectionQuoteSchema = sectionQuote;
export const sectionMusicSchema = sectionMusic;

export const contentSectionsSchema = z.object({
  couple: sectionCouple.default(() => sectionCouple.parse({})),
  event: sectionEvent.default(() => sectionEvent.parse({})),
  story: sectionStory.default(() => sectionStory.parse({})),
  gallery: sectionGallery.default(() => sectionGallery.parse({})),
  quote: sectionQuote.default(() => sectionQuote.parse({})),
  music: sectionMusic.default(() => sectionMusic.parse({})),
});

export const invitationContentSchema = z.object({
  version: z.literal(1).default(1),
  sections: contentSectionsSchema.default(() => contentSectionsSchema.parse({})),
});

export type InvitationContent = z.infer<typeof invitationContentSchema>;
export type ContentSections = z.infer<typeof contentSectionsSchema>;
export type Person = z.infer<typeof personSchema>;
export type EventItem = z.infer<typeof eventItemSchema>;
export type StoryItem = z.infer<typeof storyItemSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;

/** dokumen konten default (undangan baru) */
export function defaultContent(): InvitationContent {
  return invitationContentSchema.parse({});
}

/**
 * Parse konten dari DB dengan fallback aman:
 * data korup/tak valid → default (renderer tidak pernah crash).
 */
export function parseContent(raw: unknown): InvitationContent {
  const r = invitationContentSchema.safeParse(raw);
  return r.success ? r.data : defaultContent();
}

/** merge konten baru ke lama — section yang tidak dikirim tetap utuh */
export function mergeContent(old: unknown, patch: Partial<ContentSections>): InvitationContent {
  const base = parseContent(old);
  return { version: 1, sections: { ...base.sections, ...patch } };
}
