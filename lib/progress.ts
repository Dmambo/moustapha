"use client";

import { useSyncExternalStore } from "react";

/** Progression de l'élève, gardée dans le navigateur (localStorage). */
export type Progress = {
  xp: number;
  streak: number;
  lastDay: string;
  known: string[]; // mots marqués « je savais »
  done: number[]; // leçons réussies (défi ≥ 4/5)
};

const KEY = "zhfr-progress-v2";
const EMPTY: Progress = { xp: 0, streak: 0, lastDay: "", known: [], done: [] };

const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...EMPTY, ...JSON.parse(raw) };
    // reprise de l'ancienne version du site
    const old = localStorage.getItem("zhfr-known");
    if (old) return { ...EMPTY, known: JSON.parse(old) };
  } catch {}
  return EMPTY;
}

let state: Progress = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function ensure() {
  if (!loaded && typeof window !== "undefined") {
    state = load();
    loaded = true;
  }
}

function update(fn: (p: Progress) => Progress) {
  ensure();
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** Ajoute des points et met à jour la série de jours. */
export function addXp(n: number) {
  update((p) => {
    const today = dayKey();
    let { streak } = p;
    if (p.lastDay !== today) {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      streak = p.lastDay === dayKey(y) ? streak + 1 : 1;
    }
    return { ...p, xp: p.xp + n, streak, lastDay: today };
  });
}

export function setKnown(word: string, isKnown: boolean) {
  update((p) => {
    const s = new Set(p.known);
    if (isKnown) s.add(word);
    else s.delete(word);
    return { ...p, known: [...s] };
  });
}

export function completeLesson(i: number) {
  update((p) => (p.done.includes(i) ? p : { ...p, done: [...p.done, i] }));
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    subscribe,
    () => {
      ensure();
      return state;
    },
    () => EMPTY
  );
}

export const level = (xp: number) => Math.floor(xp / 100) + 1;
export const levelPct = (xp: number) => xp % 100;
