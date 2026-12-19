import type { Metadata } from "next";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PAKET_LIST } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Harga — undanganyuk.com",
  description:
    "Paket harga undangan digital: mulai gratis, Premium dan Business dengan sekali bayar, aktif selamanya.",
};

const perbandingan = [
  { fitur: "Jumlah undangan", gratis: "1 standar", premium: "1 premium", business: "2 premium" },
  { fitur: "Masa aktif", gratis: "14 hari", premium: "Selamanya", business: "Selamanya" },
  { fitur: "Kuota tamu", gratis: "Terbatas", premium: "Unlimited", business: "Unlimited" },
  { fitur: "Semua tema premium", gratis: false, premium: true, business: true },
  { fitur: "RSVP + QR code", gratis: false, premium: true, business: true },
  { fitur: "Galeri & musik", gratis: false, premium: true, business: true },
  { fitur: "Kado cashless", gratis: false, premium: true, business: true },
  { fitur: "Open registration (mitra)", gratis: false, premium: false, business: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="mx-auto size-4 text-primary" aria-label="Ya" />
    ) : (
      <span className="text-muted-foreground/50" aria-label="Tidak">—</span>
    );
  }
  return <span>{value}</span>;
}

export default function HargaPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border bg-surface px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="size-4 text-accent" aria-hidden />
            Sekali bayar, selamanya aktif
          </span>
          <h1 className="mt-6 font-serif text-4xl font-semibold sm:text-5xl">
            Harga transparan tanpa biaya tersembunyi
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Mulai gratis, upgrade saat kamu siap. Tidak ada biaya bulanan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {PAKET_LIST.map((paket) => (
            <div
              key={paket.nama}
              className={`relative flex flex-col rounded-2xl border bg-surface p-8 shadow-sm ${
                paket.populer
                  ? "card-premium border-accent/70 bg-gradient-to-b from-accent/10 via-transparent to-accent/5 ring-1 ring-accent/40"
                  : ""
              }`}
            >
              {paket.populer && (
                <span className="badge-twinkle absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent to-[#d9a897] px-4 py-1.5 text-xs font-semibold text-white shadow-md">
                  ✨ Paling Favorit
                </span>
              )}
              <h2 className="font-semibold">{paket.nama}</h2>
              <p className="mt-3">
                {paket.hargaCoret && (
                  <span className="mr-2 text-sm text-muted-foreground line-through">
                    {paket.hargaCoret}
                  </span>
                )}
                <span className="font-serif text-4xl font-semibold text-primary">
                  {paket.harga}
                </span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {paket.fitur.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-8"
                variant={paket.populer ? "default" : "outline"}
              >
                <Link href="/daftar">{paket.cta}</Link>
              </Button>
            </div>
          ))}
        </div>

        {/* tabel perbandingan */}
        <div className="mt-20 overflow-x-auto rounded-xl border bg-surface">
          <table className="w-full min-w-[640px] text-sm">
            <caption className="sr-only">Perbandingan fitur antar paket</caption>
            <thead>
              <tr className="border-b border-border text-left">
                <th className="p-4 font-semibold">Fitur</th>
                <th className="p-4 text-center font-semibold">Gratis</th>
                <th className="p-4 text-center font-semibold">Premium</th>
                <th className="p-4 text-center font-semibold">Business</th>
              </tr>
            </thead>
            <tbody>
              {perbandingan.map((row) => (
                <tr key={row.fitur} className="border-b border-border last:border-0">
                  <td className="p-4 font-medium">{row.fitur}</td>
                  <td className="p-4 text-center text-muted-foreground"><Cell value={row.gratis} /></td>
                  <td className="p-4 text-center text-muted-foreground"><Cell value={row.premium} /></td>
                  <td className="p-4 text-center text-muted-foreground"><Cell value={row.business} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Halaman harga masih demo UI — pembayaran & checkout aktif di Phase 7.
        </p>
      </section>
    </>
  );
}
