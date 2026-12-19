import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Heart, Calendar, Clock, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/client-anon";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Ambil undangan published by slug — publik, tanpa auth. */
async function getInvitation(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("invitations")
    .select("slug, title, couple_a, couple_b, event_date, event_timezone, description, status")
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

const TZ_LABEL: Record<string, string> = {
  "Asia/Jakarta": "WIB",
  "Asia/Makassar": "WITA",
  "Asia/Jayapura": "WIT",
};

function formatTanggal(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

/** Konten undangan — async, ter-Suspense (cacheComponents). */
async function UndanganContent({ slug }: { slug: string }) {
  const undangan = await getInvitation(slug);
  if (!undangan) notFound();

  return (
    <main className="min-h-svh bg-background">
      {/* hero */}
      <section className="flex min-h-[70svh] flex-col items-center justify-center bg-gradient-to-b from-secondary/40 to-accent/20 px-6 text-center">
        <Heart className="size-8 text-accent" aria-hidden />
        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          The Wedding of
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-primary sm:text-5xl">
          {undangan.couple_a} &amp; {undangan.couple_b}
        </h1>
        {undangan.event_date && (
          <p className="mt-4 text-sm text-muted-foreground">
            {formatTanggal(undangan.event_date)}
          </p>
        )}
      </section>

      {/* detail */}
      <section className="mx-auto max-w-2xl space-y-8 px-6 py-16 text-center">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-primary">
            {undangan.title}
          </h2>
          {undangan.description && (
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {undangan.description}
            </p>
          )}
        </div>

        {undangan.event_date && (
          <div className="mx-auto grid max-w-md gap-3 rounded-xl border bg-surface p-6 text-sm">
            <p className="flex items-center justify-center gap-2">
              <Calendar className="size-4 text-accent" aria-hidden />
              {formatTanggal(undangan.event_date)}
            </p>
            <p className="flex items-center justify-center gap-2 text-muted-foreground">
              <Clock className="size-4 text-accent" aria-hidden />
              {TZ_LABEL[undangan.event_timezone] ?? undangan.event_timezone}
            </p>
            <p className="flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="size-4 text-accent" aria-hidden />
              Detail lokasi menyusul
            </p>
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          Merupakan kehormatan dan kebahagiaan kami apabila Bapak/Ibu/Saudara/i
          berkenan hadir untuk memberikan doa restu.
        </p>

        <p className="text-xs text-muted-foreground/60">
          Dibuat dengan undanganyuk.com
        </p>
      </section>
    </main>
  );
}

/** Halaman undangan publik — Phase 3: data dasar. Desain tema penuh menyusul Phase 4. */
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
