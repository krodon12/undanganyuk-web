import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Sparkles, Users, Gift, QrCode, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  TEMA_LIST,
  PAKET_LIST,
  FITUR_LIST,
  KATEGORI_LABEL,
} from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "undanganyuk.com — Undangan Digital Modern & Elegan",
  description:
    "Buat, edit, dan bagikan undangan pernikahan digital dalam hitungan menit — lengkap dengan RSVP, galeri, musik, dan kado cashless.",
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(154,171,145,0.18),transparent)]"
        />
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border bg-surface px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="size-4 text-accent" aria-hidden />
            Undangan digital premium, sekali bayar
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-balance font-serif text-4xl font-semibold tracking-tight sm:text-6xl">
            Undangan digital elegan untuk hari bahagiamu
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-muted-foreground sm:text-lg">
            Buat, edit, dan bagikan undangan pernikahan digital dalam hitungan
            menit — lengkap dengan RSVP, galeri, musik, dan kado cashless.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="h-12 px-8 text-base">
              <Link href="/daftar">
                <Heart className="size-5" aria-hidden />
                Buat Undangan Gratis
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base">
              <Link href="/tema">Lihat Katalog Tema</Link>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Tanpa kartu kredit · Aktif dalam hitungan menit
          </p>
        </div>
      </section>

      {/* STATS */}
      <section aria-label="Statistik" className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 text-center sm:grid-cols-3 sm:px-6">
          <div>
            <p className="font-serif text-3xl font-semibold text-primary">50K+</p>
            <p className="mt-1 text-sm text-muted-foreground">Undangan dibuat</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold text-primary">1,2 Jt+</p>
            <p className="mt-1 text-sm text-muted-foreground">Tamu terlayani</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold text-primary">4,9/5</p>
            <p className="mt-1 text-sm text-muted-foreground">Rating kepuasan</p>
          </div>
        </div>
      </section>

      {/* FITUR */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" id="fitur">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Semua yang kamu butuhkan, satu tempat
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Bukan cuma undangan — kelola tamu, RSVP, kado, sampai momen hari-H
            dari satu dashboard.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FITUR_LIST.map((f, i) => {
            const icons = [Palette, Users, QrCode, Gift, Heart, Sparkles];
            const Icon = icons[i % icons.length];
            return (
              <div
                key={f.judul}
                className="group rounded-xl border bg-surface p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex size-11 items-center justify-center rounded-lg bg-secondary/30 text-primary transition-colors group-hover:bg-secondary/50">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-semibold">{f.judul}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.deskripsi}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          <Link href="/fitur" className="underline underline-offset-4 hover:text-foreground">
            Lihat semua fitur →
          </Link>
        </p>
      </section>

      {/* TEMA PREVIEW */}
      <section className="border-y border-border bg-muted/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
                Tema pilihan untuk setiap gaya
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Dari floral yang romantis sampai klasik yang megah — semuanya
                bisa diganti tanpa kehilangan konten.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/tema">Lihat Semua Tema</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEMA_LIST.slice(0, 3).map((tema) => (
              <Link
                key={tema.slug}
                href={`/tema/${tema.slug}`}
                className="group overflow-hidden rounded-xl border bg-surface shadow-sm transition-shadow hover:shadow-md"
              >
                <div
                  aria-hidden
                  className="flex h-44 items-center justify-center bg-gradient-to-br from-secondary/40 to-accent/30"
                >
                  <span className="font-serif text-2xl font-semibold text-primary/80">
                    {tema.nama}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold">{tema.nama}</h3>
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                      {KATEGORI_LABEL[tema.kategori]}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {tema.deskripsi}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HARGA RINGKAS */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" id="harga">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Harga jujur, sekali bayar
          </h2>
          <p className="mt-4 text-muted-foreground">
            Mulai gratis. Upgrade kapan saja tanpa biaya tersembunyi.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
          {PAKET_LIST.map((paket) => (
            <div
              key={paket.nama}
              className={`relative rounded-xl border bg-surface p-6 shadow-sm ${
                paket.populer ? "border-primary ring-1 ring-primary" : ""
              }`}
            >
              {paket.populer && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Paling Favorit
                </span>
              )}
              <h3 className="font-semibold">{paket.nama}</h3>
              <p className="mt-2">
                {paket.hargaCoret && (
                  <span className="mr-2 text-sm text-muted-foreground line-through">
                    {paket.hargaCoret}
                  </span>
                )}
                <span className="font-serif text-3xl font-semibold text-primary">
                  {paket.harga}
                </span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {paket.fitur.slice(0, 4).map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-primary" aria-hidden>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-6 w-full" variant={paket.populer ? "default" : "outline"}>
                <Link href="/harga">{paket.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA AKHIR */}
      <section className="bg-primary">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-serif text-3xl font-semibold text-primary-foreground sm:text-4xl">
            Siap bikin undangan impianmu?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Ribuan pasangan sudah membagikan momen bahagia lewat undanganyuk.com.
            Sekarang giliranmu.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8 h-12 px-8 text-base">
            <Link href="/daftar">Mulai Sekarang — Gratis</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
