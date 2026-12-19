import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { parseContent, defaultContent } from "@/lib/invitation-content";
import { getTemplate, TEMPLATES } from "@/lib/templates";
import { EditorClient, type EditorData } from "./editor-client";

/** Data editor — async, ter-Suspense (cacheComponents). */
async function EditorContent({ id }: { id: string }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) notFound();

  const { data: undangan } = await supabase
    .from("invitations")
    .select("id, slug, title, couple_a, couple_b, event_date, event_timezone, status, theme_slug, content, user_id")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!undangan) notFound();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  const data: EditorData = {
    id: undangan.id,
    slug: undangan.slug,
    title: undangan.title,
    coupleA: undangan.couple_a,
    coupleB: undangan.couple_b,
    eventDate: undangan.event_date,
    status: undangan.status,
    plan: profile?.plan ?? "free",
    themeSlug: getTemplate(undangan.theme_slug).slug,
    content: parseContent(undangan.content),
    allTemplates: TEMPLATES.map((t) => ({
      slug: t.slug,
      nama: t.nama,
      premium: t.premium,
      palette: t.palette,
      kategori: t.kategori,
    })),
  };

  return <EditorClient data={data} />;
}

export default function EditorPage({
  params,
}: {
  params: Promise<{ invitationId: string }>;
}) {
  return <EditorInner params={params} />;
}

function EditorInner({ params }: { params: Promise<{ invitationId: string }> }) {
  return (
    <div className="flex min-h-svh flex-col bg-muted/30">
      <div className="flex items-center justify-between border-b bg-surface px-4 py-3">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Dashboard
        </Link>
      </div>
      <Suspense fallback={<div className="mx-auto w-full max-w-6xl flex-1 p-8"><div className="h-[70vh] animate-pulse rounded-xl bg-muted/50" /></div>}>
        <EditorParams params={params} />
      </Suspense>
    </div>
  );
}


async function EditorParams({ params }: { params: Promise<{ invitationId: string }> }) {
  const { invitationId } = await params;
  return <EditorContent id={invitationId} />;
}
