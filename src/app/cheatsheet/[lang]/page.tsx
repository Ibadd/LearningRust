import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheatSheetView } from "@/components/cheatsheet/CheatSheetView";
import { getAllLanguages, getCourse } from "@/content/registry";

export function generateStaticParams(): Array<{ lang: string }> {
  return getAllLanguages().map((course) => ({ lang: course.lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const course = getCourse(lang);
  if (!course) {
    return {
      title: "Cheat Sheet Tidak Ditemukan",
    };
  }
  return {
    title: `Cheat Sheet ${course.name}`,
    description: `Pencarian cepat pola dan syntax penting bahasa ${course.name}.`,
  };
}

export default async function LanguageCheatSheetPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const course = getCourse(lang);
  if (!course) {
    notFound();
  }

  return <CheatSheetView course={course} />;
}
