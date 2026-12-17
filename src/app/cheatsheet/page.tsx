import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheatSheetView } from "@/components/cheatsheet/CheatSheetView";
import { DEFAULT_LANG, getCourse } from "@/content/registry";

export const metadata: Metadata = {
  title: "Cheat Sheet Rust",
  description:
    "Referensi cepat syntax Rust: variabel, mutability, tipe data, fungsi, control flow, Ownership/Borrowing, dan Cargo CLI.",
};

export default function CheatSheetDefaultPage() {
  const course = getCourse(DEFAULT_LANG);
  if (!course) {
    notFound();
  }

  return <CheatSheetView course={course} />;
}
