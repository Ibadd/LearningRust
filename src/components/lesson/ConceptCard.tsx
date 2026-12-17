"use client";

import { useState } from "react";
import { AlertTriangle, BookMarked, Info, Lightbulb, Sparkles } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { InlineRichText } from "@/components/ui/InlineRichText";
import type { ConceptCardData } from "@/types/course";

interface ConceptCardProps {
  data: ConceptCardData;
  showTopDivider?: boolean;
}

export function ConceptCard({ data, showTopDivider = false }: ConceptCardProps) {
  const [selectedTerm, setSelectedTerm] = useState<string | null>(
    data.glossary?.[0]?.term ?? null
  );

  const activeGlossaryItem = data.glossary?.find(
    (item) => item.term === selectedTerm
  );

  return (
    <m.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className={
        showTopDivider ? "border-t border-[var(--border-subtle)] pt-10" : ""
      }
    >
      <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{data.badge}</span>
      </div>

      <h2 className="mt-2 max-w-[65ch] font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.625rem]">
        <InlineRichText text={data.title} />
      </h2>

      <p className="mt-3 max-w-[65ch] text-base leading-[1.72] text-[var(--text-secondary)] sm:text-[1.03rem]">
        <InlineRichText text={data.summary} />
      </p>

      {data.analogy && (
        <div className="mt-6 max-w-[65ch] rounded-r-xl border-l-[3px] border-[var(--amber)] bg-[var(--amber)]/[0.06] py-3.5 pr-4 pl-4">
          <div className="flex items-start gap-2.5">
            <Lightbulb
              className="mt-1 h-4 w-4 shrink-0 text-[var(--amber)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--amber)]">
                <InlineRichText text={data.analogy.title} />
              </p>
              <p className="mt-1.5 text-base leading-[1.7] text-[var(--text-primary)]">
                <InlineRichText text={data.analogy.body} />
              </p>
            </div>
          </div>
        </div>
      )}

      {data.keyPoints && data.keyPoints.length > 0 && (
        <ul className="mt-6 max-w-[65ch] space-y-4">
          {data.keyPoints.map((point) => (
            <li
              key={point.label}
              className="border-l-2 border-[var(--border-strong)] pl-4"
            >
              <p className="text-base font-semibold text-[var(--text-primary)]">
                <InlineRichText text={point.label} />
              </p>
              <p className="mt-1 text-base leading-[1.7] text-[var(--text-secondary)]">
                <InlineRichText text={point.text} />
              </p>
            </li>
          ))}
        </ul>
      )}

      {data.glossary && data.glossary.length > 0 && (
        <div className="mt-7 max-w-[65ch] border-t border-[var(--border-subtle)]/80 pt-5">
          <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            <BookMarked className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Istilah Singkat (klik untuk lihat arti)</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {data.glossary.map((item) => {
              const isSelected = selectedTerm === item.term;
              return (
                <button
                  key={item.term}
                  type="button"
                  aria-expanded={isSelected}
                  onClick={() => {
                    setSelectedTerm(isSelected ? null : item.term);
                  }}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/40"
                      : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.term}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeGlossaryItem && (
              <m.div
                key={activeGlossaryItem.term}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 rounded-r-lg border-l-2 border-[var(--accent)] bg-[var(--bg-elevated)]/70 px-4 py-3 text-[0.95rem] leading-[1.68] text-[var(--text-secondary)] sm:text-base"
              >
                <span className="font-mono font-semibold text-[var(--accent)]">
                  {activeGlossaryItem.term}
                </span>
                <span className="mx-1.5 text-[var(--text-muted)]">—</span>
                <span>
                  <InlineRichText text={activeGlossaryItem.meaning} />
                </span>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {data.callout && (
        <div
          className={`mt-6 flex max-w-[65ch] items-start gap-3 rounded-r-xl border-l-[3px] py-3.5 pr-4 pl-4 text-base leading-[1.68] ${
            data.callout.tone === "warning"
              ? "border-[var(--rose)] bg-[var(--rose)]/8 text-[var(--text-primary)]"
              : data.callout.tone === "tip"
                ? "border-[var(--emerald)] bg-[var(--emerald)]/8 text-[var(--text-primary)]"
                : "border-[var(--sky)] bg-[var(--sky)]/8 text-[var(--text-primary)]"
          }`}
        >
          {data.callout.tone === "warning" ? (
            <AlertTriangle
              className="mt-1 h-4 w-4 shrink-0 text-[var(--rose)]"
              aria-hidden="true"
            />
          ) : (
            <Info
              className={`mt-1 h-4 w-4 shrink-0 ${
                data.callout.tone === "tip"
                  ? "text-[var(--emerald)]"
                  : "text-[var(--sky)]"
              }`}
              aria-hidden="true"
            />
          )}
          <div className="min-w-0">
            <p className="font-semibold text-[var(--text-primary)]">
              <InlineRichText text={data.callout.title} />
            </p>
            <p className="mt-1 text-[var(--text-secondary)]">
              <InlineRichText text={data.callout.body} />
            </p>
          </div>
        </div>
      )}
    </m.article>
  );
}
