"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Check, Copy, Search, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { PlaygroundButton } from "@/components/lesson/PlaygroundButton";
import { InlineRichText } from "@/components/ui/InlineRichText";
import { highlightRustLine } from "@/lib/rust-highlight";
import type { LanguageCourse } from "@/types/course";

interface CheatSheetViewProps {
  course: LanguageCourse;
}

function copyFallback(text: string): boolean {
  if (typeof document === "undefined") {
    return false;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export function CheatSheetView({ course }: CheatSheetViewProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyErrorId, setCopyErrorId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const categories = ["Semua", ...course.cheatSheetCategories];
  const normalizedQuery = query.trim().toLowerCase();

  const filteredEntries = course.cheatSheet.filter((entry) => {
    const matchesCategory =
      selectedCategory === "Semua" || entry.category === selectedCategory;
    if (!matchesCategory) {
      return false;
    }
    if (normalizedQuery.length === 0) {
      return true;
    }
    const haystack = [
      entry.title,
      entry.category,
      entry.summary,
      entry.code,
      entry.note ?? "",
      ...entry.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const handleCopy = (id: string, code: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const markSuccess = () => {
      setCopyErrorId(null);
      setCopiedId(id);
      timerRef.current = window.setTimeout(() => {
        setCopiedId(null);
      }, 1700);
    };

    const markFailure = () => {
      setCopiedId(null);
      setCopyErrorId(id);
      timerRef.current = window.setTimeout(() => {
        setCopyErrorId(null);
      }, 2600);
    };

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).then(markSuccess).catch(() => {
        if (copyFallback(code)) {
          markSuccess();
        } else {
          markFailure();
        }
      });
      return;
    }

    if (copyFallback(code)) {
      markSuccess();
    } else {
      markFailure();
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Editorial Header */}
      <m.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-[var(--border-subtle)] pb-8"
      >
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--amber)]">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Referensi Cepat {course.name}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Cheat Sheet Praktis {course.name}
        </h1>
        <p className="mt-2.5 max-w-[65ch] text-base leading-[1.7] text-[var(--text-secondary)]">
          Tidak perlu menghafal syntax. Cari pola variabel, fungsi, Ownership, atau perintah Cargo di sini, lalu salin dalam satu klik.
        </p>

        {/* Search Input */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-xl flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari pola, misal: mut, clone, cargo, String, E0384..."
              aria-label="Cari entri cheat sheet"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2.5 pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus kata kunci pencarian"
                className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-xs font-medium text-[var(--text-muted)]">
            Menampilkan{" "}
            <strong className="text-[var(--text-primary)]">
              {filteredEntries.length}
            </strong>{" "}
            dari {course.cheatSheet.length} pola
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter kategori cheat sheet"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-white"
                    : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="cheatsheet-cat-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }}
                    className="absolute inset-0 rounded-xl bg-[var(--accent-btn)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </m.header>

      {/* Results Grid (1-Level Surface Cards) */}
      {filteredEntries.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
            Tidak ada pola yang cocok dengan &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1.5 text-base text-[var(--text-secondary)]">
            Coba kata kunci lain seperti <code className="inline-code">let</code>,{" "}
            <code className="inline-code">String</code>, atau reset filter kategori.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("Semua");
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-btn)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)]"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredEntries.map((entry) => {
              const isCopied = copiedId === entry.id;
              const isCopyError = copyErrorId === entry.id;
              const lines = entry.code.split("\n");

              return (
                <m.article
                  layout
                  key={entry.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="inline-block rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                          {entry.category}
                        </span>
                        <h2 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                          {entry.title}
                        </h2>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(entry.id, entry.code)}
                        aria-label={`Salin kode ${entry.title}`}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isCopied
                            ? "bg-[var(--emerald)]/15 text-[var(--emerald)]"
                            : "bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)]"
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-2 text-[0.95rem] leading-[1.68] text-[var(--text-secondary)] sm:text-base">
                      <InlineRichText text={entry.summary} />
                    </p>

                    <div className="code-scroll mt-3.5 overflow-x-auto rounded-xl bg-[var(--bg-code)] px-3.5 py-3 font-mono text-[13px] leading-6 text-[#F3ECE6]">
                      {lines.map((line, lineIndex) => (
                        <div key={lineIndex} className="whitespace-pre">
                          {highlightRustLine(line)}
                        </div>
                      ))}
                    </div>

                    {isCopyError && (
                      <p role="status" className="mt-2 text-xs text-[var(--rose)]">
                        Gagal menyalin otomatis. Silakan blok & salin kode di atas secara manual.
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
                    {entry.note ? (
                      <p className="min-w-0 flex-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        <InlineRichText text={entry.note} />
                      </p>
                    ) : (
                      <span />
                    )}
                    {entry.playgroundCode && (
                      <PlaygroundButton
                        code={entry.playgroundCode}
                        label="Playground"
                        variant="compact"
                      />
                    )}
                  </div>
                </m.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
