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
      const wingF = one("#sim-wing-front");
      const wingB = one("#sim-wing-back");
      const handF = one("#sim-wing-front-hand");
      const handB = one("#sim-wing-back-hand");
      const featF = q("#sim-wing-front-hand .sim-feather");
      const featB = q("#sim-wing-back-hand .sim-feather");

      const intro = gsap.timeline({ defaults: { ease: "expo.out" } })
        .from(q("[data-layer='sun']"), { scale: 0.6, opacity: 0, duration: 2, transformOrigin: "50% 50%" })
        .from(q("[data-layer='far']"), { y: 80, opacity: 0, duration: 1.6 }, 0.1)
        .from(q("[data-layer='near']"), { y: 140, duration: 1.4 }, 0.2)
        .from(q("[data-layer='clouds']"), { x: 60, opacity: 0, duration: 2.4 }, 0.3);

      if (wingF && wingB) {
        // The bird rises in with wings folded against the body, then unfolds
        // joint by joint: shoulder, wrist, then the primaries fan out one by one.
        intro
          .from(one("#sim-root"), { opacity: 0, y: 70, scale: 0.86, svgOrigin: "0 0", duration: 1.6, ease: "power3.out" }, 0.4)
          .from(wingF, { rotation: 72, duration: 1.5, ease: "power3.inOut" }, 0.9)
          .from(wingB, { rotation: -72, duration: 1.5, ease: "power3.inOut" }, 0.95)
          .from(handF, { rotation: 48, duration: 1.3, ease: "power2.inOut" }, 1.25)
          .from(handB, { rotation: -48, duration: 1.3, ease: "power2.inOut" }, 1.3)
          .from(featF, { rotation: 22, duration: 1.1, ease: "back.out(1.6)", stagger: 0.07 }, 1.6)
          .from(featB, { rotation: -22, duration: 1.1, ease: "back.out(1.6)", stagger: 0.07 }, 1.65)
          .from(one("#sim-head"), { rotation: -14, duration: 1.4, ease: "power2.out" }, 1.2)
          .from(q(".sim-plume"), { rotation: (i) => (i % 2 ? 10 : -10), opacity: 0, duration: 1.6, stagger: 0.08, ease: "power2.out" }, 0.9);

        // Then a slow, living flight: a quicker downstroke, an easier upstroke,
        // the wrist and feathers trailing the shoulder, the body lifting on each beat.
        const beat = gsap.timeline({ repeat: -1, paused: true });
        beat
          .to(wingF, { rotation: 16, duration: 0.7, ease: "sine.in" }, 0)
          .to(wingB, { rotation: -14, duration: 0.7, ease: "sine.in" }, 0.03)
          .to(handF, { rotation: 12, duration: 0.7, ease: "sine.in" }, 0.1)
          .to(handB, { rotation: -10, duration: 0.7, ease: "sine.in" }, 0.13)
          .to(featF, { rotation: 4, duration: 0.6, ease: "sine.in", stagger: 0.03 }, 0.15)
          .to(featB, { rotation: -4, duration: 0.6, ease: "sine.in", stagger: 0.03 }, 0.18)
          .to(one("#sim-root"), { y: -8, duration: 0.7, ease: "sine.out" }, 0.2)
          .to([wingF, handF, wingB, handB], { rotation: 0, duration: 1.3, ease: "sine.inOut" }, 0.8)
          .to([...featF, ...featB], { rotation: 0, duration: 1.2, ease: "sine.inOut", stagger: 0.02 }, 0.9)
          .to(one("#sim-root"), { y: 0, duration: 1.3, ease: "sine.inOut" }, 0.9)
          .to({}, { duration: 0.6 }); // glide between beats
        intro.call(() => void beat.play(), undefined, 3.4);

        // Head and tail drift on their own slower rhythms, so nothing looks looped.
        gsap.to(one("#sim-head"), { rotation: 4, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 3.2 });
        gsap.to(one("#sim-neck"), { rotation: 2, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 3.4 });
        q(".sim-plume").forEach((p, i) =>
          gsap.to(p, { rotation: i % 2 ? 3 : -3, duration: 2.2 + i * 0.35, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 3 + i * 0.2 }),
        );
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
