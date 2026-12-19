import {
  type InvitationContent,
  type ContentSections,
  type Person,
  type EventItem,
  type StoryItem,
  type GalleryItem,
} from "@/lib/invitation-content";
import type { Template } from "@/lib/templates";

/**
 * Reusable section renderer — dipakai oleh /i/[slug] (publik) dan editor
 * (live preview). Murni presentasi dari data tervalidasi; tanpa state.
 * Style diambil dari template.palette (inline style) supaya tema bebas
 * di luar token global site.
 */

export function formatTanggalID(iso: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

interface RenderProps {
  content: InvitationContent;
  template: Template;
  title: string;
  eventDate?: string | null;
  eventTimezone?: string | null;
  coupleFallback?: { a?: string | null; b?: string | null };
  /** preview mode: hentikan setelah hero + beberapa section */
  compact?: boolean;
}

export function SectionRenderer({
  content,
  template,
  title,
  eventDate,
  coupleFallback,
  compact,
}: RenderProps) {
  const s = content.sections;
  const p = template.palette;
  const namaA = s.couple.data.a.fullName || coupleFallback?.a || "";
  const namaB = s.couple.data.b.fullName || coupleFallback?.b || "";

  return (
    <div style={{ backgroundColor: p.bg, color: p.primary }}>
      {/* HERO */}
      <section
        className="flex min-h-[60svh] flex-col items-center justify-center px-6 text-center"
        style={{
          background: `linear-gradient(to bottom, ${p.accent}33, ${p.bg})`,
        }}
      >
        <p className="text-xs uppercase tracking-[0.3em]" style={{ color: `${p.primary}99` }}>
          The Wedding of
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
          {namaA} &amp; {namaB}
        </h1>
        {eventDate && (
          <p className="mt-4 text-sm" style={{ color: `${p.primary}99` }}>
            {formatTanggalID(eventDate)}
          </p>
        )}
      </section>

      {/* QUOTE */}
      {s.quote.visible && s.quote.data.text && (
        <section className="mx-auto max-w-xl px-6 py-14 text-center">
          <p className="font-serif text-lg italic leading-relaxed">
            &ldquo;{s.quote.data.text}&rdquo;
          </p>
          {s.quote.data.source && (
            <p className="mt-3 text-xs" style={{ color: `${p.primary}80` }}>
              — {s.quote.data.source}
            </p>
          )}
        </section>
      )}

      {/* COUPLE */}
      {s.couple.visible && (namaA || namaB) && (
        <section className="mx-auto max-w-2xl space-y-10 px-6 py-14">
          <PersonBlock person={s.couple.data.a} label="Mempelai Pria" accent={p.accent} />
          <PersonBlock person={s.couple.data.b} label="Mempelai Wanita" accent={p.accent} />
        </section>
      )}

      {/* EVENT */}
      {s.event.visible && s.event.data.items.length > 0 && (
        <section className="mx-auto max-w-2xl px-6 py-14">
          <h2 className="text-center font-serif text-2xl font-semibold">Rangkaian Acara</h2>
          <div className="mt-8 space-y-4">
            {s.event.data.items.map((ev: EventItem, i: number) => (
              <div
                key={i}
                className="rounded-xl p-6 text-center"
                style={{ backgroundColor: p.surface, border: `1px solid ${p.muted}` }}
              >
                <p className="font-semibold">{ev.name}</p>
                {ev.date && <p className="mt-2 text-sm">{formatTanggalID(ev.date)}</p>}
                {(ev.timeStart || ev.timeEnd) && (
                  <p className="mt-1 text-sm" style={{ color: `${p.primary}99` }}>
                    {ev.timeStart}
                    {ev.timeEnd ? ` — ${ev.timeEnd}` : ""} WIB
                  </p>
                )}
                {ev.venue && <p className="mt-3 text-sm font-medium">{ev.venue}</p>}
                {ev.address && (
                  <p className="mt-1 text-xs" style={{ color: `${p.primary}80` }}>
                    {ev.address}
                  </p>
                )}
                {ev.mapsUrl && (
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block rounded-md px-4 py-1.5 text-xs font-medium text-white"
                    style={{ backgroundColor: p.accent }}
                  >
                    Lihat Lokasi
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* STORY */}
      {s.story.visible && s.story.data.items.length > 0 && (
        <section className="mx-auto max-w-2xl px-6 py-14">
          <h2 className="text-center font-serif text-2xl font-semibold">Cerita Kami</h2>
          <div className="mt-8 space-y-8">
            {s.story.data.items.map((st: StoryItem, i: number) => (
              <div key={i} className="text-center">
                {st.photo && (
                  <img
                    src={st.photo}
                    alt={st.title || `Foto cerita ${i + 1}`}
                    className="mx-auto h-40 w-40 rounded-full object-cover"
                    loading="lazy"
                  />
                )}
                {st.date && (
                  <p className="mt-3 text-xs" style={{ color: `${p.primary}80` }}>
                    {formatTanggalID(st.date)}
                  </p>
                )}
                {st.title && <p className="mt-1 font-semibold">{st.title}</p>}
                {st.text && (
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: `${p.primary}cc` }}>
                    {st.text}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* GALLERY */}
      {!compact && s.gallery.visible && s.gallery.data.items.length > 0 && (
        <section className="mx-auto max-w-3xl px-6 py-14">
          <h2 className="text-center font-serif text-2xl font-semibold">Galeri</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {s.gallery.data.items.map((g: GalleryItem, i: number) => (
              <img
                key={i}
                src={g.url}
                alt={g.alt || `Galeri ${i + 1}`}
                className="aspect-square w-full rounded-lg object-cover"
                loading="lazy"
              />
            ))}
          </div>
        </section>
      )}

      {/* CLOSING */}
      <section className="px-6 pb-16 pt-8 text-center">
        <p className="mx-auto max-w-md text-sm leading-relaxed" style={{ color: `${p.primary}cc` }}>
          Merupakan kehormatan dan kebahagiaan kami apabila Bapak/Ibu/Saudara/i
          berkenan hadir untuk memberikan doa restu.
        </p>
        <p className="mt-8 font-serif text-sm" style={{ color: `${p.primary}60` }}>
          {namaA} &amp; {namaB}
        </p>
        <p className="mt-6 text-xs" style={{ color: `${p.primary}40` }}>
          Dibuat dengan undanganyuk.com
        </p>
      </section>
    </div>
  );
}

function PersonBlock({
  person,
  label,
  accent,
}: {
  person: Person;
  label: string;
  accent: string;
}) {
  if (!person.fullName && !person.parents && !person.bio) return null;
  return (
    <div className="text-center">
      {person.photo ? (
        <img
          src={person.photo}
          alt={person.fullName || label}
          className="mx-auto h-32 w-32 rounded-full object-cover"
          loading="lazy"
        />
      ) : (
        <div
          className="mx-auto flex h-32 w-32 items-center justify-center rounded-full font-serif text-3xl"
          style={{ backgroundColor: `${accent}30` }}
        >
          {(person.fullName || label).charAt(0)}
        </div>
      )}
      <p className="mt-4 text-xs uppercase tracking-widest" style={{ color: `${accent}` }}>
        {label}
      </p>
      <p className="mt-1 font-serif text-xl font-semibold">{person.fullName}</p>
      {person.parents && (
        <p className="mt-2 text-xs" style={{ color: `${accent}` }}>
          {person.parents}
        </p>
      )}
      {person.bio && (
        <p className="mx-auto mt-2 max-w-sm text-sm" style={{ color: `${accent}` }}>
          {person.bio}
        </p>
      )}
    </div>
  );
}
