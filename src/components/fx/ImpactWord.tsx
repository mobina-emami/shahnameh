"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { DUR } from "@/lib/motion";
import { SpeedLines } from "./SpeedLines";
import { centreOf, swordClash, shake } from "@/lib/fx";

type Props = {
  /** A Persian sound word such as «ضرب!». Use rarely. */
  word: string;
  tone?: "gold" | "burgundy" | "fire";
  className?: string;
};

const TONE = {
  gold: "text-gold",
  burgundy: "text-burgundy-hi",
  fire: "text-fire",
};

/**
 * Manga impact frame: a white flash, focus lines and a stamped word with a
 * short screen shake. Triggered by click or keyboard so it never fires uninvited.
 */
export function ImpactWord({ word, tone = "gold", className = "" }: Props) {
  const root = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const strike = () => {
    const el = root.current;
    if (!el || reduced) return;
    const q = gsap.utils.selector(el);
    const { x, y } = centreOf(el);
    swordClash(x, y);
    shake(el);
    gsap.timeline()
      .set(q(".flash"), { opacity: 1 })
      .to(q(".flash"), { opacity: 0, duration: DUR.instant * 2 })
      .fromTo(q(".lines"), { scale: 1.4, opacity: 0 }, { scale: 1, opacity: 0.9, duration: DUR.quick, ease: "power3.out" }, 0)
      .fromTo(q(".word"), { scale: 2.4, rotate: -8, opacity: 0 }, { scale: 1, rotate: -4, opacity: 1, duration: DUR.quick, ease: "back.out(3)" }, 0.03)
      .to(q(".lines"), { opacity: 0.25, duration: DUR.scene, ease: "power2.out" });
  };

  return (
    <button
      ref={root}
      type="button"
      onClick={strike}
      className={`group relative grid aspect-[4/3] w-full place-items-center overflow-hidden bg-parchment text-ink ${className}`}
      aria-label={`جلوهٔ ضربه: ${word}`}
    >
      <SpeedLines className="lines absolute inset-0 h-full w-full text-ink opacity-25" />
      <span className="flash pointer-events-none absolute inset-0 bg-white opacity-0" />
      <span
        className={`word relative font-display text-[clamp(3rem,9vw,7rem)] leading-none [-webkit-text-stroke:3px_var(--color-ink)] [paint-order:stroke_fill] ${TONE[tone]}`}
        style={{ transform: "rotate(-4deg)" }}
      >
        {word}
      </span>
      <span className="absolute bottom-3 start-4 text-caption text-stone">برای دیدن جلوه کلیک کنید</span>
    </button>
  );
}
