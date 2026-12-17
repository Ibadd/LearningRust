import { notFound, redirect } from "next/navigation";
import { getActiveLessons, getCourse } from "@/content/registry";

export default async function LanguageLearnRedirectPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const course = getCourse(lang);
  if (!course) {
    notFound();
  }

  const activeLessons = getActiveLessons(course);
  const firstLesson = activeLessons[0];
  if (!firstLesson) {
    redirect("/");
  }

  redirect(`/learn/${course.lang}/${firstLesson.slug}`);
}
