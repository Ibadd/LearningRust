"use client";

import { useSyncExternalStore } from "react";
import {
  PROGRESS_STORAGE_KEY,
  parseProgressMap,
  readStorage,
  writeStorage,
  type ProgressMap,
} from "./storage";

const EMPTY_PROGRESS: ProgressMap = Object.freeze({});
const EMPTY_SLUGS: string[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSnapshot: ProgressMap = EMPTY_PROGRESS;
let isStorageListening = false;

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

function handleStorageChange(event: StorageEvent): void {
  if (event.key !== null && event.key !== PROGRESS_STORAGE_KEY) {
    return;
  }
  const latestRaw = readStorage(PROGRESS_STORAGE_KEY);
  if (latestRaw !== cachedRaw) {
    cachedRaw = latestRaw;
    cachedSnapshot = parseProgressMap(latestRaw);
    notifyListeners();
  }
}

function ensureStorageListener(): void {
  if (typeof window === "undefined" || isStorageListening) {
    return;
  }
  window.addEventListener("storage", handleStorageChange);
  isStorageListening = true;
}

function subscribe(listener: () => void): () => void {
  ensureStorageListener();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ProgressMap {
  const raw = readStorage(PROGRESS_STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = parseProgressMap(raw);
  }
  return cachedSnapshot;
}

function getServerSnapshot(): ProgressMap {
  return EMPTY_PROGRESS;
}

function commitProgress(next: ProgressMap): void {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedSnapshot = next;
  writeStorage(PROGRESS_STORAGE_KEY, serialized);
  notifyListeners();
}

export function useProgressStore(): ProgressMap {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useCompletedSlugs(lang: string): string[] {
  const progress = useProgressStore();
  return progress[lang] ?? EMPTY_SLUGS;
}

export function toggleLessonCompletion(lang: string, slug: string): boolean {
  const current = getSnapshot();
  const currentSlugs = current[lang] ?? [];
  const exists = currentSlugs.includes(slug);
  const nextSlugs = exists
    ? currentSlugs.filter((item) => item !== slug)
    : [...currentSlugs, slug];

  const nextProgress: ProgressMap = {
    ...current,
    [lang]: nextSlugs,
  };
  commitProgress(nextProgress);
  return !exists;
}

export function markLessonComplete(lang: string, slug: string): void {
  const current = getSnapshot();
  const currentSlugs = current[lang] ?? [];
  if (currentSlugs.includes(slug)) {
    return;
  }
  const nextProgress: ProgressMap = {
    ...current,
    [lang]: [...currentSlugs, slug],
  };
  commitProgress(nextProgress);
}

export function resetLanguageProgress(lang: string): void {
  const current = getSnapshot();
  const nextProgress: ProgressMap = {
    ...current,
    [lang]: [],
  };
  commitProgress(nextProgress);
}
