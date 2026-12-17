"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Flame, Sparkles } from "lucide-react";
import { m } from "motion/react";
import { useCompletedSlugs } from "@/lib/progress-store";
import { useIsHydrated } from "@/lib/theme-store";
import type { LanguageCourse, LessonData } from "@/types/course";

interface HomeHeroProps {
  course: LanguageCourse;
  activeLessons: LessonData[];
}

export function HomeHero({ course, activeLessons }: HomeHeroProps) {
  const hydrated = useIsHydrated();
  const completedSlugs = useCompletedSlugs(course.lang);

  const activeSet = new Set(activeLessons.map((item) => item.slug));
  const completedCount = hydrated
    ? completedSlugs.filter((slug) => activeSet.has(slug)).length
    : 0;
  const totalCount = activeLessons.length;
  const progressRatio = totalCount > 0 ? completedCount / totalCount : 0;
  const progressPercent = Math.round(progressRatio * 100);

  const nextLesson =
    activeLessons.find((lesson) => !completedSlugs.includes(lesson.slug)) ??
    activeLessons[0];
  const allDone = totalCount > 0 && completedCount === totalCount;

  const activeModules = course.modules.filter((mod) => mod.status === "active");
  const firstActiveModule = activeModules[0];
  const lastActiveModule = activeModules[activeModules.length - 1];
  const activeModulesLabel =
    firstActiveModule && lastActiveModule && activeModules.length > 1
      ? `Modul ${firstActiveModule.number}–${lastActiveModule.number}`
      : firstActiveModule
        ? `Modul ${firstActiveModule.number}`
        : "Modul Aktif";

  return (
    <section className="border-b border-[var(--border-subtle)] pb-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center">
        <div>
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]"
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{course.accentLabel}</span>
          </m.div>

          <m.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.16]"
          >
            Pahami Konsep Inti Rust{" "}
            <span className="text-[var(--accent)]">Lewat Visual</span>, Bukan
            Hafalan Syntax
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-[65ch] text-base leading-[1.72] text-[var(--text-secondary)] sm:text-[1.0625rem]"
          >
            {course.tagline}
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            {allDone ? (
              <Link
                href={`/cheatsheet/${course.lang}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--emerald)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:opacity-95 active:scale-[0.98]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{activeModulesLabel} Tuntas! Buka Cheat Sheet</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : nextLesson ? (
              <Link
                href={`/learn/${course.lang}/${nextLesson.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-btn)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--accent-btn-hover)] active:scale-[0.98]"
              >
                <span>
                  {completedCount > 0 ? "Lanjut Belajar:" : "Mulai Belajar:"}{" "}
                  {nextLesson.shortTitle}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : null}

            <Link
              href={`/cheatsheet/${course.lang}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--accent-soft)]"
            >
              <BookOpen className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
              <span>Cheat Sheet Cepat</span>
            </Link>
          </m.div>
        </div>

        {/* Single 1-Level Surface Card: Progress Tracker */}
        <m.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              Progres Belajarmu
            </span>
            <span className="font-mono text-sm font-bold text-[var(--accent)]">
              {progressPercent}%
            </span>
          </div>

          <p className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
            {completedCount} dari {totalCount} Bab
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
            Fokus aktif: kuasai {activeModulesLabel} lewat visualisasi memori & kuis singkat.
          </p>

          {/* GPU-only scaleX progress bar */}
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Persentase penyelesaian bab aktif"
            className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]"
          >
            <m.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--amber)]"
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-4 text-xs">
            <div>
              <span className="block text-[var(--text-muted)]">Modul Aktif</span>
              <span className="mt-0.5 block text-sm font-semibold text-[var(--text-primary)]">
                {activeModulesLabel}
              </span>
            </div>
            <div>
              <span className="block text-[var(--text-muted)]">Penyimpanan</span>
              <span className="mt-0.5 block text-sm font-semibold text-[var(--text-primary)]">
                Lokal Browser
              </span>
            </div>
          </div>
        </m.aside>
      </div>
    </section>
  );
}
