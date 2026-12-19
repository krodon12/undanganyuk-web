import type { Metadata } from "next";
import Link from "next/link";
import { Heart, MailPlus, Users, Settings, LogOut, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_DASHBOARD } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Dashboard — undanganyuk.com",
};

const undanganMock = [
  {
    nama: "Andi & Sari",
    tema: "Floral Elegance",
    slug: "andi-sari",
    status: "Published",
    tamu: 128,
    rsvp: 64,
  },
  {
    nama: "Budi & Rina",
    tema: "Minimal Sage",
    slug: "budi-rina",
    status: "Draft",
    tamu: 0,
    rsvp: 0,
  },
];

const statusStyle: Record<string, string> = {
  Published: "bg-secondary/40 text-primary",
  Draft: "bg-muted text-muted-foreground",
};

export default function DashboardPage() {
  return (
    <div className="flex min-h-svh bg-muted/30">
      {/* sidebar desktop */}
      <aside className="hidden w-64 flex-col border-r bg-surface p-4 md:flex">
        <Link href="/" className="flex items-center gap-2 px-2 py-3 font-serif text-lg font-semibold text-primary">
          <Heart className="size-5 text-accent" aria-hidden />
          undanganyuk<span className="text-accent">.com</span>
        </Link>
        <nav aria-label="Menu dashboard" className="mt-6 flex-1 space-y-1">
          {NAV_DASHBOARD.map((item) => {
            const Icon = item.icon === "undangan" ? MailPlus : item.icon === "tamu" ? Users : Settings;
            const aktif = item.label === "Undangan Saya";
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={aktif ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  aktif
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="size-4" aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border pt-4">
          <div className="flex items-center gap-3 px-2">
            <div className="flex size-9 items-center justify-center rounded-full bg-secondary/40 text-sm font-semibold text-primary">
              AS
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Andi Saputra</p>
              <p className="truncate text-xs text-muted-foreground">Paket Gratis</p>
            </div>
          </div>
          <button
            className="mt-3 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            title="Logout demo — backend menyusul"
          >
            <LogOut className="size-4" aria-hidden />
            Keluar
          </button>
        </div>
      </aside>

      <div className="flex-1">
        {/* topbar mobile */}
        <div className="flex items-center justify-between border-b bg-surface px-4 py-3 md:hidden">
          <Link href="/" className="font-serif font-semibold text-primary">
            undanganyuk<span className="text-accent">.com</span>
          </Link>
          <details className="relative">
            <summary className="flex size-9 cursor-pointer list-none items-center justify-center rounded-md border [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="absolute right-4 top-12 w-48 rounded-xl border bg-surface p-2 shadow-lg">
              {NAV_DASHBOARD.map((item) => (
                <Link key={item.label} href={item.href} className="block rounded-md px-3 py-2 text-sm hover:bg-muted">
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>

        <main className="mx-auto max-w-5xl p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-serif text-2xl font-semibold">Undangan Saya</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Kelola semua undangan digitalmu dari satu tempat.
              </p>
            </div>
            <Button asChild>
              <Link href="/dashboard/baru">
                <Plus className="size-4" aria-hidden />
                Buat Undangan
              </Link>
            </Button>
          </div>

          {/* kartu statistik */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Total Undangan", value: "2" },
              { label: "Total Tamu", value: "128" },
              { label: "RSVP Masuk", value: "64" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border bg-surface p-5">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="mt-1 font-serif text-3xl font-semibold text-primary">{s.value}</p>
              </div>
            ))}
          </div>

          {/* daftar undangan */}
          <div className="mt-8 space-y-4">
            {undanganMock.map((u) => (
              <div
                key={u.slug}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-surface p-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold">{u.nama}</h2>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs ${statusStyle[u.status]}`}>
                      {u.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tema: {u.tema} · {u.tamu} tamu · {u.rsvp} RSVP
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/i/${u.slug}`}>Preview</Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link href={`/editor/${u.slug}`}>Edit</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* empty state hint (jika belum ada undangan) */}
          <div className="mt-12 rounded-xl border border-dashed p-10 text-center">
            <p className="text-sm text-muted-foreground">
              Data di halaman ini masih <strong>mock/demo</strong> — belum
              tersambung ke backend. State kosong (empty) akan tampil untuk akun
              baru di Phase 2.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
