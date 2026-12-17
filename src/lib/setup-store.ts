"use client";

import { useSyncExternalStore } from "react";
import {
  SETUP_STORAGE_KEY,
  parseSetupChecklistMap,
  readStorage,
  writeStorage,
  type SetupChecklistMap,
} from "./storage";

const EMPTY_CHECKLIST: SetupChecklistMap = Object.freeze({});
const EMPTY_STEPS: string[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSnapshot: SetupChecklistMap = EMPTY_CHECKLIST;
let isStorageListening = false;

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

function handleStorageChange(event: StorageEvent): void {
  if (event.key !== null && event.key !== SETUP_STORAGE_KEY) {
    return;
  }
  const latestRaw = readStorage(SETUP_STORAGE_KEY);
  if (latestRaw !== cachedRaw) {
    cachedRaw = latestRaw;
    cachedSnapshot = parseSetupChecklistMap(latestRaw);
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

function getSnapshot(): SetupChecklistMap {
  const raw = readStorage(SETUP_STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = parseSetupChecklistMap(raw);
  }
  return cachedSnapshot;
}

function getServerSnapshot(): SetupChecklistMap {
  return EMPTY_CHECKLIST;
}

function commitChecklist(next: SetupChecklistMap): void {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedSnapshot = next;
  writeStorage(SETUP_STORAGE_KEY, serialized);
  notifyListeners();
}

export function useSetupCompletedSteps(setupId: string): string[] {
  const checklist = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return checklist[setupId] ?? EMPTY_STEPS;
}

export function toggleSetupStep(setupId: string, stepId: string): boolean {
  const current = getSnapshot();
  const currentSteps = current[setupId] ?? [];
  const exists = currentSteps.includes(stepId);
  const nextSteps = exists
    ? currentSteps.filter((item) => item !== stepId)
    : [...currentSteps, stepId];

  const nextChecklist: SetupChecklistMap = {
    ...current,
    [setupId]: nextSteps,
  };
  commitChecklist(nextChecklist);
  return !exists;
}

export function resetSetupSteps(setupId: string): void {
  const current = getSnapshot();
  const nextChecklist: SetupChecklistMap = {
    ...current,
    [setupId]: [],
  };
  commitChecklist(nextChecklist);
}
