import type { ReactNode } from "react";

/**
 * One emblem per character, all on the same 48-unit grid with the same
 * stroke, so the gallery reads as one set. Each draws an object from the
 * character's key moments (mace, banner, feather, lasso, armlet…).
 */
const P: Record<string, ReactNode> = {
  // Snakes rising from the shoulders.
  zahhak: (
    <>
      <path d="M12 42c0-9 5-13 12-13s12 4 12 13" />
      <circle cx="24" cy="21" r="5" />
      <path d="M17 29c-6-3-9-9-6-15 1-2 4-2 5 0 1 3-2 4-1 7M31 29c6-3 9-9 6-15-1-2-4-2-5 0-1 3 2 4 1 7" />
      <path d="M10.5 13.5l-1.5-1M37.5 13.5l1.5-1" />
    </>
  ),
  // Leather apron raised as a banner.
  kaveh: (
    <>
      <path d="M14 44V6" />
      <path d="M14 8h20l-4 8 4 8H14" />
      <path d="M24 12l3 4-3 4-3-4z" />
    </>
  ),
  // Ox-headed mace.
  fereydun: (
    <>
      <path d="M24 44V22" />
      <circle cx="24" cy="16" r="7" />
      <path d="M17 13c-4-1-6-4-6-7 3 1 5 2 7 4M31 13c4-1 6-4 6-7-3 1-5 2-7 4" />
      <circle cx="21.5" cy="16" r="1" fill="currentColor" />
      <circle cx="26.5" cy="16" r="1" fill="currentColor" />
    </>
  ),
  // A single long feather.
  simurgh: (
    <>
      <path d="M24 6c8 8 10 20 0 36C14 26 16 14 24 6z" />
      <path d="M24 10v34M24 18l-5-4M24 24l-6-4M24 30l-5-4M24 18l5-4M24 24l6-4M24 30l5-4" />
    </>
  ),
  // A nest on a peak, one white feather.
  zal: (
    <>
      <path d="M4 42l12-18 6 8 6-12 16 22z" />
      <path d="M17 24c2 3 8 3 10 0" />
      <path d="M30 8c4 3 5 8 2 12-3-3-4-8-2-12zM30 8l2 12" />
    </>
  ),
  // A tower window with a lasso of hair falling from it.
  rudabeh: (
    <>
      <path d="M8 44V8h14v36" />
      <path d="M12 14a3 3 0 016 0v6h-6z" />
      <path d="M18 20c6 2 10 6 8 11s-8 4-6 8 8 4 12 2" />
    </>
  ),
  // The mace that ends the seventh labour.
  rostam: (
    <>
      <path d="M12 40L30 18" />
      <circle cx="33" cy="15" r="7" />
      <path d="M33 6v-2M42 15h2M39.5 8.5l1.5-1.5M39.5 21.5l1.5 1.5M26.5 8.5L25 7" />
      <path d="M9 43l5-5" strokeWidth="3" />
    </>
  ),
  // A horseshoe and two speed strokes.
  rakhsh: (
    <>
      <path d="M14 38V22a10 10 0 0120 0v16" />
      <path d="M14 38h4M30 38h4" />
      <circle cx="17" cy="26" r=".8" fill="currentColor" />
      <circle cx="31" cy="26" r=".8" fill="currentColor" />
      <path d="M4 20h6M2 26h7M4 32h6" />
    </>
  ),
  // The armlet with its bead.
  tahmineh: (
    <>
      <ellipse cx="24" cy="26" rx="16" ry="8" />
      <ellipse cx="24" cy="26" rx="11" ry="4.5" />
      <path d="M24 13l4 5-4 5-4-5z" />
    </>
  ),
  // A shield split in two.
  sohrab: (
    <>
      <path d="M22 8C16 8 10 10 8 12c0 14 4 24 14 30z" />
      <path d="M26 10c6 0 12 2 14 4 0 12-4 22-14 28" />
      <path d="M22 8l2 6-2 6 2 6-2 6 2 6" />
    </>
  ),
  // A helmet with hair streaming loose.
  gordafarid: (
    <>
      <path d="M12 28a12 12 0 0124 0v4H12z" />
      <path d="M24 16V8" />
      <path d="M12 32c-2 4-6 6-8 6M14 32c0 5-3 8-6 10M36 32c2 3 6 5 8 5" />
    </>
  ),
  // A figure untouched inside a ring of flame.
  siavash: (
    <>
      <path d="M24 42c-8 0-12-6-12-12 0-8 8-10 8-20 6 4 6 10 6 12 2-2 3-5 3-8 5 4 7 10 7 16 0 6-4 12-12 12z" />
      <path d="M24 42c-3 0-5-2-5-5 0-4 5-6 5-10 3 3 5 6 5 10 0 3-2 5-5 5z" />
    </>
  ),
  // A crown under a dark crescent: the dream.
  afrasiab: (
    <>
      <path d="M10 36l2-14 7 6 5-10 5 10 7-6 2 14z" />
      <path d="M10 40h28" />
      <path d="M30 6a7 7 0 100 12 9 9 0 010-12z" />
    </>
  ),
  // The forked tamarisk arrow.
  esfandiyar: (
    <>
      <path d="M8 40L36 12" />
      <path d="M36 12l-8 1M36 12l-1 8" />
      <path d="M30 18l6 0M30 18l0-6" />
      <path d="M8 40l2-7M8 40l7-2M11 37l1-6M11 37l6-1" />
    </>
  ),
};

export function Emblem({ slug, className = "", ring = true }: { slug: string; className?: string; ring?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {ring && <circle cx="24" cy="24" r="23" fill="none" stroke="currentColor" strokeOpacity=".3" />}
      <g fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        {P[slug]}
      </g>
    </svg>
  );
}
