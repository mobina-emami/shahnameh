"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

let firstLoad = true;

/**
 * Chapter transition between pages: a gold brush stroke sweeps across and the
 * new page rises in. Not on the first load (the page has its own opening), and
 * never hides content without JS: everything starts visible.
 */
export default function Template({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  const stroke = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (firstLoad) {
      firstLoad = false;
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline();
    tl.fromTo(stroke.current, { scaleX: 0, opacity: 1, transformOrigin: "100% 50%" }, { scaleX: 1, duration: 0.45, ease: "expo.out" })
      .to(stroke.current, { opacity: 0, duration: 0.4 }, 0.35)
      .from(page.current, { y: 24, opacity: 0, duration: 0.6, ease: "expo.out", clearProps: "all" }, 0.1);
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <>
      <div
        ref={stroke}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-16 z-[var(--z-overlay)] h-[3px] bg-gradient-to-l from-transparent via-gold to-transparent opacity-0"
      />
      <div ref={page} className="flex flex-1 flex-col">
        {children}
      </div>
    </>
  );
}
