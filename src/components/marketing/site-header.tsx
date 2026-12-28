import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SiteHeaderProps {
  /** tampilkan CTA login/daftar (marketing) atau sembunyikan (dalam app) */
  showAuth?: boolean;
}

const NAV_LINKS = [
  { href: "/fitur", label: "Fitur" },
  { href: "/tema", label: "Tema" },
  { href: "/harga", label: "Harga" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader({ showAuth = true }: SiteHeaderProps) {
  return (
    <header className="glass-nav sticky top-0 z-40 border-0">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-serif text-lg font-semibold text-primary">
          <Heart className="size-5 text-accent" aria-hidden />
          undanganyuk<span className="text-accent">.com</span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {showAuth && (
          <div className="hidden items-center gap-2 md:flex">
            <Button asChild variant="glass" size="sm">
              <Link href="/login">Masuk</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/daftar">Daftar Gratis</Link>
            </Button>
          </div>
        )}

        {/* mobile nav: details/summary tanpa JS */}
        <details className="relative md:hidden">
          <summary
            className="glass flex size-9 cursor-pointer list-none items-center justify-center rounded-lg text-foreground [&::-webkit-details-marker]:hidden"
            aria-label="Buka menu navigasi"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </summary>
          <div className="glass-strong absolute right-0 top-11 w-56 max-w-[calc(100vw-2rem)] rounded-2xl p-2 shadow-xl">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-white/50"
              >
                {link.label}
              </Link>
            ))}
            <div className="my-1 border-t border-border" />
            {showAuth && (
              <div className="flex flex-col gap-1 p-1">
                <Button asChild variant="glass" size="sm">
                  <Link href="/login">Masuk</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/daftar">Daftar Gratis</Link>
                </Button>
              </div>
            )}
          </div>
        </details>
      </div>
    </header>
  );
}
