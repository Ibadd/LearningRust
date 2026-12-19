"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  FileDown,
  NotebookPen,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { copyTextToClipboard } from "@/lib/clipboard";
import {
  clearLessonNote,
  getNotesMapForLang,
  saveLessonNote,
  useLessonNote,
  useNotesCountForLang,
} from "@/lib/notes-store";
import {
  MAX_NOTE_CONTENT_LENGTH,
  type LessonNoteEntry,
} from "@/lib/storage";
import { useIsHydrated } from "@/lib/theme-store";
import type { LanguageCourse, LessonData, ModuleData } from "@/types/course";

interface LessonNotesProps {
  course: LanguageCourse;
  module: ModuleData;
  lesson: LessonData;
}

const AUTOSAVE_DELAY_MS = 350;

function formatTimeHHMM(isoString: string): string | null {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function formatExportTimestamp(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function buildSingleLessonMarkdown(
  course: LanguageCourse,
  moduleData: ModuleData,
  lesson: LessonData,
  content: string,
  exportedAt: Date
): string {
  return [
    `# ${lesson.title}`,
    "",
    `> **Kursus:** ${course.name} • **Modul ${moduleData.number}:** ${moduleData.title} (Bab ${lesson.order})`,
    `> **Diekspor:** ${formatExportTimestamp(exportedAt)}`,
    "",
    "---",
    "",
    content.trimEnd(),
    "",
  ].join("\n");
}

function formatEntryTimestampLine(updatedAt: string): string | null {
  const parsed = new Date(updatedAt);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return `_Terakhir diubah: ${formatExportTimestamp(parsed)}_`;
}

function buildAllLessonsMarkdown(
  course: LanguageCourse,
  notesMap: Record<string, LessonNoteEntry>,
  exportedAt: Date
): string | null {
  const lessonBySlug = new Map<string, LessonData>();
  for (const item of course.lessons) {
    lessonBySlug.set(item.slug, item);
  }

  const seenSlugs = new Set<string>();
  const bodyBlocks: string[] = [];
  let totalCount = 0;

  for (const mod of course.modules) {
    const moduleEntries: string[] = [];
    for (const slug of mod.lessonSlugs) {
      if (seenSlugs.has(slug)) {
        continue;
      }
      const entry = notesMap[slug];
      if (!entry || entry.content.trim().length === 0) {
        continue;
      }
      const lesson = lessonBySlug.get(slug);
      seenSlugs.add(slug);
      totalCount += 1;

      const heading = lesson
        ? `### Bab ${lesson.order}: ${lesson.title}`
        : `### ${slug}`;
      const tsLine = formatEntryTimestampLine(entry.updatedAt);
      const sectionLines = [heading];
      if (tsLine) {
        sectionLines.push("", tsLine);
      }
      sectionLines.push("", entry.content.trimEnd());
      moduleEntries.push(sectionLines.join("\n"));
    }

    if (moduleEntries.length > 0) {
      bodyBlocks.push(
        `## Modul ${mod.number}: ${mod.title}\n\n${moduleEntries.join("\n\n---\n\n")}`
      );
    }
  }

  const extraCourseEntries: string[] = [];
  for (const lesson of course.lessons) {
    if (seenSlugs.has(lesson.slug)) {
      continue;
    }
    const entry = notesMap[lesson.slug];
    if (!entry || entry.content.trim().length === 0) {
      continue;
    }
    seenSlugs.add(lesson.slug);
    totalCount += 1;

    const tsLine = formatEntryTimestampLine(entry.updatedAt);
    const sectionLines = [`### Bab ${lesson.order}: ${lesson.title}`];
    if (tsLine) {
      sectionLines.push("", tsLine);
    }
    sectionLines.push("", entry.content.trimEnd());
    extraCourseEntries.push(sectionLines.join("\n"));
  }

  const otherEntries: string[] = [];
  for (const [slug, entry] of Object.entries(notesMap)) {
    if (seenSlugs.has(slug) || entry.content.trim().length === 0) {
      continue;
    }
    seenSlugs.add(slug);
    totalCount += 1;

    const tsLine = formatEntryTimestampLine(entry.updatedAt);
    const sectionLines = [`### ${slug}`];
    if (tsLine) {
      sectionLines.push("", tsLine);
    }
    sectionLines.push("", entry.content.trimEnd());
    otherEntries.push(sectionLines.join("\n"));
  }

  const remaining = [...extraCourseEntries, ...otherEntries];
  if (remaining.length > 0) {
    bodyBlocks.push(`## Catatan Lainnya\n\n${remaining.join("\n\n---\n\n")}`);
  }

  if (totalCount === 0) {
    return null;
  }

  return [
    `# Catatan Belajar ${course.name}`,
    "",
    `> **Diekspor:** ${formatExportTimestamp(exportedAt)}`,
    `> **Total Bab Tercatat:** ${totalCount} bab`,
    "",
    "---",
    "",
    bodyBlocks.join("\n\n---\n\n"),
    "",
  ].join("\n");
}

function downloadMarkdownFile(filename: string, markdown: string): void {
  if (typeof document === "undefined") {
    return;
  }
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

export function LessonNotes({ course, module: moduleData, lesson }: LessonNotesProps) {
  const hydrated = useIsHydrated();
  const savedNote = useLessonNote(course.lang, lesson.slug);
  const rawNotesCount = useNotesCountForLang(course.lang);
  const panelId = useId();
  const textareaId = useId();

  const [manualExpanded, setManualExpanded] = useState<boolean | null>(null);
  const [localDraft, setLocalDraft] = useState<string | null>(null);
  const [isPendingSave, setIsPendingSave] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const debounceTimerRef = useRef<number | null>(null);
  const pendingDraftRef = useRef<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      if (pendingDraftRef.current !== null) {
        saveLessonNote(course.lang, lesson.slug, pendingDraftRef.current);
        pendingDraftRef.current = null;
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, [course.lang, lesson.slug]);

  const savedContent = hydrated ? (savedNote?.content ?? "") : "";
  const hasSavedNote =
    hydrated && savedNote !== null && savedNote.content.trim().length > 0;
  const isExpanded = manualExpanded ?? hasSavedNote;
  const value = localDraft ?? savedContent;
  const hasActiveContent = value.trim().length > 0;
  const savedTime =
    hydrated && savedNote ? formatTimeHHMM(savedNote.updatedAt) : null;
  const savedNotesCount = hydrated ? rawNotesCount : 0;

  const totalNotesCount =
    localDraft === null
      ? savedNotesCount
      : !hasSavedNote && hasActiveContent
        ? savedNotesCount + 1
        : hasSavedNote && !hasActiveContent
          ? Math.max(0, savedNotesCount - 1)
          : savedNotesCount;

  const flushPendingSave = (clearLocalOnWhitespace = false): void => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const toSave = pendingDraftRef.current;
    pendingDraftRef.current = null;
    setIsPendingSave(false);
    if (toSave !== null) {
      saveLessonNote(course.lang, lesson.slug, toSave);
      if (clearLocalOnWhitespace || toSave.trim().length > 0 || toSave.length === 0) {
        setLocalDraft(null);
      }
    }
  };

  const handleToggleExpand = (): void => {
    setManualExpanded(!isExpanded);
    setConfirmDelete(false);
  };

  const handleChange = (nextRaw: string): void => {
    const nextValue =
      nextRaw.length > MAX_NOTE_CONTENT_LENGTH
        ? nextRaw.slice(0, MAX_NOTE_CONTENT_LENGTH)
        : nextRaw;

    setManualExpanded((prev) => prev ?? true);
    setLocalDraft(nextValue);
    setIsPendingSave(true);
    setConfirmDelete(false);
    pendingDraftRef.current = nextValue;

    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      const toSave = pendingDraftRef.current;
      pendingDraftRef.current = null;
      if (toSave !== null) {
        saveLessonNote(course.lang, lesson.slug, toSave);
        if (toSave.trim().length > 0 || toSave.length === 0) {
          setLocalDraft(null);
        }
      }
      setIsPendingSave(false);
    }, AUTOSAVE_DELAY_MS);
  };

  const handleBlur = (): void => {
    flushPendingSave(true);
  };

  const handleExportSingle = (): void => {
    if (!hasActiveContent) {
      return;
    }
    flushPendingSave(true);
    const markdown = buildSingleLessonMarkdown(
      course,
      moduleData,
      lesson,
      value,
      new Date()
    );
    downloadMarkdownFile(`${lesson.slug}-catatan.md`, markdown);
  };

  const handleExportAll = (): void => {
    if (totalNotesCount === 0) {
      return;
    }
    flushPendingSave(true);
    const notesMap = getNotesMapForLang(course.lang);
    const markdown = buildAllLessonsMarkdown(course, notesMap, new Date());
    if (!markdown) {
      return;
    }
    downloadMarkdownFile(`catatan-belajar-${course.lang}.md`, markdown);
  };

  const handleCopy = (): void => {
    if (!hasActiveContent) {
      return;
    }
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    // Invoke clipboard write synchronously inside click handler before awaiting.
    void copyTextToClipboard(value).then((ok) => {
      if (ok) {
        setCopyError(false);
        setIsCopied(true);
        copyTimerRef.current = window.setTimeout(() => {
          setIsCopied(false);
        }, 1800);
      } else {
        setIsCopied(false);
        setCopyError(true);
        textareaRef.current?.focus();
        textareaRef.current?.select();
        copyTimerRef.current = window.setTimeout(() => {
          setCopyError(false);
        }, 2800);
      }
    });
  };

  const handleConfirmDelete = (): void => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    pendingDraftRef.current = null;
    setIsPendingSave(false);
    setManualExpanded(true);
    setLocalDraft(null);
    setConfirmDelete(false);
    clearLessonNote(course.lang, lesson.slug);
  };

  const statusText = isPendingSave
    ? "Menyimpan..."
    : hasSavedNote && savedTime
      ? `Tersimpan otomatis • ${savedTime}`
      : hasSavedNote
        ? "Tersimpan otomatis"
        : "Belum ada catatan";

  const statusClass = isPendingSave
    ? "text-[var(--amber)]"
    : hasSavedNote
      ? "text-[var(--emerald)]"
      : "text-[var(--text-muted)]";

  const toggleLabel = isExpanded
    ? "Tutup"
    : hasSavedNote
      ? "Buka Catatan"
      : "Tulis Catatan";

  return (
    <section
      aria-label="Catatan Pribadi Bab Ini"
      className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-7"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <NotebookPen className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
              Catatan Pribadi Bab Ini
            </h2>
            <p className={`text-xs font-medium sm:text-sm ${statusClass}`}>
              {statusText}
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={handleToggleExpand}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:text-sm"
        >
          <span>{toggleLabel}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Collapsible Content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <m.div
            key="notes-body"
            id={panelId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 border-t border-[var(--border-subtle)] pt-5"
          >
            <label htmlFor={textareaId} className="sr-only">
              Catatan pribadi untuk {lesson.title}
            </label>
            <textarea
              ref={textareaRef}
              id={textareaId}
              value={value}
              maxLength={MAX_NOTE_CONTENT_LENGTH}
              onChange={(event) => handleChange(event.target.value)}
              onBlur={handleBlur}
              placeholder="Tulis rangkuman versimu sendiri, istilah penting, atau pertanyaan yang masih mengganjal..."
              className="min-h-[140px] w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-base"
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
              <span>Tersimpan otomatis di browser ini tanpa perlu akun.</span>
              <span className="font-mono">
                {value.length.toLocaleString("id-ID")} /{" "}
                {MAX_NOTE_CONTENT_LENGTH.toLocaleString("id-ID")} karakter
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportSingle}
                disabled={!hasActiveContent}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  hasActiveContent
                    ? "bg-[var(--accent-btn)] text-white shadow-sm hover:bg-[var(--accent-btn-hover)]"
                    : "cursor-not-allowed bg-[var(--bg-elevated)] text-[var(--text-muted)] opacity-70"
                }`}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Export Bab (.md)</span>
              </button>

              <button
                type="button"
                onClick={handleExportAll}
                disabled={totalNotesCount === 0}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  totalNotesCount > 0
                    ? "border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    : "cursor-not-allowed bg-[var(--bg-elevated)] text-[var(--text-muted)] opacity-70"
                }`}
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Export Semua ({totalNotesCount} bab)</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!hasActiveContent}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  !hasActiveContent
                    ? "cursor-not-allowed bg-[var(--bg-elevated)] text-[var(--text-muted)] opacity-70"
                    : isCopied
                      ? "bg-[var(--emerald)]/15 text-[var(--emerald)]"
                      : "bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>

              {(hasActiveContent || hasSavedNote) && (
                <div className="sm:ml-auto">
                  {confirmDelete ? (
                    <div
                      role="group"
                      aria-label="Konfirmasi hapus catatan"
                      className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--rose)]/35 bg-[var(--rose)]/8 px-3 py-1.5"
                    >
                      <span className="text-xs font-semibold text-[var(--rose)]">
                        Yakin hapus?
                      </span>
                      <button
                        type="button"
                        onClick={handleConfirmDelete}
                        className="inline-flex items-center gap-1 rounded-lg bg-[var(--rose)] px-2.5 py-1 text-xs font-bold text-white transition-opacity hover:opacity-90"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ya, Hapus</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Batal</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--rose)] transition-colors hover:bg-[var(--rose)]/10 sm:text-sm"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {copyError && (
              <p
                role="status"
                className="mt-3 rounded-lg bg-[var(--rose)]/10 px-3 py-2 text-xs font-medium text-[var(--rose)]"
              >
                Gagal menyalin otomatis. Teks sudah dipilih agar bisa kamu salin secara manual.
              </p>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
