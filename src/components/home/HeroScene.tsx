"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { HeroArt } from "./HeroArt";
import { ParticleField } from "@/components/fx/ParticleField";
import { Button } from "@/components/ui/Button";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Opening scene. Content is server-rendered in its final state so crawlers and
 * no-JS readers see everything; the entrance plays only on the client.
 */
export function HeroScene() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = root.current;
    // Skip the entrance when motion is reduced, or when the page opens in a
    // background tab (rAF is paused there and the scene would stay empty).
    if (!el || reduced || document.visibilityState === "hidden") return;
    const q = gsap.utils.selector(el);

    const ctx = gsap.context(() => {
      const strokes = q<SVGPathElement>("[data-stroke]");
      strokes.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.timeline({ defaults: { ease: "expo.out" } })
        .from(q("[data-layer='sun']"), { scale: 0.6, opacity: 0, duration: 2, transformOrigin: "50% 50%" })
        .from(q("[data-layer='far']"), { y: 80, opacity: 0, duration: 1.6 }, 0.1)
        .from(q("[data-layer='near']"), { y: 140, duration: 1.4 }, 0.2)
        .from(q("[data-layer='clouds']"), { x: 60, opacity: 0, duration: 2.4 }, 0.3)
        .to(strokes, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", stagger: 0.06 }, 0.6)
        .from(q(".simurgh-fill"), { fillOpacity: 0, duration: 1.2 }, 2.2)
        .from(q(".hero-eyebrow"), { y: 16, opacity: 0, duration: 0.8 }, 0.7)
        .from(q(".hero-title"), { y: 40, opacity: 0, letterSpacing: "0.2em", duration: 1.4 }, 0.8)
        .from(q(".hero-verse > *"), { opacity: 0, y: 12, duration: 1, stagger: 0.25 }, 1.3)
        .from(q(".hero-cta"), { opacity: 0, y: 12, duration: 0.8 }, 1.7);

      // Subtle pointer parallax on the art layers
      const layers: [string, number][] = [["sun", 10], ["clouds", 18], ["far", 8], ["bird", 22], ["near", 4]];
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach(([name, depth]) =>
          gsap.to(q(`[data-layer='${name}']`), { x: -nx * depth, y: -ny * depth * 0.6, duration: 1.2, ease: "power3.out", overwrite: "auto" }),
        );
      };
      el.addEventListener("pointermove", onMove);
      return () => el.removeEventListener("pointermove", onMove);
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={root} className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink" aria-labelledby="hero-title">
      <HeroArt className="absolute inset-0 -z-20 h-full w-full" />
      <ParticleField mode="feathers" density={0.7} className="absolute inset-0 -z-10 h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-6 pb-16 sm:px-10 sm:pb-24">
        <p className="hero-eyebrow text-caption tracking-wide text-gold">
          حماسهٔ فردوسی · با گفتارهای دکتر محمدجعفر محجوب
        </p>
        <h1 id="hero-title" className="hero-title mt-3 font-display text-[clamp(4rem,13vw,10rem)] leading-[0.95] text-parchment">
          شاهنامه
        </h1>
        <figure className="hero-verse mt-6 max-w-xl">
          <blockquote className="beyt text-[1.2rem] text-parchment/85 sm:text-[1.35rem]">
            <span>به نام خداوندِ جان و خرد</span>
            <span>کز این برتر، اندیشه، بر نگذرد</span>
          </blockquote>
          <figcaption className="sr-only">فردوسی، شاهنامه، آغاز کتاب</figcaption>
        </figure>
        <div className="hero-cta mt-10 flex flex-wrap gap-4">
          <Button href="#world" effect="glow">
            ورود به جهان شاهنامه
          </Button>
          <Button href="#audio" variant="ghost">
            گفتارهای محجوب
          </Button>
        </div>
      </div>
    </section>
  );
}
