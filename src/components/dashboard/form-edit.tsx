"use client";

import { useActionState } from "react";
import { updateInvitationAction, type FormState } from "@/app/(dashboard)/dashboard/actions";

export interface UndanganEdit {
  id: string;
  title: string;
  couple_a: string | null;
  couple_b: string | null;
  event_date: string | null;
  event_timezone: string;
  description: string | null;
  status: string;
}

/** Form edit undangan — prefill dari DB, update via Server Action owner-scoped. */
export function FormEdit({ undangan }: { undangan: UndanganEdit }) {
  const [state, formAction, pending] = useActionState<FormState | undefined, FormData>(
    updateInvitationAction,
    undefined,
  );

  const inputCls =
    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40";

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="id" value={undangan.id} />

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
          defaultValue={undangan.title}
          className={inputCls}
        />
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
            defaultValue={undangan.couple_a ?? ""}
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
            defaultValue={undangan.couple_b ?? ""}
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="eventDate" className="mb-1.5 block text-sm font-medium">
            Tanggal Acara
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            required
            defaultValue={undangan.event_date ?? ""}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="eventTimezone" className="mb-1.5 block text-sm font-medium">
            Zona Waktu
          </label>
          <select
            id="eventTimezone"
            name="eventTimezone"
            defaultValue={undangan.event_timezone}
            className={inputCls}
          >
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
          defaultValue={undangan.description ?? ""}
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
        {pending ? "Menyimpan…" : "Simpan Perubahan"}
      </button>
    </form>
  );
}
