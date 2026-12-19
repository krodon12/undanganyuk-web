import type { Config } from "tailwindcss";

/**
 * Konfigurasi konten untuk tooling (mis. shadcn/ui CLI) — Tailwind v4 sendiri
 * membaca token dari src/app/globals.css via @theme.
 */
export default {
  content: ["./src/**/*.{ts,tsx,mdx}"],
} satisfies Config;
