import Link from "next/link";
import { Heart, MailPlus, Users, Settings, LogOut, Plus, FileText, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "@/app/(auth)/actions";
import {
  deleteInvitationAction,
  setStatusAction,
} from "./actions";
import { requireUser } from "./guard";

export const statusStyle: Record<string, string> = {
  published: "bg-secondary/40 text-primary",
  draft: "bg-muted text-muted-foreground",
  archived: "bg-destructive/10 text-destructive",
};

export const statusLabel: Record<string, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

/** Sidebar dengan data user — async, di-render dalam Suspense. */
export async function DashboardSidebar() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const initial = (profile?.full_name ?? user.email ?? "U")
    .split(" ")
    .map((s: string) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <aside className="hidden w-64 flex-col border-r bg-surface p-4 md:flex">
      <Link href="/" className="flex items-center gap-2 px-2 py-3 font-serif text-lg font-semibold text-primary">
        <Heart className="size-5 text-accent" aria-hidden />
        undanganyuk<span className="text-accent">.com</span>
      </Link>
      <nav aria-label="Menu dashboard" className="mt-6 flex-1 space-y-1">
        {[
          { label: "Undangan Saya", href: "/dashboard", icon: MailPlus, aktif: true },
          { label: "Tamu & RSVP", href: "#", icon: Users, aktif: false },
          { label: "Pengaturan", href: "#", icon: Settings, aktif: false },
        ].map(({ label, href, icon: Icon, aktif }) => (
          <Link
            key={label}
            href={href}
            aria-current={aktif ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              aktif
                ? "bg-primary/10 font-medium text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-border pt-4">
        <div className="flex items-center gap-3 px-2">
          <div className="flex size-9 items-center justify-center rounded-full bg-secondary/40 text-sm font-semibold text-primary">
            {initial}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{profile?.full_name ?? user.email}</p>
            <p className="truncate text-xs text-muted-foreground">Paket Gratis</p>
          </div>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="mt-3 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut className="size-4" aria-hidden />
            Keluar
          </button>
        </form>
      </div>
    </aside>
  );
}

const PAGE_SIZE = 10;

const FEEDBACK: Record<string, string> = {
  created: "Undangan berhasil dibuat",
  updated: "Perubahan tersimpan",
  deleted: "Undangan dihapus",
  id: "ID undangan tidak valid",
  status: "Status tidak valid",
};

/** Statistik + daftar undangan user — async, di-render dalam Suspense. */
export async function DashboardData({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const user = await requireUser();
  const supabase = await createClient();
  const sp = await searchParams;

  const filter = ["draft", "published", "archived"].includes(sp.status ?? "")
    ? sp.status
    : undefined;
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);

  const { data: undangan, error, count } = await supabase
    .from("invitations")
    .select("id, slug, title, couple_a, couple_b, event_date, status", { count: "exact" })
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const published = undangan?.filter((u) => u.status === "published").length ?? 0;
  const draft = undangan?.filter((u) => u.status === "draft").length ?? 0;

  const feedbackMsg = sp.created || sp.updated || sp.deleted || sp.error;
  const feedbackKey = sp.created ? "created" : sp.updated ? "updated" : sp.deleted ? "deleted" : sp.error ?? "";

  return (
    <>
      {/* feedback banner */}
      {feedbackMsg && (
        <p
          role="status"
          className={`mt-4 rounded-lg px-4 py-2.5 text-sm ${
            sp.error
              ? "bg-destructive/10 text-destructive"
              : "bg-secondary/30 text-primary"
          }`}
        >
          {FEEDBACK[feedbackKey] ?? feedbackMsg}
        </p>
      )}

      {/* filter status */}
      <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter status">
        {[
          { label: "Semua", val: undefined },
          { label: "Draft", val: "draft" },
          { label: "Published", val: "published" },
          { label: "Archived", val: "archived" },
        ].map(({ label, val }) => {
          const qs = new URLSearchParams();
          if (val) qs.set("status", val);
          const href = `/dashboard${qs.size ? `?${qs}` : ""}`;
          const aktif = (filter ?? undefined) === val;
          return (
            <Link
              key={label}
              href={href}
              aria-current={aktif ? "true" : undefined}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                aktif
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>

      {/* kartu statistik */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Undangan", value: String(total) },
          { label: "Published", value: String(published) },
          { label: "Draft", value: String(draft) },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border bg-surface p-5">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-1 font-serif text-3xl font-semibold text-primary">{s.value}</p>
          </div>
        ))}
      </div>

      {/* daftar undangan */}
      <div className="mt-8 space-y-4">
        {error && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
            Gagal memuat undangan. Coba muat ulang halaman.
          </p>
        )}
        {undangan?.map((u) => (
          <div
            key={u.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-surface p-5"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold">{u.title}</h2>
                <span className={`rounded-full px-2.5 py-0.5 text-xs ${statusStyle[u.status]}`}>
                  {statusLabel[u.status]}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {u.couple_a} & {u.couple_b}
                {u.event_date ? ` · ${u.event_date}` : ""} · /i/{u.slug}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {u.status === "draft" && (
                <form action={setStatusAction}>
                  <input type="hidden" name="id" value={u.id} />
                  <input type="hidden" name="status" value="published" />
                  <button type="submit" className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                    Publish
                  </button>
                </form>
              )}
              {u.status === "published" && (
                <form action={setStatusAction}>
                  <input type="hidden" name="id" value={u.id} />
                  <input type="hidden" name="status" value="archived" />
                  <button type="submit" className="flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm hover:bg-muted" title="Arsipkan">
                    <Archive className="size-3.5" aria-hidden />
                    Arsipkan
                  </button>
                </form>
              )}
              <Button asChild variant="outline" size="sm">
                <Link href={`/editor/${u.id}`}>Editor</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={`/dashboard/${u.id}/edit`}>Data</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={`/i/${u.slug}`}>Preview</Link>
              </Button>
              <form action={deleteInvitationAction}>
                <input type="hidden" name="id" value={u.id} />
                <button type="submit" className="rounded-md border border-destructive/40 px-3 py-1.5 text-sm text-destructive hover:bg-destructive/10">
                  Hapus
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>

      {/* pagination */}
      {totalPages > 1 && (
        <nav aria-label="Navigasi halaman" className="mt-6 flex items-center justify-center gap-2">
          {page > 1 && (
            <Link
              href={`/dashboard?${new URLSearchParams({ ...(filter ? { status: filter } : {}), page: String(page - 1) })}`}
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
            >
              Sebelumnya
            </Link>
          )}
          <span className="text-sm text-muted-foreground">
            Halaman {page} dari {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/dashboard?${new URLSearchParams({ ...(filter ? { status: filter } : {}), page: String(page + 1) })}`}
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
            >
              Berikutnya
            </Link>
          )}
        </nav>
      )}

      {/* empty state */}
      {!error && total === 0 && (
        <div className="mt-12 rounded-xl border border-dashed p-10 text-center">
          <FileText className="mx-auto size-10 text-muted-foreground/50" aria-hidden />
          <p className="mt-4 font-medium">Belum ada undangan</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Buat undangan pertamamu — gratis, 2 menit jadi.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <Link href="/dashboard/baru">
              <Plus className="size-4" aria-hidden />
              Buat Undangan
            </Link>
          </Button>
        </div>
      )}
    </>
  );
}
