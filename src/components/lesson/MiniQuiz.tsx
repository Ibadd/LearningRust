"use client";

import { useState } from "react";
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { InlineRichText } from "@/components/ui/InlineRichText";
import { highlightRustLine } from "@/lib/rust-highlight";
import type { MiniQuizData } from "@/types/course";

interface MiniQuizProps {
  data: MiniQuizData;
}

const KIND_LABELS: Record<MiniQuizData["kind"], string> = {
  "guess-output": "Tebak Output",
  "find-error": "Temukan Error",
  "concept-check": "Cek Pemahaman",
};

export function MiniQuiz({ data }: MiniQuizProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const hasAnswered = selectedId !== null;
  const isCorrect = selectedId === data.correctOptionId;
  const codeLines = data.codeSnippet ? data.codeSnippet.split("\n") : [];

  return (
    <section
      aria-label={data.title}
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--amber)]">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {KIND_LABELS[data.kind]}
        </span>

        {hasAnswered && (
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Coba Lagi
          </button>
        )}
      </div>

      <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
        <InlineRichText text={data.title} />
      </h3>
      <p className="mt-2 max-w-[65ch] text-base leading-[1.7] text-[var(--text-secondary)]">
        <InlineRichText text={data.prompt} />
      </p>

      {codeLines.length > 0 && (
        <div className="code-scroll mt-4 overflow-x-auto rounded-xl bg-[var(--bg-code)] py-3.5 font-mono text-[13px] leading-6 text-[#F3ECE6]">
          {codeLines.map((line, index) => (
            <div key={index} className="flex min-w-max items-center px-3.5">
              {data.showLineNumbers && (
                <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-xs text-[#6D6057]">
                  {index + 1}
                </span>
              )}
              <code className="whitespace-pre pr-4">
                {highlightRustLine(line)}
              </code>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 space-y-2.5">
        {data.options.map((option, idx) => {
          const isSelected = selectedId === option.id;
          const isOptionCorrect = option.id === data.correctOptionId;

          let optionStyle =
            "border-transparent bg-[var(--bg-elevated)]/70 hover:border-[var(--accent)]/40 hover:bg-[var(--accent-soft)]";

          if (hasAnswered) {
            if (isOptionCorrect) {
              optionStyle =
                "border-[var(--emerald)]/60 bg-[var(--emerald)]/12 text-[var(--text-primary)]";
            } else if (isSelected && !isOptionCorrect) {
              optionStyle =
                "border-[var(--rose)]/60 bg-[var(--rose)]/12 text-[var(--text-primary)]";
            } else {
              optionStyle =
                "border-transparent bg-[var(--bg-elevated)]/35 opacity-65";
            }
          }

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(option.id)}
              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 ${optionStyle}`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--bg-surface)] font-mono text-xs font-bold text-[var(--text-secondary)]">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="min-w-0 flex-1 text-base leading-[1.6] text-[var(--text-primary)]">
                <InlineRichText text={option.label} />
              </span>
              {hasAnswered && isOptionCorrect && (
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--emerald)]"
                  aria-hidden="true"
                />
              )}
              {hasAnswered && isSelected && !isOptionCorrect && (
                <XCircle
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--rose)]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {hasAnswered && (
          <m.div
            key={selectedId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className={`mt-5 rounded-r-xl border-l-[3px] px-4 py-3.5 ${
              isCorrect
                ? "border-[var(--emerald)] bg-[var(--emerald)]/10"
                : "border-[var(--rose)] bg-[var(--rose)]/10"
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isCorrect ? (
                <CheckCircle2
                  className="mt-1 h-4.5 w-4.5 shrink-0 text-[var(--emerald)]"
                  aria-hidden="true"
                />
              ) : (
                <XCircle
                  className="mt-1 h-4.5 w-4.5 shrink-0 text-[var(--rose)]"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0">
                <p className="text-base font-bold text-[var(--text-primary)]">
                  {isCorrect
                    ? "Benar! Pemahamanmu pas."
                    : "Belum tepat — ini penjelasannya:"}
                </p>
                <p className="mt-1 max-w-[65ch] text-base leading-[1.7] text-[var(--text-secondary)]">
                  <InlineRichText text={data.explanation} />
                </p>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
