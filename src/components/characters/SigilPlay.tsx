"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Emblem } from "@/components/art/Emblem";
import { centreOf, featherGlow, focusOn, heavyImpact, swordClash, shake } from "@/lib/fx";
import { getMood, setMood, type Mood } from "@/lib/mood";

const RUN = { clash: swordClash, impact: heavyImpact, glow: featherGlow, focus: focusOn } as const;

type Props = {
  slug: string;
  name: string;
  accent: string;
  effect: keyof typeof RUN | "none";
  mood: Mood;
  /** Set the mood while mounted (character page) instead of on press. */
  ambient?: boolean;
  size?: "card" | "hero";
};

/**
 * A character's emblem as a button: pressing it plays that character's drawn
 * reaction and atmosphere. Effects never run on their own.
 */
export function SigilPlay({ slug, name, accent, effect, mood, ambient = false, size = "card" }: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ambient) return;
    setMood(mood);
    return () => setMood("none");
  }, [ambient, mood]);

  const play = () => {
    const el = ref.current;
    if (!el) return;
    if (!ambient) setMood(getMood() === mood ? "none" : mood);
    const { x, y } = centreOf(el);
    if (effect !== "none") RUN[effect](x, y);
    if (effect === "clash" || effect === "impact") shake(el, 4);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(el, { scale: 0.9 }, { scale: 1, duration: 0.6, ease: "elastic.out(1.1, 0.4)" });
    }
  };

  const big = size === "hero";
  return (
    <button
      ref={ref}
      type="button"
      onClick={play}
      aria-label={`نمایش حال‌وهوای ${name}`}
      className={`relative z-10 rounded-full transition-transform duration-[var(--dur-base)] hover:scale-105 ${big ? "h-40 w-40 sm:h-56 sm:w-56" : "h-20 w-20"}`}
      style={{ color: accent }}
    >
      <Emblem slug={slug} className="h-full w-full" />
    </button>
  );
}
