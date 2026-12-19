"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Save, Eye, Loader2, Check, AlertCircle, Palette, Upload } from "lucide-react";
import type { InvitationContent, ContentSections } from "@/lib/invitation-content";
import { SectionRenderer } from "@/components/invitation/section-renderer";
import { getTemplate } from "@/lib/templates";
import {
  changeTemplateAction,
  saveContentAction,
  uploadMediaAction,
  type UploadState,
} from "@/app/(dashboard)/editor-actions";

export interface EditorData {
  id: string;
  slug: string;
  title: string;
  coupleA: string | null;
  coupleB: string | null;
  eventDate: string | null;
  status: string;
  plan: string;
  themeSlug: string;
  content: InvitationContent;
  allTemplates: {
    slug: string;
    nama: string;
    premium: boolean;
    palette: { bg: string; surface: string; primary: string; accent: string; muted: string };
    kategori: string;
  }[];
}

type SaveStatus = "idle" | "dirty" | "saving" | "saved" | "error";

const inputCls =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40";

export function EditorClient({ data }: { data: EditorData }) {
  const [content, setContent] = useState<InvitationContent>(data.content);
  const [themeSlug, setThemeSlug] = useState(data.themeSlug);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [tab, setTab] = useState<"konten" | "tema">("konten");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestRef = useRef(content);
  useEffect(() => {
    latestRef.current = content;
  }, [content]);

  const doSave = useCallback(async () => {
    setSaveStatus("saving");
    const fd = new FormData();
    fd.set("id", data.id);
    fd.set("sections", JSON.stringify(latestRef.current.sections));
    const res = await saveContentAction(undefined, fd);
    if (res.error) {
      setSaveStatus("error");
      setErrMsg(res.error);
    } else {
      setSaveStatus("saved");
      setErrMsg(null);
    }
  }, [data.id]);

  /** autosave debounce 1.5s */
  const update = useCallback(
    (next: InvitationContent) => {
      setContent(next);
      setSaveStatus("dirty");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(doSave, 1500);
    },
    [doSave],
  );

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const patchSection = useCallback(
    <K extends keyof ContentSections>(key: K, value: ContentSections[K]) => {
      update({ version: 1, sections: { ...latestRef.current.sections, [key]: value } });
    },
    [update],
  );

  /** ganti template: konten tidak tersentuh */
  const changeTheme = useCallback(
    async (slug: string) => {
      const fd = new FormData();
      fd.set("id", data.id);
      fd.set("themeSlug", slug);
      const res = await changeTemplateAction(undefined, fd);
      if (res.error) {
        setErrMsg(res.error);
        return;
      }
      setThemeSlug(slug);
      setErrMsg(null);
    },
    [data.id],
  );

  const template = getTemplate(themeSlug);
  const saveLabel: Record<SaveStatus, string> = {
    idle: "Tersimpan",
    dirty: "Belum disimpan…",
    saving: "Menyimpan…",
    saved: "Tersimpan",
    error: "Gagal menyimpan",
  };

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_380px]">
      {/* PANEL KIRI: editor */}
      <div className="space-y-4">
        {/* header + save indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-surface p-4">
          <div className="min-w-0">
            <h1 className="truncate font-serif text-lg font-semibold">{data.title}</h1>
            <p className="text-xs text-muted-foreground">
              /i/{data.slug} · status {data.status}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <SaveIndicator status={saveStatus} label={saveLabel[saveStatus]} />
            <a
              href={`/i/${data.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
            >
              <Eye className="size-4" aria-hidden />
              Buka publik
            </a>
            <button
              onClick={doSave}
              disabled={saveStatus === "saving"}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-60"
            >
              {saveStatus === "saving" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Save className="size-4" aria-hidden />}
              Simpan
            </button>
          </div>
        </div>

        {errMsg && (
          <p role="alert" className="flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
            <AlertCircle className="size-4" aria-hidden />
            {errMsg}
          </p>
        )}

        {/* tab */}
        <div className="flex gap-2">
          {(["konten", "tema"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              aria-pressed={tab === t}
              className={`rounded-full border px-4 py-1.5 text-sm capitalize transition-colors ${
                tab === t
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {t === "tema" ? "Tema & Template" : "Konten"}
            </button>
          ))}
        </div>

        {tab === "tema" ? (
          <TemplatePicker
            current={themeSlug}
            plan={data.plan}
            onPick={changeTheme}
            templates={data.allTemplates}
          />
        ) : (
          <SectionEditors
            content={content}
            id={data.id}
            patch={patchSection}
            update={update}
          />
        )}
      </div>

      {/* PANEL KANAN: live preview */}
      <div className="lg:sticky lg:top-6 lg:self-start">
        <p className="mb-2 flex items-center gap-2 text-sm font-medium">
          <Eye className="size-4" aria-hidden />
          Live preview
        </p>
        <div className="overflow-hidden rounded-[2rem] border-8 border-neutral-800 shadow-2xl">
          <div className="max-h-[75svh] overflow-y-auto">
            <SectionRenderer
              content={content}
              template={template}
              title={data.title}
              eventDate={data.eventDate}
              coupleFallback={{ a: data.coupleA, b: data.coupleB }}
              compact
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SaveIndicator({ status, label }: { status: SaveStatus; label: string }) {
  const color =
    status === "error"
      ? "text-destructive"
      : status === "saving" || status === "dirty"
        ? "text-muted-foreground"
        : "text-green-700";
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs ${color}`} aria-live="polite">
      {status === "saving" ? (
        <Loader2 className="size-3.5 animate-spin" aria-hidden />
      ) : status === "saved" ? (
        <Check className="size-3.5" aria-hidden />
      ) : status === "error" ? (
        <AlertCircle className="size-3.5" aria-hidden />
      ) : null}
      {label}
    </span>
  );
}

// ============================================================
// TEMPLATE PICKER
// ============================================================
function TemplatePicker({
  current,
  plan,
  onPick,
  templates,
}: {
  current: string;
  plan: string;
  onPick: (slug: string) => void;
  templates: EditorData["allTemplates"];
}) {
  return (
    <div className="rounded-xl border bg-surface p-4">
      <p className="flex items-center gap-2 text-sm font-medium">
        <Palette className="size-4" aria-hidden />
        Pilih template — konten kamu tetap utuh saat ganti template
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {templates.map((t) => {
          const locked = t.premium && plan === "free";
          const aktif = t.slug === current;
          return (
            <button
              key={t.slug}
              onClick={() => onPick(t.slug)}
              disabled={locked}
              aria-pressed={aktif}
              className={`rounded-xl border p-3 text-left transition-all hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 ${
                aktif ? "border-primary ring-2 ring-primary/30" : "border-border"
              }`}
            >
              <div
                className="h-20 rounded-lg"
                style={{ background: `linear-gradient(135deg, ${t.palette.bg}, ${t.palette.accent}55)` }}
              />
              <p className="mt-2 text-sm font-medium">
                {t.nama}
                {t.premium && (
                  <span className="ml-2 rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                    Premium
                  </span>
                )}
              </p>
              <p className="text-xs text-muted-foreground">
                {locked ? "Butuh paket Premium" : t.kategori}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// SECTION EDITORS
// ============================================================
function SectionEditors({
  content,
  id,
  patch,
  update,
}: {
  content: InvitationContent;
  id: string;
  patch: <K extends keyof ContentSections>(key: K, value: ContentSections[K]) => void;
  update: (c: InvitationContent) => void;
}) {
  const s = content.sections;
  return (
    <div className="space-y-4">
      {/* COUPLE */}
      <details open className="rounded-xl border bg-surface p-4" >
        <summary className="cursor-pointer text-sm font-semibold">Mempelai</summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {(["a", "b"] as const).map((side) => (
            <div key={side} className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                {side === "a" ? "Mempelai Pria" : "Mempelai Wanita"}
              </p>
              <input
                className={inputCls}
                placeholder="Nama lengkap"
                value={s.couple.data[side].fullName}
                onChange={(e) =>
                  patch("couple", {
                    ...s.couple,
                    data: {
                      ...s.couple.data,
                      [side]: { ...s.couple.data[side], fullName: e.target.value },
                    },
                  })
                }
              />
              <input
                className={inputCls}
                placeholder="Putra/Putri dari…"
                value={s.couple.data[side].parents}
                onChange={(e) =>
                  patch("couple", {
                    ...s.couple,
                    data: {
                      ...s.couple.data,
                      [side]: { ...s.couple.data[side], parents: e.target.value },
                    },
                  })
                }
              />
              <textarea
                className={inputCls}
                rows={2}
                placeholder="Bio singkat (opsional)"
                value={s.couple.data[side].bio}
                onChange={(e) =>
                  patch("couple", {
                    ...s.couple,
                    data: {
                      ...s.couple.data,
                      [side]: { ...s.couple.data[side], bio: e.target.value },
                    },
                  })
                }
              />
            </div>
          ))}
        </div>
      </details>

      {/* EVENT */}
      <details open className="rounded-xl border bg-surface p-4">
        <summary className="cursor-pointer text-sm font-semibold">Acara</summary>
        <div className="mt-4 space-y-4">
          {s.event.data.items.map((ev, i) => (
            <div key={i} className="space-y-2 rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Acara {i + 1}</p>
                <button
                  className="text-xs text-destructive hover:underline"
                  onClick={() =>
                    patch("event", {
                      ...s.event,
                      data: { items: s.event.data.items.filter((_, j) => j !== i) },
                    })
                  }
                >
                  Hapus
                </button>
              </div>
              <input
                className={inputCls}
                placeholder="Nama acara (Akad Nikah / Resepsi)"
                value={ev.name}
                onChange={(e) => {
                  const items = [...s.event.data.items];
                  items[i] = { ...ev, name: e.target.value };
                  patch("event", { ...s.event, data: { items } });
                }}
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="date"
                  className={inputCls}
                  value={ev.date}
                  onChange={(e) => {
                    const items = [...s.event.data.items];
                    items[i] = { ...ev, date: e.target.value };
                    patch("event", { ...s.event, data: { items } });
                  }}
                />
                <input
                  type="time"
                  className={inputCls}
                  value={ev.timeStart}
                  onChange={(e) => {
                    const items = [...s.event.data.items];
                    items[i] = { ...ev, timeStart: e.target.value };
                    patch("event", { ...s.event, data: { items } });
                  }}
                />
                <input
                  type="time"
                  className={inputCls}
                  value={ev.timeEnd}
                  onChange={(e) => {
                    const items = [...s.event.data.items];
                    items[i] = { ...ev, timeEnd: e.target.value };
                    patch("event", { ...s.event, data: { items } });
                  }}
                />
              </div>
              <input
                className={inputCls}
                placeholder="Nama venue"
                value={ev.venue}
                onChange={(e) => {
                  const items = [...s.event.data.items];
                  items[i] = { ...ev, venue: e.target.value };
                  patch("event", { ...s.event, data: { items } });
                }}
              />
              <input
                className={inputCls}
                placeholder="Alamat"
                value={ev.address}
                onChange={(e) => {
                  const items = [...s.event.data.items];
                  items[i] = { ...ev, address: e.target.value };
                  patch("event", { ...s.event, data: { items } });
                }}
              />
              <input
                className={inputCls}
                placeholder="URL Google Maps (opsional)"
                value={ev.mapsUrl}
                onChange={(e) => {
                  const items = [...s.event.data.items];
                  items[i] = { ...ev, mapsUrl: e.target.value };
                  patch("event", { ...s.event, data: { items } });
                }}
              />
            </div>
          ))}
          <button
            className="w-full rounded-lg border border-dashed py-2 text-sm text-muted-foreground hover:bg-muted"
            onClick={() =>
              patch("event", {
                ...s.event,
                data: {
                  items: [
                    ...s.event.data.items,
                    { name: "", date: "", timeStart: "", timeEnd: "", venue: "", address: "", mapsUrl: "" },
                  ],
                },
              })
            }
          >
            + Tambah acara
          </button>
        </div>
      </details>

      {/* STORY */}
      <details className="rounded-xl border bg-surface p-4">
        <summary className="cursor-pointer text-sm font-semibold">Cerita Kami</summary>
        <div className="mt-4 space-y-4">
          {s.story.data.items.map((st, i) => (
            <div key={i} className="space-y-2 rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Cerita {i + 1}</p>
                <button
                  className="text-xs text-destructive hover:underline"
                  onClick={() =>
                    patch("story", {
                      ...s.story,
                      data: { items: s.story.data.items.filter((_, j) => j !== i) },
                    })
                  }
                >
                  Hapus
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  className={inputCls}
                  value={st.date}
                  onChange={(e) => {
                    const items = [...s.story.data.items];
                    items[i] = { ...st, date: e.target.value };
                    patch("story", { ...s.story, data: { items } });
                  }}
                />
                <input
                  className={inputCls}
                  placeholder="Judul"
                  value={st.title}
                  onChange={(e) => {
                    const items = [...s.story.data.items];
                    items[i] = { ...st, title: e.target.value };
                    patch("story", { ...s.story, data: { items } });
                  }}
                />
              </div>
              <textarea
                className={inputCls}
                rows={2}
                placeholder="Ceritanya…"
                value={st.text}
                onChange={(e) => {
                  const items = [...s.story.data.items];
                  items[i] = { ...st, text: e.target.value };
                  patch("story", { ...s.story, data: { items } });
                }}
              />
              <MediaUploadButton
                id={id}
                kind="photo"
                label="Upload foto cerita"
                onUploaded={(url) => {
                  const items = [...s.story.data.items];
                  items[i] = { ...st, photo: url };
                  patch("story", { ...s.story, data: { items } });
                }}
              />
            </div>
          ))}
          <button
            className="w-full rounded-lg border border-dashed py-2 text-sm text-muted-foreground hover:bg-muted"
            onClick={() =>
              patch("story", {
                ...s.story,
                data: { items: [...s.story.data.items, { date: "", title: "", text: "", photo: null }] },
              })
            }
          >
            + Tambah cerita
          </button>
        </div>
      </details>

      {/* GALLERY */}
      <details className="rounded-xl border bg-surface p-4">
        <summary className="cursor-pointer text-sm font-semibold">Galeri</summary>
        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {s.gallery.data.items.map((g, i) => (
              <div key={i} className="relative">
                <img src={g.url} alt={g.alt} className="aspect-square w-full rounded-lg object-cover" />
                <button
                  className="absolute right-1 top-1 rounded-full bg-destructive px-2 py-0.5 text-[10px] text-white"
                  onClick={() =>
                    patch("gallery", {
                      ...s.gallery,
                      data: { items: s.gallery.data.items.filter((_, j) => j !== i) },
                    })
                  }
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <MediaUploadButton
            id={id}
            kind="photo"
            label="+ Upload foto galeri"
            onUploaded={(url) =>
              patch("gallery", {
                ...s.gallery,
                data: { items: [...s.gallery.data.items, { url, alt: "" }] },
              })
            }
          />
        </div>
      </details>

      {/* QUOTE */}
      <details className="rounded-xl border bg-surface p-4">
        <summary className="cursor-pointer text-sm font-semibold">Kutipan</summary>
        <div className="mt-4 space-y-2">
          <textarea
            className={inputCls}
            rows={3}
            placeholder="Teks kutipan (ayat, pantun, dll.)"
            value={s.quote.data.text}
            onChange={(e) => patch("quote", { ...s.quote, data: { ...s.quote.data, text: e.target.value } })}
          />
          <input
            className={inputCls}
            placeholder="Sumber (mis. QS. Ar-Rum: 21)"
            value={s.quote.data.source}
            onChange={(e) => patch("quote", { ...s.quote, data: { ...s.quote.data, source: e.target.value } })}
          />
        </div>
      </details>

      {/* MUSIC */}
      <details className="rounded-xl border bg-surface p-4">
        <summary className="cursor-pointer text-sm font-semibold">Musik</summary>
        <div className="mt-4 space-y-2">
          <input
            className={inputCls}
            placeholder="URL musik (mp3 / Spotify)"
            value={s.music.data.url}
            onChange={(e) => patch("music", { ...s.music, data: { ...s.music.data, url: e.target.value } })}
          />
          <input
            className={inputCls}
            placeholder="Judul lagu"
            value={s.music.data.title}
            onChange={(e) => patch("music", { ...s.music, data: { ...s.music.data, title: e.target.value } })}
          />
        </div>
      </details>

      {/* SECTION VISIBILITY */}
      <div className="rounded-xl border bg-surface p-4">
        <p className="text-sm font-semibold">Tampilkan section</p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(Object.keys(s) as (keyof ContentSections)[]).map((key) => (
            <label key={key} className="flex items-center gap-2 rounded-lg border p-2.5 text-sm capitalize">
              <input
                type="checkbox"
                checked={s[key].visible}
                onChange={(e) => update({ version: 1, sections: { ...s, [key]: { ...s[key], visible: e.target.checked } } })}
              />
              {key}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MEDIA UPLOAD
// ============================================================
function MediaUploadButton({
  id,
  kind,
  label,
  onUploaded,
}: {
  id: string;
  kind: "photo" | "audio";
  label: string;
  onUploaded: (url: string) => void;
}) {
  const [state, setState] = useState<UploadState>({});
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File) => {
    setUploading(true);
    setState({});
    const fd = new FormData();
    fd.set("id", id);
    fd.set("kind", kind);
    fd.set("file", file);
    const res = await uploadMediaAction(undefined, fd);
    setState(res);
    setUploading(false);
    if (res.url) onUploaded(res.url);
  };

  return (
    <div>
      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs hover:bg-muted">
        {uploading ? <Loader2 className="size-3.5 animate-spin" aria-hidden /> : <Upload className="size-3.5" aria-hidden />}
        {label}
        <input
          type="file"
          className="hidden"
          accept={kind === "photo" ? "image/jpeg,image/png,image/webp,image/avif" : "audio/mpeg"}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
            e.target.value = "";
          }}
        />
      </label>
      {state.error && <p className="mt-1 text-xs text-destructive">{state.error}</p>}
    </div>
  );
}
