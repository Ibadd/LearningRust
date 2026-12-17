"use client";

import { useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HardDrive,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { InlineRichText } from "@/components/ui/InlineRichText";
import { highlightRustLine } from "@/lib/rust-highlight";
import type {
  CodeWalkthroughData,
  VariableState,
  VariableStatus,
  WalkthroughStep,
} from "@/types/course";
import { PlaygroundButton } from "./PlaygroundButton";

interface CodeWalkthroughProps {
  data: CodeWalkthroughData;
}

interface HeapBlockSummary {
  heapId: string;
  heapValue: string;
  owners: string[];
  borrowers: string[];
  droppedOnly: boolean;
}

const STATUS_META: Record<
  VariableStatus,
  { label: string; pillClass: string; rowClass: string }
> = {
  active: {
    label: "Aktif",
    pillClass: "bg-[var(--emerald)]/15 text-[var(--emerald)]",
    rowClass: "border-l-[var(--emerald)] bg-[var(--bg-elevated)]/70",
  },
  mutated: {
    label: "Diubah",
    pillClass: "bg-[var(--amber)]/15 text-[var(--amber)]",
    rowClass: "border-l-[var(--amber)] bg-[var(--amber)]/8",
  },
  moved: {
    label: "Dipindah (Invalid)",
    pillClass: "bg-[var(--rose)]/15 text-[var(--rose)]",
    rowClass: "border-l-[var(--rose)] bg-[var(--rose)]/6 opacity-80",
  },
  borrowed: {
    label: "Dipinjam (&)",
    pillClass: "bg-[var(--sky)]/15 text-[var(--sky)]",
    rowClass: "border-l-[var(--sky)] bg-[var(--sky)]/8",
  },
  cloned: {
    label: "Salinan",
    pillClass: "bg-[var(--accent-soft)] text-[var(--accent)]",
    rowClass: "border-l-[var(--accent)] bg-[var(--accent-soft)]",
  },
  dropped: {
    label: "Dibersihkan",
    pillClass: "bg-[var(--bg-surface)] text-[var(--text-muted)]",
    rowClass: "border-l-[var(--border-strong)] bg-[var(--bg-elevated)]/45 opacity-70",
  },
  error: {
    label: "Ditolak Compiler",
    pillClass: "bg-[var(--rose)]/20 text-[var(--rose)]",
    rowClass: "border-l-[var(--rose)] bg-[var(--rose)]/10",
  },
};

function summarizeHeapBlocks(variables: VariableState[]): HeapBlockSummary[] {
  const map = new Map<string, HeapBlockSummary>();

  for (const variable of variables) {
    if (!variable.heapId) {
      continue;
    }
    const existing = map.get(variable.heapId) ?? {
      heapId: variable.heapId,
      heapValue: variable.heapValue ?? "...",
      owners: [],
      borrowers: [],
      droppedOnly: true,
    };

    if (variable.heapValue && existing.heapValue === "...") {
      existing.heapValue = variable.heapValue;
    }

    if (variable.status === "borrowed") {
      existing.borrowers.push(variable.name);
      existing.droppedOnly = false;
    } else if (
      variable.status === "active" ||
      variable.status === "cloned" ||
      variable.status === "mutated"
    ) {
      existing.owners.push(variable.name);
      existing.droppedOnly = false;
    }

    map.set(variable.heapId, existing);
  }

  return Array.from(map.values());
}

function getLineAccentClasses(
  isHighlighted: boolean,
  status: WalkthroughStep["lineStatus"]
): string {
  if (!isHighlighted) {
    return "border-l-2 border-l-transparent hover:bg-white/[0.03]";
  }
  switch (status) {
    case "error":
      return "border-l-2 border-l-rose-400 bg-rose-500/15";
    case "warning":
      return "border-l-2 border-l-amber-400 bg-amber-500/14";
    case "success":
      return "border-l-2 border-l-emerald-400 bg-emerald-500/14";
    default:
      return "border-l-2 border-l-orange-400 bg-orange-500/15";
  }
}

export function CodeWalkthrough({ data }: CodeWalkthroughProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const totalSteps = data.steps.length;
  const safeIndex = Math.min(Math.max(stepIndex, 0), Math.max(totalSteps - 1, 0));
  const currentStep = data.steps[safeIndex];
  const lines = data.code.split("\n");

  if (!currentStep) {
    return null;
  }

  const highlightedSet = new Set(currentStep.highlightLines);
  const variables = currentStep.variables ?? [];
  const heapBlocks = summarizeHeapBlocks(variables);

  const goPrev = () => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <section
      aria-label={data.title}
      onKeyDown={handleKeyDown}
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Code Walkthrough Interaktif</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
            <InlineRichText text={data.title} />
          </h3>
          {data.subtitle && (
            <p className="mt-1.5 max-w-[65ch] text-base leading-[1.68] text-[var(--text-secondary)]">
              <InlineRichText text={data.subtitle} />
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)]">
            Langkah {safeIndex + 1}/{totalSteps}
          </span>
          <button
            type="button"
            onClick={() => setStepIndex(0)}
            disabled={safeIndex === 0}
            aria-label="Ulangi walkthrough dari langkah pertama"
            title="Reset ke langkah 1"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Step selector bar */}
      <div
        role="tablist"
        aria-label="Daftar langkah walkthrough"
        className="mt-5 flex flex-wrap items-center gap-1.5"
      >
        {data.steps.map((step, index) => {
          const isCurrent = index === safeIndex;
          return (
            <button
              key={`${data.id}-step-${index}`}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setStepIndex(index)}
              className={`relative rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                isCurrent
                  ? "text-white"
                  : index < safeIndex
                    ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)]"
                    : "bg-[var(--bg-elevated)]/60 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isCurrent && (
                <m.span
                  layoutId={`${data.id}-step-pill`}
                  transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }}
                  className="absolute inset-0 rounded-lg bg-[var(--accent-btn)]"
                />
              )}
              <span className="relative z-10">
                {index + 1}. {(step.title.split(":")[0] ?? step.title).replace(/`/g, "")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main split view */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-start">
        {/* Code Panel */}
        <div className="min-w-0 overflow-hidden rounded-xl bg-[var(--bg-code)] text-[#F3ECE6]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[var(--bg-code-elevated)] px-3.5 py-2">
            <div className="flex items-center gap-2">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
              </span>
              <span className="font-mono text-xs text-[#B9AA9E]">
                {data.filename}
              </span>
            </div>
            {data.playgroundCode && (
              <PlaygroundButton
                code={data.playgroundCode}
                label="Playground"
                variant="compact"
              />
            )}
          </div>

          <div className="code-scroll overflow-x-auto py-3.5 font-mono text-[13px] leading-6">
            {lines.map((line, index) => {
              const lineNumber = index + 1;
              const isHighlighted = highlightedSet.has(lineNumber);
              return (
                <div
                  key={lineNumber}
                  className={`flex min-w-max items-center px-3 transition-colors duration-200 ${getLineAccentClasses(
                    isHighlighted,
                    currentStep.lineStatus
                  )}`}
                >
                  <span
                    className={`mr-4 inline-block w-6 shrink-0 select-none text-right text-xs ${
                      isHighlighted
                        ? "font-bold text-orange-300"
                        : "text-[#6D6057]"
                    }`}
                  >
                    {lineNumber}
                  </span>
                  <code className="whitespace-pre pr-4">
                    {highlightRustLine(line)}
                  </code>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[var(--bg-code-elevated)] px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={safeIndex === 0}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#F6EFE9] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={safeIndex >= totalSteps - 1}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-[var(--accent-btn)] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-btn-hover)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Berikutnya
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <span className="hidden text-[11px] text-[#8C7D72] sm:inline">
              Tip: gunakan tombol panah ← / →
            </span>
          </div>
        </div>

        {/* State & Memory Visualization Panel (Flat Hierarchy) */}
        <div className="min-w-0 space-y-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-1">
          <AnimatePresence mode="wait">
            <m.div
              key={`${data.id}-desc-${safeIndex}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-r-lg border-l-[3px] px-4 py-3.5 ${
                currentStep.lineStatus === "error"
                  ? "border-[var(--rose)] bg-[var(--rose)]/8"
                  : currentStep.lineStatus === "warning"
                    ? "border-[var(--amber)] bg-[var(--amber)]/8"
                    : currentStep.lineStatus === "success"
                      ? "border-[var(--emerald)] bg-[var(--emerald)]/8"
                      : "border-[var(--accent)] bg-[var(--bg-elevated)]/75"
              }`}
            >
              <p className="text-base font-bold text-[var(--text-primary)]">
                <InlineRichText text={currentStep.title} />
              </p>
              <p className="mt-1.5 text-[0.95rem] leading-[1.68] text-[var(--text-secondary)] sm:text-base">
                <InlineRichText text={currentStep.description} />
              </p>
            </m.div>
          </AnimatePresence>

          {/* Variables (Stack & References) */}
          <div className="border-t border-[var(--border-subtle)]/75 pt-4">
            <p className="mb-2.5 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">
              <span>Status Variabel (Stack)</span>
              <span>{variables.length} aktif/tercatat</span>
            </p>

            {variables.length === 0 ? (
              <p className="rounded-lg bg-[var(--bg-elevated)]/60 px-3.5 py-2.5 text-sm text-[var(--text-muted)]">
                Belum ada variabel yang dibuat pada langkah ini.
              </p>
            ) : (
              <div className="space-y-2">
                {variables.map((variable) => {
                  const meta = STATUS_META[variable.status];
                  const isMoved = variable.status === "moved";
                  return (
                    <m.div
                      layout
                      key={`${variable.name}-${variable.typeLabel}`}
                      transition={{ type: "spring", stiffness: 360, damping: 30, mass: 0.8 }}
                      className={`rounded-lg border-l-2 px-3.5 py-2.5 ${meta.rowClass}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                            {variable.name}
                          </span>
                          <span className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                            {variable.typeLabel}
                          </span>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${meta.pillClass}`}
                        >
                          {meta.label}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-xs">
                        <ArrowRight
                          className="h-3 w-3 shrink-0 text-[var(--text-muted)]"
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isMoved
                              ? "text-[var(--rose)] line-through"
                              : "font-semibold text-[var(--text-primary)]"
                          }
                        >
                          {variable.value}
                        </span>
                      </div>

                      {variable.note && (
                        <p className="mt-1 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
                          <InlineRichText text={variable.note} />
                        </p>
                      )}
                    </m.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Heap Memory Blocks */}
          {heapBlocks.length > 0 && (
            <div className="border-t border-[var(--border-subtle)]/75 pt-4">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">
                <HardDrive className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Memori Heap (Data Teks Dinamis)</span>
              </p>

              <div className="space-y-2">
                {heapBlocks.map((block) => (
                  <m.div
                    layout
                    key={block.heapId}
                    transition={{ type: "spring", stiffness: 360, damping: 30, mass: 0.8 }}
                    className={`rounded-lg px-3.5 py-2.5 ${
                      block.droppedOnly
                        ? "bg-[var(--bg-elevated)]/60 opacity-65"
                        : "bg-[var(--accent-soft)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--accent)]">
                        {block.heapId}
                      </span>
                      <span className="rounded bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                        {block.heapValue}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px]">
                      {block.owners.map((owner) => (
                        <span
                          key={owner}
                          className="rounded-md bg-[var(--emerald)]/15 px-2 py-0.5 font-mono font-semibold text-[var(--emerald)]"
                        >
                          Pemilik: {owner}
                        </span>
                      ))}
                      {block.borrowers.map((borrower) => (
                        <span
                          key={borrower}
                          className="rounded-md bg-[var(--sky)]/15 px-2 py-0.5 font-mono font-semibold text-[var(--sky)]"
                        >
                          Dipinjam oleh: {borrower}
                        </span>
                      ))}
                      {block.droppedOnly && (
                        <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[var(--text-muted)]">
                          Memori sudah dilepas otomatis
                        </span>
                      )}
                    </div>
                  </m.div>
                ))}
              </div>
            </div>
          )}

          {/* Console / Compiler Output */}
          {currentStep.consoleOutput && currentStep.consoleOutput.length > 0 && (
            <div className="overflow-hidden rounded-xl bg-[var(--bg-code)] text-[#E6DDD5]">
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-[var(--bg-code-elevated)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#B9AA9E]">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Output Terminal / Compiler</span>
              </div>
              <pre className="code-scroll overflow-x-auto p-3 font-mono text-xs leading-5">
                {currentStep.consoleOutput.map((line, lineIdx) => {
                  const isErr = line.startsWith("error[");
                  const isHelp = line.startsWith("help:");
                  return (
                    <span
                      key={lineIdx}
                      className={`block ${
                        isErr
                          ? "font-semibold text-rose-300"
                          : isHelp
                            ? "font-semibold text-emerald-300"
                            : "text-[#E6DDD5]"
                      }`}
                    >
                      {line}
                    </span>
                  );
                })}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
