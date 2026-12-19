/**
 * Template catalog — data-driven (bukan hardcoded component switch).
 * `ponytail:` preview real berupa mini-render di editor; thumbnail pakai
 * gradient CSS murni. Kontribusi template baru = tambah entry di sini + palette.
 */

export interface TemplatePalette {
  bg: string;
  surface: string;
  primary: string;
  accent: string;
  muted: string;
}

export interface Template {
  slug: string;
  nama: string;
  kategori: "floral" | "modern" | "klasik";
  premium: boolean;
  deskripsi: string;
  /** key untuk section renderer: layout hero + susunan section */
  layout: "romantic" | "minimal" | "classic";
  version: 1;
  palette: TemplatePalette;
  /** fallback compatibility: template lama di-map ke sini jika dihapus */
  fallback?: string;
}

export const TEMPLATES: Template[] = [
  {
    slug: "floral-elegance",
    nama: "Floral Elegance",
    kategori: "floral",
    premium: false,
    deskripsi: "Motif bunga lembut dengan palet sage dan champagne.",
    layout: "romantic",
    version: 1,
    palette: {
      bg: "#faf7f1",
      surface: "#ffffff",
      primary: "#28372e",
      accent: "#9aab91",
      muted: "#f3efe7",
    },
  },
  {
    slug: "minimal-sage",
    nama: "Minimal Sage",
    kategori: "modern",
    premium: false,
    deskripsi: "Tipografi bersih, whitespace lega, aksen forest green.",
    layout: "minimal",
    version: 1,
    palette: {
      bg: "#fbfbf9",
      surface: "#ffffff",
      primary: "#2c3a2f",
      accent: "#4a6b52",
      muted: "#f0f2ee",
    },
  },
  {
    slug: "noir-classique",
    nama: "Noir Classique",
    kategori: "klasik",
    premium: true,
    deskripsi: "Nuansa gelap elegan dengan aksen emas dan serif klasik.",
    layout: "classic",
    version: 1,
    palette: {
      bg: "#14161a",
      surface: "#1d2026",
      primary: "#e8dcc4",
      accent: "#c9a35c",
      muted: "#23262d",
    },
  },
  {
    slug: "blossom-ivory",
    nama: "Blossom Ivory",
    kategori: "floral",
    premium: true,
    deskripsi: "Floral akarel di atas latar ivory hangat.",
    layout: "romantic",
    version: 1,
    palette: {
      bg: "#fdf8f2",
      surface: "#ffffff",
      primary: "#5a4a42",
      accent: "#d9a7a0",
      muted: "#f6ede4",
    },
  },
  {
    slug: "mono-studio",
    nama: "Mono Studio",
    kategori: "modern",
    premium: true,
    deskripsi: "Monokrom tegas dengan grid editorial.",
    layout: "minimal",
    version: 1,
    palette: {
      bg: "#ffffff",
      surface: "#fafafa",
      primary: "#111111",
      accent: "#555555",
      muted: "#efefef",
    },
  },
  {
    slug: "royale-gold",
    nama: "Royale Gold",
    kategori: "klasik",
    premium: true,
    deskripsi: "Ornamen klasik dengan detail emas dan frame victorian.",
    layout: "classic",
    version: 1,
    palette: {
      bg: "#1a1410",
      surface: "#251d16",
      primary: "#f0e6d2",
      accent: "#d4af37",
      muted: "#2e241a",
    },
  },
];

const TEMPLATE_MAP = new Map(TEMPLATES.map((t) => [t.slug, t]));

/** ambil template by slug; slug tak dikenal / dihapus → fallback chain → floral-elegance */
export function getTemplate(slug: string | null | undefined): Template {
  if (slug) {
    const t = TEMPLATE_MAP.get(slug);
    if (t) return t;
    // template dihapus dari catalog → cari yang menunjuk sebagai fallback
    const fb = TEMPLATES.find((x) => x.fallback === slug);
    if (fb) return fb;
  }
  return TEMPLATE_MAP.get("floral-elegance")!;
}

/** entitlement: free plan hanya template non-premium (mock — payment Phase 7) */
export function canUseTemplate(plan: string, template: Template): boolean {
  if (!template.premium) return true;
  return plan !== "free";
}

export const KATEGORI_LABEL: Record<Template["kategori"], string> = {
  floral: "Elegant Floral",
  modern: "Minimalist Modern",
  klasik: "Luxury Classic",
};
