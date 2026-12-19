"use client";

import { useActionState } from "react";
import { createInvitationAction, type FormState } from "@/app/(dashboard)/dashboard/actions";

/**
 * Form buat undangan — validasi server-side via Zod (invitationCreateSchema).
 * `ponytail:` pemilihan tema dipindah ke editor (fase berikutnya); form ini data dasar saja.
 */
export function FormBaru() {
  const [state, formAction, pending] = useActionState<FormState | undefined, FormData>(
    createInvitationAction,
    undefined,
  );

  const inputCls =
    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40";

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="title" className="mb-1.5 block text-sm font-medium">
          Judul Undangan
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          minLength={3}
          maxLength={80}
          placeholder="Pernikahan Rizky & Anisa"
          className={inputCls}
        />
        <p className="mt-1 text-xs text-muted-foreground">Muncul sebagai nama undangan di dashboard.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="coupleA" className="mb-1.5 block text-sm font-medium">
            Mempelai 1
          </label>
          <input
            id="coupleA"
            name="coupleA"
            type="text"
            required
            minLength={2}
            maxLength={50}
            placeholder="Rizky"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="coupleB" className="mb-1.5 block text-sm font-medium">
            Mempelai 2
          </label>
          <input
            id="coupleB"
            name="coupleB"
            type="text"
            required
            minLength={2}
            maxLength={50}
            placeholder="Anisa"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="eventDate" className="mb-1.5 block text-sm font-medium">
            Tanggal Acara
          </label>
          <input id="eventDate" name="eventDate" type="date" required className={inputCls} />
        </div>
        <div>
          <label htmlFor="eventTimezone" className="mb-1.5 block text-sm font-medium">
            Zona Waktu
          </label>
          <select id="eventTimezone" name="eventTimezone" defaultValue="Asia/Jakarta" className={inputCls}>
            <option value="Asia/Jakarta">WIB — Jakarta</option>
            <option value="Asia/Makassar">WITA — Makassar</option>
            <option value="Asia/Jayapura">WIT — Jayapura</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium">
          Deskripsi <span className="text-muted-foreground">(opsional)</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          maxLength={500}
          placeholder="Ceritakan singkat acara pernikahanmu…"
          className={inputCls}
        />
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
        {pending ? "Membuat…" : "Buat Undangan"}
      </button>
    </form>
  );
}
