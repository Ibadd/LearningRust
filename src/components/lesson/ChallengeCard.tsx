"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  Trophy,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { InlineRichText } from "@/components/ui/InlineRichText";
import {
  resetChallengeItems,
  toggleChallengeItem,
  useChallengeCompletedItems,
} from "@/lib/challenge-store";
import { copyTextToClipboard } from "@/lib/clipboard";
import { highlightRustLine } from "@/lib/rust-highlight";
import { useIsHydrated } from "@/lib/theme-store";
import type { ChallengeCardData, ChallengeLevel } from "@/types/course";

interface ChallengeCardProps {
  data: ChallengeCardData;
}

const LEVEL_META: Record<ChallengeLevel, { label: string; badgeClass: string }> = {
  mudah: {
    label: "Tantangan Mudah",
    badgeClass:
      "border border-[var(--emerald)]/25 bg-[var(--emerald)]/12 text-[var(--emerald)]",
  },
  menengah: {
    label: "Tantangan Menengah",
    badgeClass:
      "border border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]",
  },
  bonus: {
    label: "Tantangan Bonus",
    badgeClass:
      "border border-indigo-600/25 bg-indigo-600/12 text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-400/15 dark:text-indigo-300",
  },
};

export function ChallengeCard({ data }: ChallengeCardProps) {
  const hydrated = useIsHydrated();
  const completedItems = useChallengeCompletedItems(data.id);

  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const levelMeta = LEVEL_META[data.level];
  const completedSet = new Set(hydrated ? completedItems : []);
  const totalItems = data.checklist.length;
  const completedCount = data.checklist.filter((item) =>
    completedSet.has(item.id)
  ).length;
  const progressRatio = totalItems > 0 ? completedCount / totalItems : 0;
  const isAllDone = totalItems > 0 && completedCount === totalItems;

  const totalHints = data.hints.length;
  const hasMoreHints = revealedHints < totalHints;
  const solutionLines = data.solutionCode.split("\n");

  const handleRevealNextHint = () => {
    setRevealedHints((prev) => Math.min(totalHints, prev + 1));
  };

  const handleCopySolution = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    // Invoke clipboard write synchronously inside click handler before awaiting.
    void copyTextToClipboard(data.solutionCode).then((ok) => {
      if (ok) {
        setCopyError(false);
        setIsCopied(true);
        timerRef.current = window.setTimeout(() => {
          setIsCopied(false);
        }, 1800);
      } else {
        setIsCopied(false);
        setCopyError(true);
        timerRef.current = window.setTimeout(() => {
          setCopyError(false);
        }, 2800);
      }
    });
  };

  return (
    <section
      aria-label={data.title}
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-7"
    >
      {/* Header: Level Badge & Checklist Progress */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${levelMeta.badgeClass}`}
            >
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{levelMeta.label}</span>
            </span>
            {isAllDone && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--emerald)]/12 px-2.5 py-1 text-xs font-bold text-[var(--emerald)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Selesai
              </span>
            )}
          </div>

          <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            <InlineRichText text={data.title} />
          </h3>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">
                {completedCount}/{totalItems}
              </strong>{" "}
              selesai
            </span>
            {hydrated && completedCount > 0 && (
              <button
                type="button"
                onClick={() => resetChallengeItems(data.id)}
                aria-label={`Reset checklist ${data.title}`}
                title="Reset checklist"
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-elevated)] px-2 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div
            role="progressbar"
            aria-valuenow={Math.round(progressRatio * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progres ${data.title}`}
            className="h-2 w-44 overflow-hidden rounded-full bg-[var(--bg-elevated)] sm:w-48"
          >
            <m.div
              initial={false}
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left" }}
              className={`h-full w-full rounded-full ${
                isAllDone
                  ? "bg-[var(--emerald)]"
                  : "bg-gradient-to-r from-[var(--accent)] to-[var(--amber)]"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Scenario */}
      <p className="mt-3 max-w-[65ch] text-base leading-[1.72] text-[var(--text-secondary)]">
        <InlineRichText text={data.scenario} />
      </p>

      {/* Interactive Checklist */}
      <div className="mt-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Daftar Langkah Tantangan
        </p>
        <ul className="space-y-2">
          {data.checklist.map((item) => {
            const isDone = completedSet.has(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  onClick={() => toggleChallengeItem(data.id, item.id)}
                  className={`flex w-full items-start gap-3 rounded-xl px-3.5 py-3 text-left transition-colors ${
                    isDone
                      ? "bg-[var(--emerald)]/10 text-[var(--text-primary)]"
                      : "bg-[var(--bg-elevated)]/70 text-[var(--text-primary)] hover:bg-[var(--accent-soft)]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors ${
                      isDone
                        ? "bg-[var(--emerald)] text-white"
                        : "bg-[var(--bg-surface)] ring-1 ring-[var(--border-strong)]"
                    }`}
                  >
                    {isDone && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <span
                    className={`min-w-0 flex-1 text-base leading-[1.6] ${
                      isDone ? "text-[var(--text-secondary)] line-through decoration-[var(--emerald)]/60" : ""
                    }`}
                  >
                    <InlineRichText text={item.text} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Completion Banner */}
      {isAllDone && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2.5 rounded-r-xl border-l-[3px] border-[var(--emerald)] bg-[var(--emerald)]/10 px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
        >
          <CheckCircle2
            className="h-4.5 w-4.5 shrink-0 text-[var(--emerald)]"
            aria-hidden="true"
          />
          <span>
            Keren! Semua langkah tantangan ini selesai. Kamu siap lanjut ke tantangan berikutnya.
          </span>
        </div>
      )}

      {/* Action Bar: Progressive Hints & Hidden Solution Toggle */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-5">
        {totalHints > 0 && (
          <button
            type="button"
            onClick={handleRevealNextHint}
            disabled={!hasMoreHints}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              hasMoreHints
                ? "bg-[var(--amber)]/12 text-[var(--amber)] hover:bg-[var(--amber)]/20"
                : "cursor-not-allowed bg-[var(--bg-elevated)] text-[var(--text-muted)] opacity-75"
            }`}
          >
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>
              {hasMoreHints
                ? `Buka Petunjuk (${revealedHints + 1}/${totalHints})`
                : `Semua Petunjuk Terbuka (${totalHints}/${totalHints})`}
            </span>
          </button>
        )}

        {revealedHints > 0 && (
          <button
            type="button"
            onClick={() => setRevealedHints(0)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            Sembunyikan Petunjuk
          </button>
        )}

        <button
          type="button"
          aria-expanded={showSolution}
          onClick={() => setShowSolution((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors sm:ml-auto ${
            showSolution
              ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)]"
              : "bg-[var(--accent-btn)] text-white shadow-sm hover:bg-[var(--accent-btn-hover)]"
          }`}
        >
          {showSolution ? (
            <>
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              <span>Sembunyikan Solusi</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Lihat Contoh Solusi</span>
            </>
          )}
        </button>
      </div>

      {/* Progressive Hints Panel */}
      {revealedHints > 0 && (
        <div className="mt-5">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--amber)]">
            Petunjuk Terbuka ({revealedHints}/{totalHints})
          </p>
          <ul className="space-y-2.5">
            <AnimatePresence initial={false}>
              {data.hints.slice(0, revealedHints).map((hint, idx) => (
                <m.li
                  key={`${data.id}-hint-${idx}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-r-xl border-l-[3px] border-[var(--amber)] bg-[var(--amber)]/[0.06] py-3 pr-4 pl-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-[var(--amber)]">
                    Petunjuk {idx + 1}
                  </p>
                  <p className="mt-1 max-w-[65ch] text-[0.95rem] leading-[1.68] text-[var(--text-primary)] sm:text-base">
                    <InlineRichText text={hint} />
                  </p>
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      )}

      {/* Hidden Solution Panel */}
      <AnimatePresence initial={false}>
        {showSolution && (
          <m.div
            key={`${data.id}-solution`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 space-y-4"
          >
            <div className="overflow-hidden rounded-xl bg-[var(--bg-code)] text-[#F3ECE6]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[var(--bg-code-elevated)] px-3.5 py-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#B9AA9E]">
                  <Code2 className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                  <span>{data.solutionFilename ?? "src/main.rs"}</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopySolution}
                  aria-label={`Salin kode solusi ${data.title}`}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    isCopied
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-white/10 text-[#ECE7E1] hover:bg-white/18"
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
                      <span>Salin Solusi</span>
                    </>
                  )}
                </button>
              </div>

              <div className="code-scroll overflow-x-auto py-3.5 font-mono text-[13px] leading-6">
                {solutionLines.map((line, lineIdx) => (
                  <div key={lineIdx} className="flex min-w-max items-center px-3.5">
                    <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-xs text-[#6D6057]">
                      {lineIdx + 1}
                    </span>
                    <code className="whitespace-pre pr-4">
                      {highlightRustLine(line)}
                    </code>
                  </div>
                ))}
              </div>

              {copyError && (
                <p
                  role="status"
                  className="border-t border-white/10 bg-rose-500/10 px-3.5 py-1.5 text-xs text-rose-300"
                >
                  Gagal menyalin otomatis. Silakan blok dan salin kode secara manual.
                </p>
              )}
            </div>

            <div className="rounded-r-xl border-l-[3px] border-[var(--accent)] bg-[var(--bg-elevated)]/70 px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">
                Penjelasan Solusi
              </p>
              <p className="mt-1 max-w-[65ch] text-[0.95rem] leading-[1.68] text-[var(--text-secondary)] sm:text-base">
                <InlineRichText text={data.solutionExplanation} />
              </p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
