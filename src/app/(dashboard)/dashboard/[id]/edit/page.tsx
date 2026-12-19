import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "../../guard";
import { FormEdit, type UndanganEdit } from "@/components/dashboard/form-edit";

/** Data undangan utk edit — async, ter-Suspense (cacheComponents). */
async function EditContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();

  const supabase = await createClient();
  const { data: undangan } = await supabase
    .from("invitations")
    .select("id, title, couple_a, couple_b, event_date, event_timezone, description, status")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!undangan) notFound();

  return (
    <>
      <h1 className="font-serif text-2xl font-semibold">Edit Undangan</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Ubah data dasar undangan — status {undangan.status}.
      </p>
      <div className="mt-8 rounded-xl border bg-surface p-6">
        <FormEdit undangan={undangan as UndanganEdit} />
      </div>
    </>
  );
}

export default function EditUndanganPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  return (
    <div className="flex min-h-svh flex-col bg-muted/30">
      <div className="border-b bg-surface px-4 py-3">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Kembali ke Dashboard
        </Link>
      </div>
      <main className="mx-auto w-full max-w-lg flex-1 px-4 py-8 sm:py-12">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-muted/50" />}>
          <EditContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}
