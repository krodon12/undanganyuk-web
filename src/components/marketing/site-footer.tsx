import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-lg font-semibold text-primary">
              undanganyuk<span className="text-accent">.com</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Platform undangan digital untuk pernikahan dan acara spesialmu.
              Dibuat dengan cinta di Indonesia.
            </p>
          </div>

          <nav aria-label="Produk">
            <h2 className="text-sm font-semibold text-foreground">Produk</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link className="hover:text-foreground" href="/tema">Katalog Tema</Link></li>
              <li><Link className="hover:text-foreground" href="/harga">Harga &amp; Paket</Link></li>
              <li><Link className="hover:text-foreground" href="/fitur">Fitur</Link></li>
            </ul>
          </nav>

          <nav aria-label="Bantuan">
            <h2 className="text-sm font-semibold text-foreground">Bantuan</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link className="hover:text-foreground" href="/faq">FAQ</Link></li>
              <li><Link className="hover:text-foreground" href="/login">Masuk</Link></li>
              <li><Link className="hover:text-foreground" href="/daftar">Daftar</Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Catatan</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Situs ini dalam tahap pengembangan aktif. Beberapa halaman masih
              berupa demo tanpa backend.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © 2026 undanganyuk.com — Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}
