"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven scene: build a GSAP timeline tied to scrolling through `ref`.
 * Skipped entirely for reduced motion, so content must look right unanimated.
 * `build` gets a scoped selector and returns the timeline's ScrollTrigger vars.
 */
export function useScrollScene(
  ref: RefObject<HTMLElement | null>,
  build: (q: (sel: string) => Element[], tl: gsap.core.Timeline) => void,
  trigger: ScrollTrigger.Vars = { start: "top 75%", end: "bottom 25%", scrub: 0.6 },
) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, ...trigger } });
      build(gsap.utils.selector(el), tl);
    }, el);
    return () => ctx.revert();
    // build/trigger are expected to be stable for a scene
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
