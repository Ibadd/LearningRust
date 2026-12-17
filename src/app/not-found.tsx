import Link from "next/link";
import { ArrowLeft, BookOpen, Flame } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center sm:px-6">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
        <Flame className="h-7 w-7" aria-hidden="true" />
      </span>

      <p className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
        404 • Halaman Tidak Ditemukan
      </p>
      <h1 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
        Bab atau Rute Ini Belum Tersedia
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        Saat ini materi yang aktif adalah Modul 0 dan Modul 1. Kamu bisa kembali ke peta Roadmap atau langsung membuka Cheat Sheet.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-strong)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Roadmap
        </Link>
        <Link
          href="/cheatsheet"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]/50"
        >
          <BookOpen className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
          Buka Cheat Sheet
        </Link>
      </div>
    </div>
  );
}
