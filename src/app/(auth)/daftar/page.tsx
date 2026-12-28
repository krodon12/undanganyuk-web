import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { FormDaftar } from "@/components/auth/form-daftar";

export const metadata: Metadata = {
  title: "Daftar — undanganyuk.com",
  description: "Buat akun undanganyuk.com gratis dan mulai bikin undangan digitalmu.",
};

export default function DaftarPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-muted/40 px-4 py-12">
      <div aria-hidden className="pointer-events-none absolute -top-20 -right-20 size-96 rounded-full bg-accent/18 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-20 size-[26rem] rounded-full bg-secondary/18 blur-3xl" />
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-primary">
            <Heart className="size-6 text-accent" aria-hidden />
            undanganyuk<span className="text-accent">.com</span>
          </Link>
          <h1 className="mt-6 font-serif text-2xl font-semibold">Buat akun gratis</h1>
          <p className="mt-2 text-sm text-foreground">
            Mulai bikin undangan dalam hitungan menit
          </p>
        </div>

        <div className="glass-strong rounded-2xl p-8">
          <FormDaftar />

          <p className="mt-5 text-center text-xs text-foreground">
            Dengan mendaftar, kamu menyetujui Syarat &amp; Ketentuan serta
            Kebijakan Privasi kami.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-foreground">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
            Masuk
          </Link>
        </p>
      </div>
    </main>
  );
}
