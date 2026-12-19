"use client";

import { useState } from "react";
import { Smartphone, Monitor } from "lucide-react";
import type { Tema } from "@/lib/mock-data";

/**
 * Preview tema dengan toggle mobile/desktop.
 * `ponytail:` frame HP/desktop hanya wrapper visual; konten undangan asli
 * (route /i/[slug]) baru ada di Phase 2.
 */
export function PreviewTema({ tema }: { tema: Tema }) {
  const [mode, setMode] = useState<"mobile" | "desktop">("mobile");

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setMode("mobile")}
          aria-pressed={mode === "mobile"}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
            mode === "mobile"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-surface text-muted-foreground hover:text-foreground"
          }`}
        >
          <Smartphone className="size-4" aria-hidden />
          Mobile
        </button>
        <button
          onClick={() => setMode("desktop")}
          aria-pressed={mode === "desktop"}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
            mode === "desktop"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-surface text-muted-foreground hover:text-foreground"
          }`}
        >
          <Monitor className="size-4" aria-hidden />
          Desktop
        </button>
      </div>

      {/* mock frame */}
      {mode === "mobile" ? (
        <div className="mx-auto w-72 overflow-hidden rounded-[2.5rem] border-8 border-neutral-800 bg-surface shadow-2xl">
          <TemaScreen tema={tema} tinggi="h-[480px]" />
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border-8 border-neutral-800 bg-surface shadow-2xl">
          <div className="flex h-7 items-center gap-1.5 bg-neutral-800 px-3">
            <span className="size-2.5 rounded-full bg-red-400" />
            <span className="size-2.5 rounded-full bg-yellow-400" />
            <span className="size-2.5 rounded-full bg-green-400" />
          </div>
          <TemaScreen tema={tema} tinggi="h-[400px]" />
        </div>
      )}
    </div>
  );
}

function TemaScreen({ tema, tinggi }: { tema: Tema; tinggi: string }) {
  return (
    <div className={`${tinggi} overflow-hidden`}>
      {/* hero mock */}
      <div className="flex h-3/5 flex-col items-center justify-center bg-gradient-to-b from-secondary/50 to-accent/30 p-6 text-center">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          The Wedding of
        </p>
        <p className="mt-3 font-serif text-2xl font-semibold text-primary">
          Andi &amp; Sari
        </p>
        <p className="mt-2 text-xs text-muted-foreground">06 . 06 . 2027</p>
      </div>
      <div className="space-y-2 p-4 text-center">
        <p className="text-xs text-muted-foreground">
          Kepada Yth. Bapak/Ibu/Saudara/i
        </p>
        <p className="font-medium">Tamu Undangan</p>
        <p className="text-xs text-muted-foreground">
          Tema demo: {tema.nama} — konten asli menyusul di Phase 2
        </p>
        <div className="mx-auto mt-3 rounded-full bg-primary px-6 py-2 text-xs font-medium text-primary-foreground">
          Buka Undangan
        </div>
      </div>
    </div>
  );
}
