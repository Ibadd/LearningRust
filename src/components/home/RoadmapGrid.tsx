"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Lock } from "lucide-react";
import { m } from "motion/react";
import { InlineRichText } from "@/components/ui/InlineRichText";
import { useCompletedSlugs } from "@/lib/progress-store";
import { useIsHydrated } from "@/lib/theme-store";
import type { LanguageCourse, LessonData } from "@/types/course";

interface RoadmapGridProps {
  course: LanguageCourse;
}

export function RoadmapGrid({ course }: RoadmapGridProps) {
  const hydrated = useIsHydrated();
  const completedSlugs = useCompletedSlugs(course.lang);
  const completedSet = new Set(hydrated ? completedSlugs : []);

  const lessonBySlug = new Map<string, LessonData>();
  for (const lesson of course.lessons) {
    lessonBySlug.set(lesson.slug, lesson);
  }

  return (
    <section aria-label="Peta Roadmap Pembelajaran" className="mt-10">
      <div className="mb-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Peta Belajar Rust
        </h2>
        <p className="mt-1.5 max-w-[65ch] text-base leading-[1.7] text-[var(--text-secondary)]">
          Selesaikan Modul 0 dan Modul 1 lebih dulu untuk membangun fondasi yang kokoh.
        </p>
      </div>

      <div className="space-y-10">
        {course.modules.map((mod, modIndex) => {
          const isActive = mod.status === "active";
          const moduleLessons = mod.lessonSlugs
            .map((slug) => lessonBySlug.get(slug))
            .filter((item): item is LessonData => item !== undefined);

          const doneInModule = moduleLessons.filter((lesson) =>
            completedSet.has(lesson.slug)
          ).length;

          return (
            <m.article
              key={mod.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: Math.min(modIndex * 0.05, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`border-t border-[var(--border-subtle)] pt-8 first:border-t-0 first:pt-0 ${
                isActive ? "" : "opacity-80"
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isActive
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                    }`}
                  >
                    Modul {mod.number}
                  </span>

                  {isActive ? (
                    <span className="rounded-full bg-[var(--emerald)]/12 px-2.5 py-0.5 text-xs font-semibold text-[var(--emerald)]">
                      {doneInModule}/{moduleLessons.length} Bab Selesai
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-muted)]">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Segera Hadir
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 font-display text-xl font-bold text-[var(--text-primary)]">
                  {mod.title}
                </h3>
                <p className="mt-1.5 max-w-[65ch] text-base leading-[1.7] text-[var(--text-secondary)]">
                  {mod.description}
                </p>
              </div>

              {isActive && moduleLessons.length > 0 && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {moduleLessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.slug);
                    return (
                      <Link
                        key={lesson.slug}
                        href={`/learn/${course.lang}/${lesson.slug}`}
                        className={`group flex flex-col justify-between rounded-2xl border p-5 shadow-sm transition-colors duration-150 ${
                          isDone
                            ? "border-[var(--emerald)]/45 bg-[var(--bg-surface)] hover:border-[var(--emerald)]/70"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)]/55"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">
                              Bab {mod.number}.{lesson.order}
                            </span>
                            {isDone ? (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--emerald)]">
                                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                                Selesai
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                ~{lesson.estimatedMinutes}m
                              </span>
                            )}
                          </div>

                          <p className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                            {lesson.title}
                          </p>
                          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                            <InlineRichText text={lesson.subtitle} />
                          </p>
                        </div>

                        <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
                          <span>{isDone ? "Tinjau Ulang Bab" : "Buka Bab Ini"}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}

              {!isActive && mod.previewTopics && mod.previewTopics.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {mod.previewTopics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </m.article>
          );
        })}
      </div>
    </section>
  );
}
