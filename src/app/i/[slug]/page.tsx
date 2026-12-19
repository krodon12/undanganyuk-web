import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/client-anon";
import { parseContent } from "@/lib/invitation-content";
import { getTemplate } from "@/lib/templates";
import { SectionRenderer } from "@/components/invitation/section-renderer";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Ambil undangan published by slug — publik, tanpa auth. */
async function getInvitation(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("invitations")
    .select("slug, title, couple_a, couple_b, event_date, event_timezone, description, status, theme_slug, content")
    .eq("slug", slug)
    .eq("status", "published") // draft & archived TIDAK tampil publik
    .single();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const undangan = await getInvitation(slug);
  if (!undangan) return { title: "Undangan tidak ditemukan — undanganyuk.com" };
  return {
    title: `${undangan.title} — undanganyuk.com`,
    description: undangan.description ?? `Undangan pernikahan ${undangan.couple_a} & ${undangan.couple_b}`,
  };
}

/** Konten undangan — async, ter-Suspense (cacheComponents). */
async function UndanganContent({ slug }: { slug: string }) {
  const undangan = await getInvitation(slug);
  if (!undangan) notFound();

  const template = getTemplate(undangan.theme_slug);
  const content = parseContent(undangan.content);

  return (
    <SectionRenderer
      content={content}
      template={template}
      title={undangan.title}
      eventDate={undangan.event_date}
      eventTimezone={undangan.event_timezone}
      coupleFallback={{ a: undangan.couple_a, b: undangan.couple_b }}
    />
  );
}

/** Halaman undangan publik. Desain mengikuti template (theme_slug). */
export default function UndanganPublikPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-svh items-center justify-center bg-background">
          <p className="animate-pulse text-sm text-muted-foreground">Memuat undangan…</p>
        </main>
      }
    >
      <UndanganSlug params={params} />
    </Suspense>
  );
}

async function UndanganSlug({ params }: Props) {
  const { slug } = await params;
  return <UndanganContent slug={slug} />;
}
