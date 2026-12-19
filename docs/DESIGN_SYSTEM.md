# Design System — undanganyuk.com

> Status: Phase 0 — token dasar terpasang. Komponen lengkap menyusul di Phase 1.

## Palet

Sumber kebenaran: `src/app/globals.css` (`@theme`). Nilai dari AGENTS.md §5.

| Token | Nilai | Peran |
| --- | --- | --- |
| `primary` | `#28372E` | forest green — CTA, heading, elemen kuat |
| `secondary` | `#9AAB91` | sage — badge, sekunder, hover lembut |
| `background` | `#FAF7F1` | warm ivory — latar halaman |
| `surface` / `card` | `#FFFFFF` | kartu, panel |
| `accent` | `#C99487` | terracotta lembut — highlight, ikon dekoratif |
| `border` | `#E9E2D8` | garis, pembatas, input |
| `foreground` | `#282A27` | teks utama |
| `muted` | `#F3EFE7` | latar sekunder |
| `muted-foreground` | `#6B6D68` | teks sekunder |

Pemakaian: `bg-background`, `text-foreground`, `bg-primary text-primary-foreground`,
`border-border`, dst. (semua sudah terdaftar sebagai warna Tailwind via `@theme`).

## Tipografi

- Heading: font serif elegan (`--font-geist-serif`, kelas `font-serif`) — kesan premium.
- UI/body: sans-serif (`--font-geist-sans`, kelas `font-sans`).
- Skala mengikuti utilitas Tailwind (`text-sm` … `text-5xl`); hindari ukuran arbitrer.

## Bentuk & spacing

- Radius dasar `--radius: 0.625rem` (kartu `rounded-xl`, tombol `rounded-md`).
- Spacing mengikuti skala Tailwind 4/8; hindari nilai acak.
- Bayangan halus (`shadow-xs`/`shadow-sm`); tanpa gradient dekoratif berlebihan.

## Komponen (Phase 0)

- `Button` — varian `default | secondary | outline | ghost | link | destructive`,
  ukuran `sm | default | lg | icon`.
- `Card` + `CardHeader/Title/Description/Content/Footer`.

## Aksesibilitas

- Kontras teks memenuhi WCAG AA pada kombinasi token di atas.
- `focus-visible` ring konsisten (`ring-ring/50`).
- Ikon dekoratif diberi `aria-hidden`; semua kontrol punya label.
- Mobile-first; uji 375/430/768/1440 px di Phase 1.
