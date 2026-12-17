import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonView } from "@/components/lesson/LessonView";
import {
  getActiveLessons,
  getAdjacentLessons,
  getAllLanguages,
  getLesson,
} from "@/content/registry";

export function generateStaticParams(): Array<{ lang: string; slug: string }> {
  const params: Array<{ lang: string; slug: string }> = [];
  for (const course of getAllLanguages()) {
    for (const lesson of getActiveLessons(course)) {
      params.push({ lang: course.lang, slug: lesson.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const resolved = getLesson(lang, slug);
  if (!resolved) {
    return {
      title: "Bab Tidak Ditemukan",
    };
  }
  return {
    title: `${resolved.lesson.title} — Modul ${resolved.module.number}`,
    description: resolved.lesson.subtitle,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const resolved = getLesson(lang, slug);
  if (!resolved) {
    notFound();
  }

  const adjacent = getAdjacentLessons(resolved.course, resolved.lesson.slug);

  return (
    <LessonView
      course={resolved.course}
      module={resolved.module}
      lesson={resolved.lesson}
      prevLesson={adjacent.prev}
      nextLesson={adjacent.next}
    />
  );
}
