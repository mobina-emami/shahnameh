"use client";

/**
 * The Shahnameh interaction system: drawn impact effects for moments of
 * action. Built on sakuga-vfx's canvas primitives (vendored, MIT), recoloured
 * to ink and gold and loaded only on first use. Every function is a no-op when
 * the visitor prefers reduced motion (sakuga's own check) or before loading.
 */

type Opts = Record<string, unknown>;
type Fx = {
  P: { fill: string; shade: string; shadeDeep: string; line: string; accent: string; ink: string; sfx: string[] };
  burst(x: number, y: number, o?: Opts): void;
  inkBurst(x: number, y: number, o?: Opts): void;
  slash(x: number, y: number, o?: Opts): void;
  kira(x: number, y: number, o?: Opts): void;
  puff(x: number, y: number, o?: Opts): void;
  ring(x: number, y: number, o?: Opts): void;
  impactFlash(x: number, y: number, o?: Opts): void;
  focusLines(x: number, y: number, o?: Opts): void;
  starNova(x: number, y: number, o?: Opts): void;
  auraSwirl?(x: number, y: number, o?: Opts): void;
};

declare global {
  interface Window {
    SakugaFX?: Fx;
  }
}

let loading: Promise<Fx | null> | null = null;

/** Gold leaf on ink: the site's palette mapped onto sakuga's palette slots. */
function theme(fx: Fx) {
  fx.P.fill = "#e8dcc1"; // parchment highlights
  fx.P.shade = "#c6a15b"; // gold
  fx.P.shadeDeep = "#8a6a2f";
  fx.P.line = "#11100f"; // ink outline
  fx.P.ink = "#11100f";
  fx.P.accent = "#8a2a3a"; // burgundy
  fx.P.sfx = ["#11100f", "#e8dcc1"];
}

export function loadFx(): Promise<Fx | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.SakugaFX) return Promise.resolve(window.SakugaFX);
  loading ??= import("@/vendor/sakuga/core.js")
    .then(() => {
      const fx = window.SakugaFX ?? null;
      if (fx) theme(fx);
      return fx;
    })
    .catch(() => null);
  return loading;
}

/** Page coordinates of an element's centre (sakuga draws in page space). */
export function centreOf(el: Element) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2 + window.scrollX, y: r.top + r.height / 2 + window.scrollY };
}

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Rostam / combat: two crossing blade strokes, a white impact frame, gold sparks. */
export async function swordClash(x: number, y: number) {
  const fx = await loadFx();
  if (!fx) return;
  fx.impactFlash(x, y, { r: 110 });
  fx.slash(x - 30, y + 10, { len: 170, ang: -0.6, thick: 16 });
  fx.slash(x + 30, y + 10, { len: 170, ang: -2.55, thick: 16, flip: -1 });
  fx.burst(x, y, { r: 58, spikes: 14 });
  for (let i = 0; i < 6; i++) fx.kira(x + (Math.random() - 0.5) * 140, y + (Math.random() - 0.5) * 90, { r: 6 + Math.random() * 6 });
}

/** A heavy blow landing (mace, fall, gate): ink starburst and dust. */
export async function heavyImpact(x: number, y: number) {
  const fx = await loadFx();
  if (!fx) return;
  fx.inkBurst(x, y, { r: 120 });
  fx.puff(x - 40, y + 30, { n: 4, vx: -30 });
  fx.puff(x + 40, y + 30, { n: 4, vx: 30 });
}

/** Simurgh: a soft gold nova and glints, no violence. */
export async function featherGlow(x: number, y: number) {
  const fx = await loadFx();
  if (!fx) return;
  fx.starNova(x, y, { r: 70 });
  for (let i = 0; i < 5; i++) fx.kira(x + (Math.random() - 0.5) * 120, y - Math.random() * 90, { r: 5 + Math.random() * 5 });
}

/** Focus lines converging on a point, for a character's entrance. */
export async function focusOn(x: number, y: number) {
  const fx = await loadFx();
  if (!fx) return;
  fx.focusLines(x, y, { rx: 160, ry: 110 });
}

/** Short screen shake of one element; skipped for reduced motion. */
export async function shake(el: HTMLElement, strength = 6) {
  if (reduced()) return;
  const { gsap } = await import("gsap");
  gsap.fromTo(el, { x: 0 }, { x: strength, duration: 0.035, repeat: 7, yoyo: true, ease: "none", clearProps: "x" });
}
