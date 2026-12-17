import { ExternalLink, Layers } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/55">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-medium text-[var(--text-secondary)]">
            <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            Bahasa aktif: Rust (Arsitektur multi-bahasa siap pakai)
          </span>
          <span>Progres tersimpan lokal di browser.</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://play.rust-lang.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            Rust Playground
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href="https://doc.rust-lang.org/book/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            The Rust Book
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
