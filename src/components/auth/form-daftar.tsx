"use client";

import { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";

/**
 * Form daftar — validasi client-side demo.
 * `ponytail:` submit no-op; sambungkan ke API registrasi di Phase 2.
 */
export function FormDaftar() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<{
    nama?: string;
    email?: string;
    password?: string;
  }>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (nama.trim().length < 3) next.nama = "Nama minimal 3 karakter";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Format email tidak valid";
    if (password.length < 8) next.password = "Password minimal 8 karakter";
    else if (!/[0-9]/.test(password)) next.password = "Password harus mengandung angka";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      alert("Demo UI — registrasi backend belum tersambung (Phase 2).");
    }
  }

  const pwKuat = password.length >= 8 && /[0-9]/.test(password);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="nama" className="mb-1.5 block text-sm font-medium">Nama Lengkap</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="nama"
            type="text"
            autoComplete="name"
            placeholder="Nama kamu"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            aria-invalid={!!errors.nama}
            className={`w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40 ${
              errors.nama ? "border-destructive" : "border-border"
            }`}
          />
        </div>
        {errors.nama && <p className="mt-1.5 text-xs text-destructive">{errors.nama}</p>}
      </div>

      <div>
        <label htmlFor="email-reg" className="mb-1.5 block text-sm font-medium">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="email-reg"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            className={`w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40 ${
              errors.email ? "border-destructive" : "border-border"
            }`}
          />
        </div>
        {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password-reg" className="mb-1.5 block text-sm font-medium">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="password-reg"
            type={showPw ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Minimal 8 karakter + angka"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
            className={`w-full rounded-lg border bg-background py-2.5 pl-10 pr-11 text-sm outline-none transition-colors focus:ring-2 focus:ring-primary/40 ${
              errors.password ? "border-destructive" : "border-border"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            aria-label={showPw ? "Sembunyikan password" : "Tampilkan password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            {showPw ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          </button>
        </div>

        {/* indikator kekuatan password */}
        {password.length > 0 && (
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full transition-all ${
                  pwKuat ? "w-full bg-primary" : "w-1/3 bg-destructive"
                }`}
              />
            </div>
            <span className={`text-xs ${pwKuat ? "text-primary" : "text-muted-foreground"}`}>
              {pwKuat ? "Kuat" : "Lemah"}
            </span>
          </div>
        )}
        {errors.password && <p className="mt-1.5 text-xs text-destructive">{errors.password}</p>}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Daftar Gratis
      </button>
    </form>
  );
}
