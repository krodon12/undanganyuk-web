import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  TEMA_LIST,
  KATEGORI_LABEL,
  type TemaKategori,
} from "@/lib/mock-data";
import { KatalogTema } from "@/components/marketing/katalog-tema";

export const metadata: Metadata = {
  title: "Katalog Tema — undanganyuk.com",
  description:
    "Jelajahi koleksi tema undangan digital: elegant floral, minimalist modern, dan luxury classic.",
};

interface TemaPageProps {
  searchParams: Promise<{ kategori?: string }>;
}

// `ponytail:` Next 16 Cache Components butuh boundary suspense untuk searchParams —
// filter kategori dirender server-side di dalam Suspense.
import { Suspense } from "react";

async function DaftarTema({ kategori }: { kategori?: string }) {
  const kategoriAktif = (
    kategori && ["floral", "modern", "klasik"].includes(kategori)
      ? (kategori as TemaKategori)
      : "semua"
  ) as TemaKategori | "semua";

  const filtered =
    kategoriAktif === "semua"
      ? TEMA_LIST
      : TEMA_LIST.filter((t) => t.kategori === kategoriAktif);

  const kategoriTabs: Array<TemaKategori | "semua"> = [
    "semua",
    "floral",
    "modern",
    "klasik",
  ];

  return (
    <>
      <section className="border-b border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <h1 className="text-balance font-serif text-4xl font-semibold sm:text-5xl">
            Katalog Tema
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Pilih tema yang paling menggambarkan ceritamu. Semua tema bisa
            dikustomisasi dan diganti kapan saja.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* filter kategori — server-rendered via query param */}
        <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter kategori tema">
          {kategoriTabs.map((k) => {
            const aktif = kategoriAktif === k;
            const href = k === "semua" ? "/tema" : `/tema?kategori=${k}`;
            return (
              <Link
                key={k}
                href={href}
                aria-current={aktif ? "true" : undefined}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  aktif
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {k === "semua" ? "Semua" : KATEGORI_LABEL[k as TemaKategori]}
              </Link>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {filtered.length} tema ditemukan
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tema) => (
            <Link
              key={tema.slug}
              href={`/tema/${tema.slug}`}
              className="group overflow-hidden rounded-xl border bg-surface shadow-sm transition-shadow hover:shadow-md"
            >
              <div aria-hidden className="flex h-48 items-center justify-center bg-gradient-to-br from-secondary/40 to-accent/30">
                <span className="font-serif text-2xl font-semibold text-primary/80">
                  {tema.nama}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-semibold">{tema.nama}</h2>
                  {tema.premium && (
                    <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-xs font-medium text-accent">
                      Premium
                    </span>
                  )}
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {tema.deskripsi}
                </p>
                <span className="mt-3 inline-block rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                  {KATEGORI_LABEL[tema.kategori]}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">
            Belum ada tema di kategori ini.
          </p>
        )}

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/daftar">Buat Undangan dengan Tema Ini</Link>
          </Button>
        </div>
      </section>

      {/* komponen client (preview interaktif) dipasang terpisah, tidak mengganggu SSR */}
      <KatalogTema />
    </>
  );
}

export default function TemaPage({ searchParams }: TemaPageProps) {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-6xl px-4 py-20 text-center text-muted-foreground sm:px-6">
        Memuat katalog tema…
      </div>
    }>
      <DaftarTemaFetcher searchParams={searchParams} />
    </Suspense>
  );
}

async function DaftarTemaFetcher({ searchParams }: TemaPageProps) {
  const { kategori } = await searchParams;
  return <DaftarTema kategori={kategori} />;
}
