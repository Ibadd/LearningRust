export const PROGRESS_STORAGE_KEY = "rust-portal:progress:v1";
export const SETUP_STORAGE_KEY = "rust-portal:setup-checklist:v1";
export const CHALLENGE_STORAGE_KEY = "rust-portal:challenge-checklist:v1";
export const NOTES_STORAGE_KEY = "rust-portal:notes:v1";
export const THEME_STORAGE_KEY = "rust-portal:theme";

export type ThemeMode = "dark" | "light";
export type ProgressMap = Record<string, string[]>;
export type SetupChecklistMap = Record<string, string[]>;
export type ChallengeChecklistMap = Record<string, string[]>;

export interface LessonNoteEntry {
  content: string;
  updatedAt: string;
}

export type NotesMap = Record<string, Record<string, LessonNoteEntry>>;

export const MAX_NOTE_CONTENT_LENGTH = 15_000;

const MAX_SLUGS_PER_LANG = 100;
const MAX_SLUG_LENGTH = 120;
const MAX_LANG_KEY_LENGTH = 40;
const MAX_NOTES_PER_LANG = 100;
const MAX_NOTE_UPDATED_AT_LENGTH = 64;
const MAX_SETUP_ENTRIES = 50;
const MAX_SETUP_STEPS = 30;
const MAX_SETUP_ID_LENGTH = 80;
const MAX_CHALLENGE_ENTRIES = 100;
const MAX_CHALLENGE_ITEMS = 30;
const MAX_CHALLENGE_ID_LENGTH = 80;

function isUnsafeObjectKey(key: string): boolean {
  return key === "__proto__" || key === "constructor" || key === "prototype";
}

export function readStorage(key: string): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function parseProgressMap(raw: string | null): ProgressMap {
  if (!raw) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {};
    }

    const result: ProgressMap = {};
    for (const [lang, value] of Object.entries(parsed)) {
      if (typeof lang !== "string" || lang.length === 0 || lang.length > MAX_LANG_KEY_LENGTH) {
        continue;
      }
      if (!Array.isArray(value)) {
        continue;
      }
      const uniqueSlugs = new Set<string>();
      for (const item of value) {
        if (typeof item === "string" && item.length > 0 && item.length <= MAX_SLUG_LENGTH) {
          uniqueSlugs.add(item);
          if (uniqueSlugs.size >= MAX_SLUGS_PER_LANG) {
            break;
          }
        }
      }
      result[lang] = Array.from(uniqueSlugs);
    }
    return result;
  } catch {
    return {};
  }
}

export function parseThemeMode(raw: string | null): ThemeMode {
  return raw === "light" ? "light" : "dark";
}

export function parseSetupChecklistMap(raw: string | null): SetupChecklistMap {
  if (!raw) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {};
    }

    const result: SetupChecklistMap = {};
    let entryCount = 0;
    for (const [setupId, value] of Object.entries(parsed)) {
      if (entryCount >= MAX_SETUP_ENTRIES) {
        break;
      }
      if (
        typeof setupId !== "string" ||
        setupId.length === 0 ||
        setupId.length > MAX_SETUP_ID_LENGTH
      ) {
        continue;
      }
      if (!Array.isArray(value)) {
        continue;
      }
      const uniqueSteps = new Set<string>();
      for (const item of value) {
        if (
          typeof item === "string" &&
          item.length > 0 &&
          item.length <= MAX_SETUP_ID_LENGTH
        ) {
          uniqueSteps.add(item);
          if (uniqueSteps.size >= MAX_SETUP_STEPS) {
            break;
          }
        }
      }
      result[setupId] = Array.from(uniqueSteps);
      entryCount += 1;
    }
    return result;
  } catch {
    return {};
  }
}

export function parseChallengeChecklistMap(raw: string | null): ChallengeChecklistMap {
  if (!raw) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {};
    }

    const result: ChallengeChecklistMap = {};
    let entryCount = 0;
    for (const [challengeId, value] of Object.entries(parsed)) {
      if (entryCount >= MAX_CHALLENGE_ENTRIES) {
        break;
      }
      if (
        typeof challengeId !== "string" ||
        challengeId.length === 0 ||
        challengeId.length > MAX_CHALLENGE_ID_LENGTH
      ) {
        continue;
      }
      if (!Array.isArray(value)) {
        continue;
      }
      const uniqueItems = new Set<string>();
      for (const item of value) {
        if (
          typeof item === "string" &&
          item.length > 0 &&
          item.length <= MAX_CHALLENGE_ID_LENGTH
        ) {
          uniqueItems.add(item);
          if (uniqueItems.size >= MAX_CHALLENGE_ITEMS) {
            break;
          }
        }
      }
      result[challengeId] = Array.from(uniqueItems);
      entryCount += 1;
    }
    return result;
  } catch {
    return {};
  }
}

export function parseNotesMap(raw: string | null): NotesMap {
  if (!raw) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {};
    }

    const result: NotesMap = {};
    for (const [lang, langValue] of Object.entries(parsed)) {
      if (
        typeof lang !== "string" ||
        lang.length === 0 ||
        lang.length > MAX_LANG_KEY_LENGTH ||
        isUnsafeObjectKey(lang)
      ) {
        continue;
      }
      if (
        typeof langValue !== "object" ||
        langValue === null ||
        Array.isArray(langValue)
      ) {
        continue;
      }

      const langNotes: Record<string, LessonNoteEntry> = {};
      let noteCount = 0;
      for (const [slug, entry] of Object.entries(langValue)) {
        if (noteCount >= MAX_NOTES_PER_LANG) {
          break;
        }
        if (
          typeof slug !== "string" ||
          slug.length === 0 ||
          slug.length > MAX_SLUG_LENGTH ||
          isUnsafeObjectKey(slug)
        ) {
          continue;
        }
        if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
          continue;
        }
        const record = entry as Record<string, unknown>;
        if (
          typeof record.content !== "string" ||
          typeof record.updatedAt !== "string"
        ) {
          continue;
        }
        if (
          record.updatedAt.length === 0 ||
          record.updatedAt.length > MAX_NOTE_UPDATED_AT_LENGTH ||
          Number.isNaN(Date.parse(record.updatedAt))
        ) {
          continue;
        }
        const content =
          record.content.length > MAX_NOTE_CONTENT_LENGTH
            ? record.content.slice(0, MAX_NOTE_CONTENT_LENGTH)
            : record.content;
        if (content.trim().length === 0) {
          continue;
        }
        langNotes[slug] = {
          content,
          updatedAt: record.updatedAt,
        };
        noteCount += 1;
      }

      if (noteCount > 0) {
        result[lang] = langNotes;
      }
    }
    return result;
  } catch {
    return {};
  }
}
