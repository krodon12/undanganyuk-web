// ============================================================
// Mock data Phase 1 — SEMUA DATA DI FILE INI ADALAH DEMO.
// Belum tersambung ke backend/Supabase. Diganti data nyata di Phase 2+.
// ============================================================

export type TemaKategori = "floral" | "modern" | "klasik";

export interface Tema {
  slug: string;
  nama: string;
  kategori: TemaKategori;
  deskripsi: string;
  premium: boolean;
  karakter: string;
}

export const TEMA_LIST: Tema[] = [
  {
    slug: "floral-elegance",
    nama: "Floral Elegance",
    kategori: "floral",
    deskripsi:
      "Motif bunga lembut dengan palet sage dan champagne. Cocok untuk pernikahan outdoor dan garden party.",
    premium: false,
    karakter: "elegant floral",
  },
  {
    slug: "minimal-sage",
    nama: "Minimal Sage",
    kategori: "modern",
    deskripsi:
      "Tipografi bersih, whitespace lega, aksen forest green. Untuk pasangan yang menyukai kesederhanaan modern.",
    premium: false,
    karakter: "minimalist modern",
  },
  {
    slug: "noir-classique",
    nama: "Noir Classique",
    kategori: "klasik",
    deskripsi:
      "Nuansa gelap elegan dengan aksen emas dan serif klasik. Kemewahan yang timeless untuk acara malam.",
    premium: true,
    karakter: "luxury classic",
  },
  {
    slug: "blossom-ivory",
    nama: "Blossom Ivory",
    kategori: "floral",
    deskripsi:
      "Floral akarel di atas latar ivory hangat. Romantis, lembut, dan penuh detail halus.",
    premium: true,
    karakter: "elegant floral",
  },
  {
    slug: "mono-studio",
    nama: "Mono Studio",
    kategori: "modern",
    deskripsi:
      "Monokrom tegas dengan grid editorial. Simple tapi berkesan mahal.",
    premium: true,
    karakter: "minimalist modern",
  },
  {
    slug: "royale-gold",
    nama: "Royale Gold",
    kategori: "klasik",
    deskripsi:
      "Ornamen klasik dengan detail emas dan frame victorian. Untuk pernikahan adat dan resepsi megah.",
    premium: true,
    karakter: "luxury classic",
  },
];

export const KATEGORI_LABEL: Record<TemaKategori, string> = {
  floral: "Elegant Floral",
  modern: "Minimalist Modern",
  klasik: "Luxury Classic",
};

export interface Paket {
  nama: string;
  harga: string;
  hargaCoret?: string;
  populer?: boolean;
  fitur: string[];
  cta: string;
}

export const PAKET_LIST: Paket[] = [
  {
    nama: "Gratis",
    harga: "Rp0",
    fitur: [
      "1 undangan standar",
      "Aktif 14 hari",
      "Kuota tamu terbatas",
      "Pilihan tema terbatas",
      "Ucapan & doa",
    ],
    cta: "Mulai Gratis",
  },
  {
    nama: "Premium",
    harga: "Rp69K",
    hargaCoret: "Rp100K",
    populer: true,
    fitur: [
      "1 undangan premium",
      "Aktif selamanya (sekali bayar)",
      "Kuota tamu unlimited",
      "Semua tema premium",
      "RSVP + QR code",
      "Galeri foto & video",
      "Musik latar",
      "Kado cashless",
    ],
    cta: "Pilih Premium",
  },
  {
    nama: "Business",
    harga: "Rp99K",
    hargaCoret: "Rp200K",
    fitur: [
      "2 undangan premium dalam 1 akun",
      "Aktif selamanya",
      "Semua fitur Premium",
      "Open registration",
      "Status mitra Bronze",
      "Prioritas dukungan",
    ],
    cta: "Pilih Business",
  },
];

export const FITUR_LIST = [
  {
    judul: "Editor Drag & Drop",
    deskripsi:
      "Ubah teks, foto, dan detail acara langsung dari browser. Tanpa perlu skill desain.",
  },
  {
    judul: "RSVP Online",
    deskripsi:
      "Tamu konfirmasi kehadiran lewat link personal, hasilnya masuk dashboard real-time.",
  },
  {
    judul: "Personalisasi Tamu",
    deskripsi:
      "Setiap tamu disapa namanya langsung di undangan, lengkap dengan QR unik.",
  },
  {
    judul: "Kado Cashless",
    deskripsi:
      "Terima hadiah berupa transfer langsung ke rekening, tanpa amplop dan repot.",
  },
  {
    judul: "Galeri & Musik",
    deskripsi:
      "Tampilkan prewedding, video kenangan, dan musik latar favorit kalian.",
  },
  {
    judul: "Countdown & Maps",
    deskripsi:
      "Hitung mundur menuju hari H dan arahkan tamu langsung ke lokasi acara.",
  },
];

export const FAQ_LIST = [
  {
    q: "Apakah undanganyuk.com gratis?",
    a: "Ya. Paket Gratis bisa langsung dipakai dengan fitur dasar dan tema terbatas. Untuk fitur lengkap seperti RSVP, QR code, dan semua tema premium, tersedia paket Premium dan Business dengan sekali bayar.",
  },
  {
    q: "Berapa lama undangan aktif?",
    a: "Paket Gratis aktif 14 hari. Paket Premium dan Business aktif selamanya — sekali bayar, tanpa biaya bulanan atau tahunan.",
  },
  {
    q: "Apakah bisa ganti tema setelah undangan dibuat?",
    a: "Bisa. Konten undangan kalian (data, foto, cerita) tersimpan terpisah dari tema, jadi ganti tema tidak menghapus isi undangan.",
  },
  {
    q: "Bagaimana tamu membuka undangan?",
    a: "Cukup bagikan link undangan lewat WhatsApp, Instagram, atau media lain. Setiap tamu bisa mendapat link personal dengan namanya sendiri.",
  },
  {
    q: "Apakah bisa untuk acara selain pernikahan?",
    a: "Bisa. undanganyuk.com mendukung berbagai acara: tunangan, khitanan, ulang tahun, hingga acara korporat.",
  },
  {
    q: "Kapan undangan bisa dibagikan?",
    a: "Begitu selesai diedit dan dipublish, link undangan langsung aktif dan bisa dibagikan dalam hitungan menit.",
  },
];

export const NAV_DASHBOARD = [
  { label: "Undangan Saya", href: "/dashboard", icon: "undangan" },
  { label: "Daftar Tamu", href: "/dashboard/tamu", icon: "tamu" },
  { label: "Pengaturan", href: "/dashboard/pengaturan", icon: "pengaturan" },
] as const;
