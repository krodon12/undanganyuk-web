import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "undanganyuk.com — Undangan Digital Modern & Elegan",
};

const highlights = [
  { value: "Undangan", label: "Satu editor untuk semua tema" },
  { value: "RSVP", label: "Kelola kehadiran tamu real-time" },
  { value: "Kado", label: "Terima hadiah secara cashless" },
];

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-10 px-6 py-24 text-center">
      <div className="flex flex-col items-center gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border bg-surface px-4 py-1.5 text-sm text-muted-foreground">
          <Heart className="size-4 text-accent" aria-hidden />
          Segera hadir
        </span>
        <h1 className="max-w-3xl text-balance font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Undangan digital modern &amp; elegan, siap dibagikan dalam hitungan
          menit
        </h1>
        <p className="max-w-2xl text-pretty text-muted-foreground sm:text-lg">
          undanganyuk.com membantu kamu membuat, mengedit, dan membagikan
          undangan digital — lengkap dengan RSVP, galeri, dan kado cashless.
        </p>
      </div>

      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.value}
            className="rounded-xl border bg-surface p-6 text-left shadow-sm"
          >
            <p className="font-serif text-2xl font-semibold text-primary">
              {item.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/daftar">Buat Undangan Gratis</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/harga">Lihat Paket Harga</Link>
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Phase 0 — fondasi project. Halaman marketing lengkap hadir pada Phase 1.
      </p>
    </main>
  );
}
