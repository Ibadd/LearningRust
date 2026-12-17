"use client";

import { useSyncExternalStore } from "react";
import {
  THEME_STORAGE_KEY,
  parseThemeMode,
  readStorage,
  writeStorage,
  type ThemeMode,
} from "./storage";

const listeners = new Set<() => void>();
let cachedTheme: ThemeMode | null = null;
let isStorageListening = false;

function readDomOrStorageTheme(): ThemeMode {
  if (typeof document !== "undefined") {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }
  return parseThemeMode(readStorage(THEME_STORAGE_KEY));
}

function applyThemeToDom(mode: ThemeMode): void {
  if (typeof document === "undefined") {
    return;
  }
  document.documentElement.classList.toggle("dark", mode === "dark");
  document.documentElement.style.colorScheme = mode;
}

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

function handleStorageChange(event: StorageEvent): void {
  if (event.key !== THEME_STORAGE_KEY) {
    return;
  }
  const next = parseThemeMode(event.newValue);
  if (next !== cachedTheme) {
    cachedTheme = next;
    applyThemeToDom(next);
    notifyListeners();
  }
}

function subscribe(listener: () => void): () => void {
  if (typeof window !== "undefined" && !isStorageListening) {
    window.addEventListener("storage", handleStorageChange);
    isStorageListening = true;
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ThemeMode {
  if (cachedTheme === null) {
    cachedTheme = readDomOrStorageTheme();
  }
  return cachedTheme;
}

function getServerSnapshot(): ThemeMode {
  return "dark";
}

function subscribeNoop(): () => void {
  return () => {};
}

export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
}

export function useThemeStore(): ThemeMode {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setThemeMode(mode: ThemeMode): void {
  cachedTheme = mode;
  applyThemeToDom(mode);
  writeStorage(THEME_STORAGE_KEY, mode);
  notifyListeners();
}

export function toggleThemeMode(): ThemeMode {
  const next: ThemeMode = getSnapshot() === "dark" ? "light" : "dark";
  setThemeMode(next);
  return next;
}
