import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FAQ_LIST } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "FAQ — undanganyuk.com",
  description:
    "Pertanyaan yang sering diajukan tentang undangan digital undanganyuk.com.",
};

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border bg-surface px-4 py-1.5 text-sm text-muted-foreground">
            <MessageCircleQuestion className="size-4 text-accent" aria-hidden />
            Pusat Bantuan
          </span>
          <h1 className="mt-6 font-serif text-4xl font-semibold sm:text-5xl">
            Pertanyaan yang Sering Diajukan
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Tidak menemukan jawabanmu? Hubungi kami kapan saja.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        {/* details/summary — accordion native tanpa JS */}
        <div className="space-y-3">
          {FAQ_LIST.map((item, i) => (
            <details
              key={item.q}
              className="group rounded-xl border bg-surface shadow-sm"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="border-t border-border px-5 py-4 text-sm text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border bg-muted/50 p-8 text-center">
          <h2 className="font-serif text-xl font-semibold">Masih ada pertanyaan?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Tim kami siap membantu kamu membuat undangan terbaik.
          </p>
          <Button asChild className="mt-6">
            <Link href="/daftar">Mulai Gratis Sekarang</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
