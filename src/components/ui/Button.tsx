"use client";

import Link from "next/link";
import { useRef, type ReactNode, type MouseEvent } from "react";
import gsap from "gsap";
import { centreOf, featherGlow, heavyImpact, swordClash, loadFx } from "@/lib/fx";

export type ButtonEffect = "none" | "clash" | "impact" | "glow";

type Common = {
  children: ReactNode;
  variant?: "primary" | "ghost";
  /** Drawn reaction on click. Keep "none" for ordinary actions; effects are for moments. */
  effect?: ButtonEffect;
  className?: string;
};
type AsLink = Common & { href: string; onClick?: never; type?: never; disabled?: never };
type AsButton = Common & { href?: undefined; onClick?: (e: MouseEvent<HTMLButtonElement>) => void; type?: "button" | "submit"; disabled?: boolean };

const STYLE = {
  primary: "bg-gold text-ink hover:bg-gold-hi",
  ghost: "text-parchment/90 ring-1 ring-gold/50 hover:text-gold hover:ring-gold",
};

const RUN = { clash: swordClash, impact: heavyImpact, glow: featherGlow } as const;

/**
 * The site's one button. Squashes on press and springs back (manga timing);
 * optional drawn effect on release. Renders a Link when given href.
 */
export function Button(props: AsLink | AsButton) {
  const { children, variant = "primary", effect = "none", className = "" } = props;
  const ref = useRef<HTMLElement>(null);

  const press = () => {
    if (effect !== "none") loadFx(); // warm the effect canvas before release
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(el, { scaleY: 0.86, scaleX: 1.06, duration: 0.08, ease: "power2.out" });
  };
  const release = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { scaleY: 1, scaleX: 1, duration: 0.5, ease: "elastic.out(1.2, 0.4)" });
    if (effect !== "none") {
      const { x, y } = centreOf(el);
      RUN[effect](x, y);
    }
  };

  const cls = `inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3 font-bold transition-colors duration-[var(--dur-quick)] disabled:opacity-50 ${STYLE[variant]} ${className}`;
  const handlers = {
    onPointerDown: press,
    onPointerUp: release,
    onPointerLeave: () => ref.current && gsap.to(ref.current, { scaleY: 1, scaleX: 1, duration: 0.3 }),
    onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && !e.repeat && press(),
    onKeyUp: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && release(),
  };

  if (props.href !== undefined) {
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} href={props.href} className={cls} {...handlers}>
        {children}
      </Link>
    );
  }
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      className={cls}
      {...handlers}
    >
      {children}
    </button>
  );
}
