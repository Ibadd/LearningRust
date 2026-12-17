"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { InlineRichText } from "@/components/ui/InlineRichText";
import { copyTextToClipboard } from "@/lib/clipboard";
import {
  resetSetupSteps,
  toggleSetupStep,
  useSetupCompletedSteps,
} from "@/lib/setup-store";
import { useIsHydrated } from "@/lib/theme-store";
import type { SetupWalkthroughData } from "@/types/course";

interface SetupWalkthroughProps {
  data: SetupWalkthroughData;
}

export function SetupWalkthrough({ data }: SetupWalkthroughProps) {
  const hydrated = useIsHydrated();
  const completedSteps = useSetupCompletedSteps(data.id);

  const initialPlatformId =
    data.platforms.find((p) => p.id === data.defaultPlatformId)?.id ??
    data.platforms[0]?.id ??
    "";
  const [activePlatformId, setActivePlatformId] = useState(initialPlatformId);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyErrorKey, setCopyErrorKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const activePlatform =
    data.platforms.find((platform) => platform.id === activePlatformId) ??
    data.platforms[0];

  if (!activePlatform) {
    return null;
  }

  const completedSet = new Set(hydrated ? completedSteps : []);
  const totalSteps = activePlatform.steps.length;
  const completedCount = activePlatform.steps.filter((step) =>
    completedSet.has(step.id)
  ).length;
  const progressRatio = totalSteps > 0 ? completedCount / totalSteps : 0;
  const isAllDone = totalSteps > 0 && completedCount === totalSteps;

  const handleCopyCommand = (key: string, command: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    // Invoke clipboard write synchronously inside click handler before awaiting.
    void copyTextToClipboard(command).then((ok) => {
      if (ok) {
        setCopyErrorKey(null);
        setCopiedKey(key);
        timerRef.current = window.setTimeout(() => {
          setCopiedKey(null);
        }, 1800);
      } else {
        setCopiedKey(null);
        setCopyErrorKey(key);
        timerRef.current = window.setTimeout(() => {
          setCopyErrorKey(null);
        }, 2800);
      }
    });
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    if (data.platforms.length <= 1) {
      return;
    }
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % data.platforms.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + data.platforms.length) % data.platforms.length;
    }
    if (nextIndex === null) {
      return;
    }
    event.preventDefault();
    const nextPlatform = data.platforms[nextIndex];
    if (nextPlatform) {
      setActivePlatformId(nextPlatform.id);
      tabRefs.current[nextPlatform.id]?.focus();
    }
  };

  return (
    <section
      aria-label={data.title}
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-7"
    >
      {/* Header & Mini Progress */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{data.badge ?? "Panduan Instalasi"}</span>
          </div>
          <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            <InlineRichText text={data.title} />
          </h2>
          {data.subtitle && (
            <p className="mt-1.5 max-w-[65ch] text-base leading-[1.7] text-[var(--text-secondary)]">
              <InlineRichText text={data.subtitle} />
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">
                {completedCount}/{totalSteps}
              </strong>{" "}
              langkah selesai
            </span>
            {hydrated && completedCount > 0 && (
              <button
                type="button"
                onClick={() => resetSetupSteps(data.id)}
                aria-label="Reset progres checklist instalasi"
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
            aria-label="Progres langkah instalasi"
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

      {/* OS Selector Tabs */}
      {data.platforms.length > 0 && (
        <div
          role="tablist"
          aria-label="Pilih sistem operasi"
          className="mt-5 inline-flex flex-wrap items-center gap-1 rounded-xl bg-[var(--bg-elevated)] p-1"
        >
          {data.platforms.map((platform, index) => {
            const isSelected = platform.id === activePlatform.id;
            return (
              <button
                key={platform.id}
                ref={(el) => {
                  tabRefs.current[platform.id] = el;
                }}
                id={`${data.id}-tab-${platform.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`${data.id}-panel-${platform.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActivePlatformId(platform.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`relative rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  isSelected
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isSelected && (
                  <m.span
                    layoutId={`${data.id}-os-pill`}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 rounded-lg bg-[var(--accent-btn)]"
                  />
                )}
                <span className="relative z-10">{platform.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Steps List */}
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={activePlatform.id}
          id={`${data.id}-panel-${activePlatform.id}`}
          role="tabpanel"
          aria-labelledby={`${data.id}-tab-${activePlatform.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          <ol className="divide-y divide-[var(--border-subtle)]/75">
            {activePlatform.steps.map((step, index) => {
              const isDone = completedSet.has(step.id);

              return (
                <li
                  key={`${activePlatform.id}-${step.id}`}
                  className="py-5 first:pt-1 last:pb-1"
                >
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <button
                      type="button"
                      aria-pressed={isDone}
                      aria-label={`Tandai langkah ${index + 1}: ${step.title.replace(/`/g, "")} selesai`}
                      onClick={() => toggleSetupStep(data.id, step.id)}
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                        isDone
                          ? "bg-[var(--emerald)] text-white"
                          : "bg-[var(--bg-elevated)] text-[var(--text-primary)] ring-1 ring-[var(--border-strong)] hover:ring-[var(--accent)]"
                      }`}
                    >
                      {isDone ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <span>{index + 1}</span>
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleSetupStep(data.id, step.id)}
                          className="text-left font-display text-base font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-[1.0625rem]"
                        >
                          <InlineRichText text={step.title} />
                        </button>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--emerald)]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Selesai
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 max-w-[65ch] text-base leading-[1.7] text-[var(--text-secondary)]">
                        <InlineRichText text={step.description} />
                      </p>

                      {step.links && step.links.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {step.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}

                      {step.commands && step.commands.length > 0 && (
                        <div className="mt-3.5 space-y-2.5">
                          {step.commands.map((cmd, cmdIndex) => {
                            const cmdKey = `${activePlatform.id}-${step.id}-${cmdIndex}`;
                            const isCopied = copiedKey === cmdKey;
                            const isCopyError = copyErrorKey === cmdKey;

                            return (
                              <div
                                key={cmdKey}
                                className="overflow-hidden rounded-xl bg-[var(--bg-code)] text-[#F3ECE6]"
                              >
                                {cmd.label && (
                                  <div className="border-b border-white/10 bg-[var(--bg-code-elevated)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#B9AA9E]">
                                    {cmd.label}
                                  </div>
                                )}

                                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                                  <div className="code-scroll flex min-w-0 flex-1 items-center gap-2 overflow-x-auto font-mono text-[13.5px] leading-6">
                                    <span
                                      className="select-none text-[#8C7D72]"
                                      aria-hidden="true"
                                    >
                                      $
                                    </span>
                                    <code className="whitespace-pre pr-2">
                                      {cmd.command}
                                    </code>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleCopyCommand(cmdKey, cmd.command)
                                    }
                                    aria-label={`Salin perintah ${cmd.command}`}
                                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                                      isCopied
                                        ? "bg-emerald-500/20 text-emerald-300"
                                        : "bg-white/10 text-[#ECE7E1] hover:bg-white/18"
                                    }`}
                                  >
                                    {isCopied ? (
                                      <>
                                        <Check
                                          className="h-3.5 w-3.5"
                                          aria-hidden="true"
                                        />
                                        <span>Tersalin</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy
                                          className="h-3.5 w-3.5"
                                          aria-hidden="true"
                                        />
                                        <span>Salin</span>
                                      </>
                                    )}
                                  </button>
                                </div>

                                {cmd.expectedOutput && (
                                  <div className="border-t border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#998F85]">
                                      Contoh output sukses:
                                    </p>
                                    <pre className="code-scroll mt-1 overflow-x-auto font-mono text-xs leading-5 text-emerald-300/90">
                                      {cmd.expectedOutput}
                                    </pre>
                                  </div>
                                )}

                                {isCopyError && (
                                  <p
                                    role="status"
                                    className="border-t border-white/10 bg-rose-500/10 px-3.5 py-1.5 text-xs text-rose-300"
                                  >
                                    Gagal menyalin otomatis. Silakan blok dan salin perintah secara manual.
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {step.note && (
                        <p className="mt-3 max-w-[65ch] border-l-2 border-[var(--border-strong)] pl-3 text-[0.94rem] leading-relaxed text-[var(--text-muted)]">
                          <InlineRichText text={step.note} />
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </m.div>
      </AnimatePresence>

      {/* Completion Confirmation */}
      {isAllDone && (
        <div
          role="status"
          className="mt-5 flex items-center gap-2.5 rounded-r-xl border-l-[3px] border-[var(--emerald)] bg-[var(--emerald)]/10 px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
        >
          <CheckCircle2
            className="h-4.5 w-4.5 shrink-0 text-[var(--emerald)]"
            aria-hidden="true"
          />
          <span>
            Mantap! Semua langkah instalasi lokal selesai. Kamu siap lanjut menjalankan proyek Cargo.
          </span>
        </div>
      )}

      {/* Lightweight Skip Note (Rust Playground fallback) */}
      {data.skipNote && (
        <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            <InlineRichText text={data.skipNote.title} />
          </p>
          <p className="mt-1 max-w-[65ch] text-[0.95rem] leading-[1.68] text-[var(--text-secondary)]">
            <InlineRichText text={data.skipNote.body} />
            {data.skipNote.linkHref && data.skipNote.linkLabel && (
              <>
                {" "}
                <a
                  href={data.skipNote.linkHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition-colors hover:text-[var(--accent-strong)]"
                >
                  <span>{data.skipNote.linkLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </>
            )}
          </p>
        </div>
      )}
    </section>
  );
}
