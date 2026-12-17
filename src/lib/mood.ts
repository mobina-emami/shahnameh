"use client";

/**
 * Scene moods: a page-wide atmosphere a story or character can call up.
 * Sets data-mood on <html>; globals.css maps each mood to a tint, and
 * <MoodLayer> swaps the particle weather. Moods fade, never flash.
 */
export type Mood = "none" | "simurgh" | "zahhak" | "fire" | "battle";

const listeners = new Set<(m: Mood) => void>();
let current: Mood = "none";

export function setMood(m: Mood) {
  if (m === current) return;
  current = m;
  document.documentElement.dataset.mood = m;
  listeners.forEach((fn) => fn(m));
}

export function getMood() {
  return current;
}

export function onMood(fn: (m: Mood) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
