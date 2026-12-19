import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TEMA_LIST } from "@/lib/mock-data";
import { PreviewTema } from "@/components/marketing/preview-tema";

interface TemaDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TEMA_LIST.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: TemaDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const tema = TEMA_LIST.find((t) => t.slug === slug);
  if (!tema) return {};
  return {
    title: `${tema.nama} — Tema undanganyuk.com`,
    description: tema.deskripsi,
  };
}

export default async function TemaDetailPage({ params }: TemaDetailProps) {
  const { slug } = await params;
  const tema = TEMA_LIST.find((t) => t.slug === slug);
  if (!tema) notFound();

  const lainnya = TEMA_LIST.filter((t) => t.slug !== slug).slice(0, 3);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Link
          href="/tema"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Kembali ke katalog
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {/* preview interaktif (client) */}
          <PreviewTema tema={tema} />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                {tema.kategori}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  tema.premium ? "bg-accent/20 text-accent" : "bg-secondary/40 text-primary"
                }`}
              >
                {tema.premium ? "Premium" : "Gratis"}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold">{tema.nama}</h1>
            <p className="mt-4 text-muted-foreground">{tema.deskripsi}</p>

            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Kustomisasi teks, foto, dan warna",
                "RSVP + QR code per tamu",
                "Galeri foto & musik latar",
                "Kado cashless",
                "Responsif di semua perangkat",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/daftar">
                  <Heart className="size-5" aria-hidden />
                  Pakai Tema Ini
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/harga">Lihat Harga</Link>
              </Button>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              Halaman ini demo UI — pemilihan tema akan aktif setelah backend
              tersambung (Phase 2).
            </p>
          </div>
        </div>

        {/* tema lainnya */}
        <section className="mt-20">
          <h2 className="font-serif text-2xl font-semibold">Tema lainnya</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {lainnya.map((t) => (
              <Link
                key={t.slug}
                href={`/tema/${t.slug}`}
                className="group overflow-hidden rounded-xl border bg-surface shadow-sm transition-shadow hover:shadow-md"
              >
                <div aria-hidden className="flex h-36 items-center justify-center bg-gradient-to-br from-secondary/40 to-accent/30">
                  <span className="font-serif text-xl font-semibold text-primary/80">
                    {t.nama}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{t.nama}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {t.deskripsi}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
