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
      // Every rig group turns around its own joint (data-pivot, SVG units).
      q<SVGGElement>("#sim-root [data-pivot]").forEach((g) => gsap.set(g, { svgOrigin: g.dataset.pivot }));
      const one = (sel: string) => q(sel)[0];
      const bird = one("#sim-root");
      const wingF = one("#sim-wing-front");
      const wingB = one("#sim-wing-back");

      const intro = gsap.timeline({ defaults: { ease: "expo.out" } })
        .from(q("[data-layer='sun']"), { scale: 0.6, opacity: 0, duration: 2, transformOrigin: "50% 50%" })
        .from(q("[data-layer='far']"), { y: 80, opacity: 0, duration: 1.6 }, 0.1)
        .from(q("[data-layer='near']"), { y: 140, duration: 1.4 }, 0.2)
        .from(q("[data-layer='clouds']"), { x: 60, opacity: 0, duration: 2.4 }, 0.3);

      if (bird && wingF && wingB) {
        // The bird rises out of the glow with wings lowered, then spreads them
        // in one slow stroke that overshoots a little, as a big bird does.
        intro
          .from(bird, { opacity: 0, y: 60, scale: 0.9, svgOrigin: "0 0", duration: 1.8, ease: "power3.out" }, 0.4)
          .from(q(".sim-glow"), { opacity: 0, duration: 2.4, ease: "sine.out" }, 0.4)
          .from(wingF, { rotation: 14, duration: 1.6, ease: "back.out(1.3)" }, 0.9)
          .from(wingB, { rotation: -13, duration: 1.6, ease: "back.out(1.3)" }, 1.0);

        // Then a slow flight: a quicker downstroke, an easier upstroke that
        // lifts a little past rest, the far wing a beat behind the near one,
        // and the body rising as the wings push down.
        const beat = gsap.timeline({ repeat: -1, paused: true });
        beat
          .to(wingF, { rotation: 9, scale: 0.97, duration: 0.65, ease: "sine.in" }, 0)
          .to(wingB, { rotation: -8, scale: 0.97, duration: 0.65, ease: "sine.in" }, 0.08)
          .to(bird, { y: -10, duration: 0.8, ease: "sine.out" }, 0.25)
          .to(wingF, { rotation: -3, scale: 1, duration: 1.1, ease: "sine.inOut" }, 0.65)
          .to(wingB, { rotation: 3, scale: 1, duration: 1.1, ease: "sine.inOut" }, 0.73)
          .to(bird, { y: 0, duration: 1.2, ease: "sine.inOut" }, 1.05)
          .to([wingF, wingB], { rotation: 0, duration: 0.7, ease: "sine.out" }, 1.75)
          .to({}, { duration: 0.5 }); // glide between beats
        intro.call(() => void beat.play(), undefined, 2.8);

        // The glow breathes on its own slower rhythm, so the motion never looks like one loop.
        gsap.to(q(".sim-glow"), { opacity: 0.6, duration: 2.3, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 3 });
      }

      intro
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
