import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { FormLogin } from "@/components/auth/form-login";

export const metadata: Metadata = {
  title: "Masuk — undanganyuk.com",
  description: "Masuk ke akun undanganyuk.com kamu.",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-muted/40 px-4 py-12">
      <div aria-hidden className="pointer-events-none absolute -top-20 -left-20 size-96 rounded-full bg-secondary/18 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-20 size-[26rem] rounded-full bg-accent/18 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-primary">
            <Heart className="size-6 text-accent" aria-hidden />
            undanganyuk<span className="text-accent">.com</span>
          </Link>
          <h1 className="mt-6 font-serif text-2xl font-semibold">Selamat datang kembali</h1>
          <p className="mt-2 text-sm text-foreground">
            Masuk untuk mengelola undanganmu
          </p>
        </div>

        <div className="glass-strong rounded-2xl p-8">
          <FormLogin />

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-foreground">atau</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* tombol Google — UI dulu, OAuth aktif di Phase 2 */}
          <button
            type="button"
            disabled
            title="Login Google aktif setelah integrasi backend (Phase 2)"
            className="flex w-full items-center justify-center gap-3 rounded-lg border bg-surface px-4 py-2.5 text-sm font-medium text-foreground opacity-60"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/>
              <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52Z"/>
            </svg>
            Lanjutkan dengan Google
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-foreground">
          Belum punya akun?{" "}
          <Link href="/daftar" className="font-medium text-primary underline-offset-4 hover:underline">
            Daftar gratis
          </Link>
        </p>
      </div>
    </main>
  );
}
