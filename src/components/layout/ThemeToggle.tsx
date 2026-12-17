"use client";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import {
  toggleThemeMode,
  useIsHydrated,
  useThemeStore,
} from "@/lib/theme-store";

export function ThemeToggle() {
  const theme = useThemeStore();
  const hydrated = useIsHydrated();
  const effectiveTheme = hydrated ? theme : "dark";
  const isDark = effectiveTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => {
        toggleThemeMode();
      }}
      aria-label={
        isDark ? "Ubah ke mode terang" : "Ubah ke mode gelap"
      }
      title={isDark ? "Mode Terang" : "Mode Gelap"}
      className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <m.span
            key="moon"
            initial={{ opacity: 0, rotate: -25, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 25, scale: 0.8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center"
          >
            <Sun className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
          </m.span>
        ) : (
          <m.span
            key="sun"
            initial={{ opacity: 0, rotate: 25, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -25, scale: 0.8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center"
          >
            <Moon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          </m.span>
        )}
      </AnimatePresence>
    </button>
  );
}
