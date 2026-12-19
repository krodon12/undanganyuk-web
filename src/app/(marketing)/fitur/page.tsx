import type { Metadata } from "next";
import { Check, Sparkles, Palette, QrCode, Gift, Heart, Users, PencilRuler } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fitur — undanganyuk.com",
  description:
    "Semua fitur undangan digital undanganyuk.com: editor drag & drop, RSVP, personalisasi tamu, kado cashless, galeri, dan lainnya.",
};

const fiturDetail = [
  {
    icon: PencilRuler,
    judul: "Editor Drag & Drop",
    deskripsi:
      "Ubah teks, foto, dan detail acara langsung dari browser — tanpa perlu skill desain. Perubahan tersimpan otomatis dan langsung terlihat di preview real-time.",
    poin: ["Preview real-time", "Autosave", "Upload foto & video", "Urutan section fleksibel"],
  },
  {
    icon: Users,
    judul: "Manajemen Tamu",
    deskripsi:
      "Impor daftar tamu, kelompokkan berdasarkan acara, dan pantau status buka undangan dari dashboard. Setiap tamu mendapat link personal.",
    poin: ["Import Excel / CSV", "Kelompok per acara", "Status undangan terbaca", "Link personal per tamu"],
  },
  {
    icon: QrCode,
    judul: "RSVP + QR Code",
    deskripsi:
      "Tamu konfirmasi kehadiran lewat form yang mudah, hasilnya masuk dashboard real-time. QR unik per tamu untuk check-in di hari-H.",
    poin: ["Form RSVP custom", "Dashboard real-time", "QR check-in", "Ekspor daftar hadir"],
  },
  {
    icon: Gift,
    judul: "Kado Cashless",
    deskripsi:
      "Terima hadiah berupa transfer langsung ke rekeningmu. Tanpa amplop, tanpa repot — tamu bisa kirim kado dengan aman lewat undangan.",
    poin: ["Multi rekening / e-wallet", "Salin nomor otomatis", "Pesan terima kasih custom", "Aman & privat"],
  },
  {
    icon: Palette,
    judul: "Tema Premium",
    deskripsi:
      "Puluhan tema dirancang oleh desainer profesional. Ganti tema kapan saja tanpa kehilangan konten undangan.",
    poin: ["Katalog tema berkala", "Ganti tema tanpa reset", "Kustomisasi warna & font", "Mode malam / terang"],
  },
  {
    icon: Heart,
    judul: "Galeri & Musik Latar",
    deskripsi:
      "Tampilkan prewedding, video kenangan, dan musik latar favorit kalian. Undangan jadi lebih hidup dan personal.",
    poin: ["Galeri foto unlimited", "Video YouTube embed", "Musik latar custom", "Slider otomatis"],
  },
];

const fiturBonus = [
  "Countdown menuju hari-H",
  "Google Maps & kalender",
  "Amplop digital",
  "Live streaming link",
  "Instagram & hashtag",
  "Cerita pasangan",
  "Wedding party (pampa & bestie)",
  "Ucapan & doa tamu",
];

export default function FiturPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border bg-surface px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="size-4 text-accent" aria-hidden />
            Fitur Lengkap
          </span>
          <h1 className="mx-auto mt-6 max-w-2xl text-balance font-serif text-4xl font-semibold sm:text-5xl">
            Semua fitur untuk undangan yang berkesan
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Dirancang supaya kamu fokus ke momen bahagia, bukan urusan teknis.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {fiturDetail.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.judul} className="flex flex-col rounded-xl border bg-surface p-6 shadow-sm">
                <div className="flex size-11 items-center justify-center rounded-lg bg-secondary/30 text-primary">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h2 className="mt-4 text-lg font-semibold">{f.judul}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{f.deskripsi}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {f.poin.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-muted/50">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
            Plus fitur bonus di setiap undangan
          </h2>
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
            {fiturBonus.map((b) => (
              <span
                key={b}
                className="rounded-full border bg-surface px-4 py-2 text-sm text-foreground"
              >
                {b}
              </span>
            ))}
          </div>
          <Button asChild size="lg" className="mt-10">
            <Link href="/daftar">Coba Sekarang — Gratis</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
