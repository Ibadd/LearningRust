"use client";

import { useSyncExternalStore } from "react";
import {
  MAX_NOTE_CONTENT_LENGTH,
  NOTES_STORAGE_KEY,
  parseNotesMap,
  readStorage,
  writeStorage,
  type LessonNoteEntry,
  type NotesMap,
} from "./storage";

const NOTES_CHANGE_EVENT = "rust-portal:notes-change";
const EMPTY_NOTES: NotesMap = Object.freeze({});
const MAX_NOTES_PER_LANG = 100;
const MAX_LANG_KEY_LENGTH = 40;
const MAX_SLUG_LENGTH = 120;

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSnapshot: NotesMap = EMPTY_NOTES;
let isListening = false;

function isValidKey(key: string, maxLen: number): boolean {
  return (
    key.length > 0 &&
    key.length <= maxLen &&
    key !== "__proto__" &&
    key !== "constructor" &&
    key !== "prototype"
  );
}

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

function syncFromStorage(): void {
  const latestRaw = readStorage(NOTES_STORAGE_KEY);
  if (latestRaw !== cachedRaw) {
    cachedRaw = latestRaw;
    cachedSnapshot = parseNotesMap(latestRaw);
    notifyListeners();
  }
}

function handleStorageChange(event: StorageEvent): void {
  if (event.key !== null && event.key !== NOTES_STORAGE_KEY) {
    return;
  }
  syncFromStorage();
}

function handleCustomChange(): void {
  syncFromStorage();
}

function ensureListeners(): void {
  if (typeof window === "undefined" || isListening) {
    return;
  }
  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(NOTES_CHANGE_EVENT, handleCustomChange);
  isListening = true;
}

function subscribe(listener: () => void): () => void {
  ensureListeners();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): NotesMap {
  const raw = readStorage(NOTES_STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = parseNotesMap(raw);
  }
  return cachedSnapshot;
}

function getServerSnapshot(): NotesMap {
  return EMPTY_NOTES;
}

function commitNotes(next: NotesMap): void {
  const serialized = JSON.stringify(next);
  const written = writeStorage(NOTES_STORAGE_KEY, serialized);
  // Keep cache aligned with storage when writes fail (e.g. quota exceeded)
  // so useSyncExternalStore snapshots remain referentially stable.
  cachedRaw = written ? serialized : readStorage(NOTES_STORAGE_KEY);
  cachedSnapshot = next;
  notifyListeners();
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(NOTES_CHANGE_EVENT));
  }
}

export function useLessonNote(
  lang: string,
  slug: string
): LessonNoteEntry | null {
  const notes = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return notes[lang]?.[slug] ?? null;
}

export function useNotesCountForLang(lang: string): number {
  const notes = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const langNotes = notes[lang];
  if (!langNotes) {
    return 0;
  }
  let count = 0;
  for (const entry of Object.values(langNotes)) {
    if (entry.content.trim().length > 0) {
      count += 1;
    }
  }
  return count;
}

export function clearLessonNote(lang: string, slug: string): void {
  if (!isValidKey(lang, MAX_LANG_KEY_LENGTH) || !isValidKey(slug, MAX_SLUG_LENGTH)) {
    return;
  }
  const current = getSnapshot();
  const currentLangNotes = current[lang];
  if (!currentLangNotes || !(slug in currentLangNotes)) {
    return;
  }

  const nextLangNotes: Record<string, LessonNoteEntry> = {};
  for (const [key, entry] of Object.entries(currentLangNotes)) {
    if (key !== slug) {
      nextLangNotes[key] = entry;
    }
  }

  const nextNotes: NotesMap = { ...current };
  if (Object.keys(nextLangNotes).length > 0) {
    nextNotes[lang] = nextLangNotes;
  } else {
    delete nextNotes[lang];
  }
  commitNotes(nextNotes);
}

export function saveLessonNote(
  lang: string,
  slug: string,
  content: string
): void {
  if (!isValidKey(lang, MAX_LANG_KEY_LENGTH) || !isValidKey(slug, MAX_SLUG_LENGTH)) {
    return;
  }
  if (content.trim().length === 0) {
    clearLessonNote(lang, slug);
    return;
  }

  const bounded =
    content.length > MAX_NOTE_CONTENT_LENGTH
      ? content.slice(0, MAX_NOTE_CONTENT_LENGTH)
      : content;
  if (bounded.trim().length === 0) {
    clearLessonNote(lang, slug);
    return;
  }

  const current = getSnapshot();
  const currentLangNotes = current[lang] ?? {};
  if (currentLangNotes[slug]?.content === bounded) {
    return;
  }
  if (
    !(slug in currentLangNotes) &&
    Object.keys(currentLangNotes).length >= MAX_NOTES_PER_LANG
  ) {
    return;
  }

  const nextLangNotes: Record<string, LessonNoteEntry> = {
    ...currentLangNotes,
    [slug]: {
      content: bounded,
      updatedAt: new Date().toISOString(),
    },
  };
  const nextNotes: NotesMap = {
    ...current,
    [lang]: nextLangNotes,
  };
  commitNotes(nextNotes);
}

export function getNotesMapForLang(
  lang: string
): Record<string, LessonNoteEntry> {
  const current = getSnapshot();
  return { ...(current[lang] ?? {}) };
}
