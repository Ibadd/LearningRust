"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  Terminal,
} from "lucide-react";
import { m } from "motion/react";
import { InlineRichText } from "@/components/ui/InlineRichText";
import {
  toggleLessonCompletion,
  useCompletedSlugs,
} from "@/lib/progress-store";
import { highlightRustLine } from "@/lib/rust-highlight";
import { useIsHydrated } from "@/lib/theme-store";
import type { LanguageCourse, LessonData, ModuleData } from "@/types/course";
import { ChallengeCard } from "./ChallengeCard";
import { CodeWalkthrough } from "./CodeWalkthrough";
import { ConceptCard } from "./ConceptCard";
import { LessonNotes } from "./LessonNotes";
import { MiniQuiz } from "./MiniQuiz";
import { PlaygroundButton } from "./PlaygroundButton";
import { SetupWalkthrough } from "./SetupWalkthrough";

interface LessonViewProps {
  course: LanguageCourse;
  module: ModuleData;
  lesson: LessonData;
  prevLesson: LessonData | null;
  nextLesson: LessonData | null;
}

export function LessonView({
  course,
  module,
  lesson,
  prevLesson,
  nextLesson,
}: LessonViewProps) {
  const hydrated = useIsHydrated();
  const completedSlugs = useCompletedSlugs(course.lang);
  const isCompleted = hydrated && completedSlugs.includes(lesson.slug);

  const handleToggleComplete = () => {
    toggleLessonCompletion(course.lang, lesson.slug);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-muted)]"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded-md transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Roadmap {course.name}
        </Link>
        <span aria-hidden="true">/</span>
        <span>
          Modul {module.number}: {module.title}
        </span>
      </nav>

      {/* Editorial Lesson Header */}
      <m.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-[var(--border-subtle)] pb-8 sm:pb-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
              Modul {module.number} • Bab {lesson.order}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
              <Clock className="h-3.5 w-3.5 text-[var(--amber)]" aria-hidden="true" />
              ~{lesson.estimatedMinutes} menit
            </span>
          </div>

          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--emerald)]/12 px-3 py-1 text-xs font-bold text-[var(--emerald)]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Bab Selesai
            </span>
          )}
        </div>

        <h1 className="mt-4 max-w-[26ch] font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="mt-3 max-w-[65ch] text-base leading-[1.72] text-[var(--text-secondary)] sm:text-[1.0625rem]">
          <InlineRichText text={lesson.subtitle} />
        </p>

        {lesson.objectives.length > 0 && (
          <div className="mt-6 max-w-[65ch] border-l-2 border-[var(--accent)]/60 pl-4 sm:pl-5">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              Target Paham Bab Ini
            </p>
            <ul className="mt-3 space-y-2">
              {lesson.objectives.map((objective) => (
                <li
                  key={objective}
                  className="flex items-start gap-2.5 text-base leading-[1.65] text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>
                    <InlineRichText text={objective} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </m.header>

      {/* Sections */}
      <div className="mt-10 space-y-12">
        {lesson.sections.map((section, index) => {
          switch (section.type) {
            case "concept":
              return (
                <ConceptCard
                  key={section.data.id}
                  data={section.data}
                  showTopDivider={
                    index > 0 && lesson.sections[index - 1]?.type === "concept"
                  }
                />
              );
            case "setup":
              return <SetupWalkthrough key={section.data.id} data={section.data} />;
            case "walkthrough":
              return <CodeWalkthrough key={section.data.id} data={section.data} />;
            case "playground": {
              const snippetLines = section.data.code.split("\n");
              return (
                <section
                  key={section.data.id}
                  aria-label={section.data.title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-7"
                >
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Praktik Langsung</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    <InlineRichText text={section.data.title} />
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-base leading-[1.7] text-[var(--text-secondary)]">
                    <InlineRichText text={section.data.description} />
                  </p>

                  <div className="code-scroll mt-4 overflow-x-auto rounded-xl bg-[var(--bg-code)] py-3.5 font-mono text-[13px] leading-6 text-[#F3ECE6]">
                    {snippetLines.map((line, lineIdx) => (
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

                  <div className="mt-5">
                    <PlaygroundButton
                      code={section.data.code}
                      label={section.data.label ?? "Coba di Rust Playground"}
                      showCopy
                    />
                  </div>
                </section>
              );
            }
            case "quiz":
              return <MiniQuiz key={section.data.id} data={section.data} />;
            case "challenge":
              return <ChallengeCard key={section.data.id} data={section.data} />;
          }
        })}
      </div>

      {/* Per-Lesson Personal Notes */}
      <LessonNotes
        key={`${course.lang}:${lesson.slug}`}
        course={course}
        module={module}
        lesson={lesson}
      />

      {/* Completion Action Bar (1-Level Interactive Card) */}
      <m.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-7"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
              {isCompleted
                ? "Mantap! Bab ini sudah tercatat selesai."
                : "Sudah paham isi bab ini?"}
            </h2>
            <p className="mt-1.5 max-w-[55ch] text-base leading-[1.65] text-[var(--text-secondary)]">
              Progres tersimpan otomatis di browser dan langsung memperbarui peta Roadmap.
            </p>
          </div>

          <m.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleToggleComplete}
            aria-pressed={isCompleted}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
              isCompleted
                ? "border border-[var(--emerald)]/50 bg-[var(--emerald)]/15 text-[var(--emerald)] hover:bg-[var(--emerald)]/22"
                : "bg-[var(--accent-btn)] text-white shadow-sm hover:bg-[var(--accent-btn-hover)]"
            }`}
          >
            <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
            <span>{isCompleted ? "Bab Selesai ✓" : "Tandai Bab Selesai"}</span>
          </m.button>
        </div>
      </m.section>

      {/* Prev / Next Navigation (Flat Editorial Links) */}
      <nav
        aria-label="Navigasi antar bab"
        className="mt-10 grid gap-3 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2"
      >
        {prevLesson ? (
          <Link
            href={`/learn/${course.lang}/${prevLesson.slug}`}
            className="group flex items-center gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface)]"
          >
            <ArrowLeft
              className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-x-0.5 group-hover:text-[var(--accent)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                Bab Sebelumnya
              </p>
              <p className="truncate text-base font-semibold text-[var(--text-primary)]">
                {prevLesson.shortTitle}
              </p>
            </div>
          </Link>
        ) : (
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface)]"
          >
            <ArrowLeft
              className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-x-0.5 group-hover:text-[var(--accent)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                Kembali ke Beranda
              </p>
              <p className="truncate text-base font-semibold text-[var(--text-primary)]">
                Lihat Peta Roadmap
              </p>
            </div>
          </Link>
        )}

        {nextLesson ? (
          <Link
            href={`/learn/${course.lang}/${nextLesson.slug}`}
            className="group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface)]"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                Bab Berikutnya
              </p>
              <p className="truncate text-base font-semibold text-[var(--text-primary)]">
                {nextLesson.shortTitle}
              </p>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        ) : (
          <Link
            href={`/cheatsheet/${course.lang}`}
            className="group flex items-center justify-between gap-3 rounded-xl bg-[var(--amber)]/8 px-4 py-3.5 transition-colors hover:bg-[var(--amber)]/14"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--amber)]">
                Semua Bab Aktif Selesai
              </p>
              <p className="truncate text-base font-semibold text-[var(--text-primary)]">
                Buka Cheat Sheet Saat Praktik
              </p>
            </div>
            <BookOpen
              className="h-4 w-4 shrink-0 text-[var(--amber)] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        )}
      </nav>
    </div>
  );
}
