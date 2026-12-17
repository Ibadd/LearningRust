"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CheckCircle2, Flame, Map } from "lucide-react";
import { m } from "motion/react";
import { useCompletedSlugs } from "@/lib/progress-store";
import { useIsHydrated } from "@/lib/theme-store";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  totalActiveLessons: number;
  defaultLang: string;
}

export function Navbar({ totalActiveLessons, defaultLang }: NavbarProps) {
  const pathname = usePathname();
  const hydrated = useIsHydrated();
  const completedSlugs = useCompletedSlugs(defaultLang);
  const completedCount = hydrated ? completedSlugs.length : 0;

  const isRoadmap = pathname === "/" || pathname.startsWith("/learn");
  const isCheatsheet = pathname.startsWith("/cheatsheet");

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-xl pr-1"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)] transition-transform duration-200 group-hover:scale-105">
            <Flame className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
              RustForge
            </span>
            <span className="hidden truncate text-[11px] text-[var(--text-muted)] sm:block">
              Portal Belajar Rust
            </span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="flex items-center gap-1 sm:gap-1.5">
          <Link
            href="/"
            className={`relative inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
              isRoadmap
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {isRoadmap && (
              <m.span
                layoutId="nav-active-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }}
                className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
              />
            )}
            <Map className="relative z-10 h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span className="relative z-10">Roadmap</span>
          </Link>

          <Link
            href={`/cheatsheet/${defaultLang}`}
            className={`relative inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
              isCheatsheet
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {isCheatsheet && (
              <m.span
                layoutId="nav-active-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }}
                className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
              />
            )}
            <BookOpen className="relative z-10 h-3.5 w-3.5 text-[var(--amber)]" aria-hidden="true" />
            <span className="relative z-10">Cheat Sheet</span>
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            className="hidden items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] md:inline-flex"
            aria-label={`Progres belajar ${completedCount} dari ${totalActiveLessons} bab`}
          >
            <CheckCircle2
              className={`h-3.5 w-3.5 ${
                completedCount > 0 ? "text-[var(--emerald)]" : "text-[var(--text-muted)]"
              }`}
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[var(--text-primary)]">
                {completedCount}
              </strong>
              /{totalActiveLessons} Bab
            </span>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
