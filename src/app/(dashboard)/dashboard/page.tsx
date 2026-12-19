import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/app/(auth)/actions";
import { DashboardData, DashboardSidebar } from "./dashboard-data";

export const metadata: Metadata = {
  title: "Dashboard — undanganyuk.com",
};

/** Shell statis + data user dalam Suspense (cacheComponents-compatible). */
export default function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  return (
    <div className="flex min-h-svh bg-muted/30">
      <Suspense fallback={<SidebarFallback />}>
        <DashboardSidebar />
      </Suspense>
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
              <Link href="/dashboard" className="block rounded-md px-3 py-2 text-sm hover:bg-muted">Undangan Saya</Link>
              <form action={logoutAction}>
                <button type="submit" className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted">
                  Keluar
                </button>
              </form>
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

          <Suspense fallback={<ListFallback />}>
            <DashboardData searchParams={searchParams} />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

function SidebarFallback() {
  return (
    <aside className="hidden w-64 flex-col border-r bg-surface p-4 md:flex" aria-hidden>
      <Link href="/" className="flex items-center gap-2 px-2 py-3 font-serif text-lg font-semibold text-primary">
        <Heart className="size-5 text-accent" aria-hidden />
        undanganyuk<span className="text-accent">.com</span>
      </Link>
      <div className="mt-6 flex-1 space-y-1 opacity-50">
        <div className="h-10 rounded-lg bg-muted" />
        <div className="h-10 rounded-lg bg-muted" />
        <div className="h-10 rounded-lg bg-muted" />
      </div>
    </aside>
  );
}

function ListFallback() {
  return (
    <div className="mt-8 space-y-4" aria-busy="true">
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl border bg-muted/50" />
        ))}
      </div>
      <div className="h-20 animate-pulse rounded-xl border bg-muted/50" />
      <div className="h-20 animate-pulse rounded-xl border bg-muted/50" />
    </div>
  );
}

