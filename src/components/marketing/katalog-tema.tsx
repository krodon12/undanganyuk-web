"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { Tema } from "@/lib/mock-data";

/**
 * Preview interaktif katalog tema (client-side).
 * `ponytail:` preview fullscreen pakai iframe versi statis sederhana —
 * nanti diganti route /i/[slug] asli saat backend Phase 2 jalan.
 */
export function KatalogTema() {
  const [preview, setPreview] = useState<Tema | null>(null);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-16 text-center sm:px-6">
        <p className="text-xs text-muted-foreground">
          Klik kartu tema untuk membuka detail. Data katalog ini masih berupa
          demo — belum tersambung ke backend.
        </p>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview tema ${preview.nama}`}
          onClick={() => setPreview(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex h-64 items-center justify-center bg-gradient-to-br from-secondary/50 to-accent/40">
              <span className="font-serif text-3xl font-semibold text-primary/80">
                {preview.nama}
              </span>
              <button
                onClick={() => setPreview(null)}
                className="absolute right-4 top-4 rounded-full bg-surface/80 p-2 text-foreground hover:bg-surface"
                aria-label="Tutup preview"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="p-6">
              <h2 className="font-serif text-2xl font-semibold">{preview.nama}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{preview.deskripsi}</p>
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Kategori</dt>
                  <dd className="font-medium">{preview.kategori}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Tipe</dt>
                  <dd className="font-medium">{preview.premium ? "Premium" : "Gratis"}</dd>
                </div>
              </dl>
              <p className="mt-6 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
                Preview penuh undangan akan tersedia setelah integrasi backend
                (Phase 2). Untuk sekarang, ini adalah demo statis.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
