import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FormBaru } from "@/components/dashboard/form-baru";

export default function BuatUndanganPage() {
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
        <h1 className="font-serif text-2xl font-semibold">Buat Undangan Baru</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Isi data dasar — kamu bisa lanjut edit detail & pilih tema setelah ini.
        </p>
        <div className="mt-8 rounded-xl border bg-surface p-6">
          <FormBaru />
        </div>
      </main>
    </div>
  );
}
