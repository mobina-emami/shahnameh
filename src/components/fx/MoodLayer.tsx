"use client";

import { useEffect, useState } from "react";
import { getMood, onMood, type Mood } from "@/lib/mood";
import { ParticleField, type ParticleMode } from "./ParticleField";

const WEATHER: Partial<Record<Mood, ParticleMode>> = {
  simurgh: "feathers",
  fire: "embers",
  zahhak: "dust",
};

/** Fixed full-screen atmosphere under the content; follows the current mood. */
export function MoodLayer() {
  const [mood, setMoodState] = useState<Mood>(getMood);
  useEffect(() => onMood(setMoodState), []);
  const mode = WEATHER[mood];

  return (
    <div className="mood-layer pointer-events-none fixed inset-0 z-[var(--z-fx)]" aria-hidden="true">
      <div className="mood-tint absolute inset-0" />
      {mode && <ParticleField key={mode} mode={mode} density={0.6} className="absolute inset-0 h-full w-full" />}
    </div>
  );
}
