import { notFound } from "next/navigation";
import { HomeHero } from "@/components/home/HomeHero";
import { RoadmapGrid } from "@/components/home/RoadmapGrid";
import {
  DEFAULT_LANG,
  getActiveLessons,
  getCourse,
} from "@/content/registry";

export default function HomePage() {
  const course = getCourse(DEFAULT_LANG);
  if (!course) {
    notFound();
  }

  const activeLessons = getActiveLessons(course);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <HomeHero course={course} activeLessons={activeLessons} />
      <RoadmapGrid course={course} />
    </div>
  );
}
