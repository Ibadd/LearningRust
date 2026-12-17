import type { LanguageCourse, LessonData, ModuleData } from "@/types/course";
import { rustCourse } from "./rust";

export const DEFAULT_LANG = "rust";

export const COURSE_REGISTRY: Record<string, LanguageCourse> = {
  rust: rustCourse,
};

export function getCourse(lang: string): LanguageCourse | undefined {
  return COURSE_REGISTRY[lang.toLowerCase()];
}

export function getAllLanguages(): LanguageCourse[] {
  return Object.values(COURSE_REGISTRY);
}

export function getActiveLessons(course: LanguageCourse): LessonData[] {
  const activeSlugs = new Set(
    course.modules
      .filter((mod) => mod.status === "active")
      .flatMap((mod) => mod.lessonSlugs)
  );
  return course.lessons.filter((lesson) => activeSlugs.has(lesson.slug));
}

export function getLesson(
  lang: string,
  slug: string
): { course: LanguageCourse; lesson: LessonData; module: ModuleData } | undefined {
  const course = getCourse(lang);
  if (!course) {
    return undefined;
  }
  const lesson = course.lessons.find((item) => item.slug === slug);
  if (!lesson) {
    return undefined;
  }
  const foundModule = course.modules.find((mod) => mod.id === lesson.moduleId);
  if (!foundModule || foundModule.status !== "active") {
    return undefined;
  }
  return { course, lesson, module: foundModule };
}

export function getAdjacentLessons(
  course: LanguageCourse,
  currentSlug: string
): { prev: LessonData | null; next: LessonData | null } {
  const ordered = getActiveLessons(course);
  const index = ordered.findIndex((item) => item.slug === currentSlug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? (ordered[index - 1] ?? null) : null,
    next: index < ordered.length - 1 ? (ordered[index + 1] ?? null) : null,
  };
}
