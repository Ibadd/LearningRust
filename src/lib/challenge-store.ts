"use client";

import { useSyncExternalStore } from "react";
import {
  CHALLENGE_STORAGE_KEY,
  parseChallengeChecklistMap,
  readStorage,
  writeStorage,
  type ChallengeChecklistMap,
} from "./storage";

const EMPTY_CHECKLIST: ChallengeChecklistMap = Object.freeze({});
const EMPTY_ITEMS: string[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSnapshot: ChallengeChecklistMap = EMPTY_CHECKLIST;
let isStorageListening = false;

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

function handleStorageChange(event: StorageEvent): void {
  if (event.key !== null && event.key !== CHALLENGE_STORAGE_KEY) {
    return;
  }
  const latestRaw = readStorage(CHALLENGE_STORAGE_KEY);
  if (latestRaw !== cachedRaw) {
    cachedRaw = latestRaw;
    cachedSnapshot = parseChallengeChecklistMap(latestRaw);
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

function getSnapshot(): ChallengeChecklistMap {
  const raw = readStorage(CHALLENGE_STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = parseChallengeChecklistMap(raw);
  }
  return cachedSnapshot;
}

function getServerSnapshot(): ChallengeChecklistMap {
  return EMPTY_CHECKLIST;
}

function commitChecklist(next: ChallengeChecklistMap): void {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedSnapshot = next;
  writeStorage(CHALLENGE_STORAGE_KEY, serialized);
  notifyListeners();
}

export function useChallengeCompletedItems(challengeId: string): string[] {
  const checklist = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return checklist[challengeId] ?? EMPTY_ITEMS;
}

export function toggleChallengeItem(challengeId: string, itemId: string): boolean {
  const current = getSnapshot();
  const currentItems = current[challengeId] ?? [];
  const exists = currentItems.includes(itemId);
  const nextItems = exists
    ? currentItems.filter((item) => item !== itemId)
    : [...currentItems, itemId];

  const nextChecklist: ChallengeChecklistMap = {
    ...current,
    [challengeId]: nextItems,
  };
  commitChecklist(nextChecklist);
  return !exists;
}

export function resetChallengeItems(challengeId: string): void {
  const current = getSnapshot();
  const nextChecklist: ChallengeChecklistMap = {
    ...current,
    [challengeId]: [],
  };
  commitChecklist(nextChecklist);
}
