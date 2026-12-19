"use client";

import { useActionState } from "react";
import { Mail, Lock, User } from "lucide-react";
import { daftarAction, type AuthState } from "@/app/(auth)/actions";

/**
 * Form daftar — Server Action + validasi server-side (auth Supabase).
 * `ponytail:` indikator kekuatan password dipindah ke validasi server; UI ringkas.
 */
export function FormDaftar() {
  const [state, formAction, pending] = useActionState<AuthState | undefined, FormData>(
    daftarAction,
    undefined,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="nama" className="mb-1.5 block text-sm font-medium">Nama Lengkap</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="nama"
            name="nama"
            type="text"
            required
            minLength={3}
            autoComplete="name"
            placeholder="Nama kamu"
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email-reg" className="mb-1.5 block text-sm font-medium">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="email-reg"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="nama@email.com"
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40"
          />
        </div>
      </div>

      <div>
        <label htmlFor="password-reg" className="mb-1.5 block text-sm font-medium">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="password-reg"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Minimal 8 karakter + angka"
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40"
          />
        </div>
      </div>

      {state?.error && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Memproses…" : "Daftar Gratis"}
      </button>
    </form>
  );
}
