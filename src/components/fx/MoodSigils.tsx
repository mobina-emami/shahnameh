"use client";

import { useEffect, useState, type ReactNode } from "react";
import { setMood, type Mood } from "@/lib/mood";
import { centreOf, featherGlow, focusOn, swordClash } from "@/lib/fx";

type Sigil = { mood: Mood; name: string; note: string; icon: ReactNode; fx?: (x: number, y: number) => void };

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const SIGILS: Sigil[] = [
  {
    mood: "simurgh",
    name: "سیمرغ",
    note: "پر زرین و نور لاجوردی",
    fx: featherGlow,
    icon: (
      <g {...S}>
        <path d="M24 6c8 8 10 20 0 36C14 26 16 14 24 6z" />
        <path d="M24 10v30M24 18l-5-4M24 24l-6-4M24 30l-5-4M24 18l5-4M24 24l6-4M24 30l5-4" />
      </g>
    ),
  },
  {
    mood: "zahhak",
    name: "ضحاک",
    note: "تاریکی و غبار؛ بی‌جلوهٔ شاد",
    fx: focusOn,
    icon: (
      <g {...S}>
        <path d="M12 40c0-10 6-14 12-14s12 4 12 14" />
        <path d="M18 26c-6-4-8-10-4-16 2 4 6 4 6 8M30 26c6-4 8-10 4-16-2 4-6 4-6 8" />
        <circle cx="24" cy="18" r="5" />
      </g>
    ),
  },
  {
    mood: "fire",
    name: "سیاوش",
    note: "اخگر و گرمای آتش",
    icon: (
      <g {...S}>
        <path d="M24 42c-8 0-12-6-12-12 0-8 8-10 8-20 6 4 6 10 6 12 2-2 3-5 3-8 5 4 7 10 7 16 0 6-4 12-12 12z" />
        <path d="M24 42c-3 0-5-2-5-5 0-4 5-6 5-10 3 3 5 6 5 10 0 3-2 5-5 5z" />
      </g>
    ),
  },
  {
    mood: "battle",
    name: "رستم",
    note: "برخورد، جرقه و قاب ضربه",
    fx: swordClash,
    icon: (
      <g {...S}>
        <path d="M10 38L34 14M14 42l-6-6M34 14l4-8 0 0-8 4" />
        <circle cx="36" cy="12" r="5" />
        <path d="M38 38L18 18M34 42l6-6" />
      </g>
    ),
  },
];

/**
 * Character sigils that change the whole page's atmosphere. Demo of the
 * interaction rules each character will follow in the gallery (Phase 5).
 */
export function MoodSigils() {
  const [active, setActive] = useState<Mood>("none");
  useEffect(() => () => setMood("none"), []);

  return (
    <div>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {SIGILS.map((s) => {
          const on = active === s.mood;
          return (
            <li key={s.mood}>
              <button
                type="button"
                aria-pressed={on}
                onClick={(e) => {
                  const next = on ? "none" : s.mood;
                  setActive(next);
                  setMood(next);
                  if (!on && s.fx) {
                    const { x, y } = centreOf(e.currentTarget);
                    s.fx(x, y);
                  }
                }}
                className={`group flex w-full flex-col items-center gap-3 p-6 ring-1 transition-colors duration-[var(--dur-base)] ${
                  on ? "bg-charcoal ring-gold" : "ring-gold/25 hover:ring-gold/60"
                }`}
              >
                <svg viewBox="0 0 48 48" className={`h-16 w-16 transition-transform duration-[var(--dur-base)] group-hover:scale-110 ${on ? "text-gold-hi" : "text-gold"}`} aria-hidden="true">
                  <circle cx="24" cy="24" r="23" fill="none" stroke="currentColor" strokeOpacity=".3" />
                  {s.icon}
                </svg>
                <span className="font-display text-2xl text-parchment">{s.name}</span>
                <span className="text-caption text-stone">{s.note}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-caption text-stone" aria-live="polite">
        {active === "none" ? "روی یکی بزنید؛ دوباره زدن، فضا را برمی‌گرداند." : `فضای «${SIGILS.find((s) => s.mood === active)?.name}» روشن است.`}
      </p>
    </div>
  );
}
