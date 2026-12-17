/** Deterministic PRNG so server and client draw the same decorative geometry. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Motion durations in ms, mirrored from the CSS tokens for GSAP. */
export const DUR = { instant: 0.09, quick: 0.18, base: 0.32, scene: 0.9 } as const;
export const EASE = {
  brush: "expo.out",
  strike: "power4.in",
  float: "sine.inOut",
} as const;
