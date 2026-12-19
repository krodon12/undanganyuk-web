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
    <main className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-primary">
            <Heart className="size-6 text-accent" aria-hidden />
            undanganyuk<span className="text-accent">.com</span>
          </Link>
          <h1 className="mt-6 font-serif text-2xl font-semibold">Buat akun gratis</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Mulai bikin undangan dalam hitungan menit
          </p>
        </div>

        <div className="rounded-2xl border bg-surface p-8 shadow-sm">
          <FormDaftar />

          <p className="mt-5 text-center text-xs text-muted-foreground">
            Dengan mendaftar, kamu menyetujui Syarat &amp; Ketentuan serta
            Kebijakan Privasi kami.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
            Masuk
          </Link>
        </p>
      </div>
    </main>
  );
}
