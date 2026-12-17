"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Delay in ms, for staggering siblings. */
  delay?: number;
  as?: "div" | "li" | "article" | "section";
};

/**
 * Ink-brush reveal on scroll: content slides up and its clip opens from the
 * right edge (the start of an RTL line). Content is visible without JS.
 */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen
    setState("hidden");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style =
    state === "hidden"
      ? { opacity: 0, transform: "translateY(32px)", clipPath: "inset(0 0 0 100%)" }
      : state === "shown"
        ? {
            opacity: 1,
            transform: "none",
            clipPath: "inset(0 0 0 0)",
            transition: `opacity 700ms var(--ease-brush) ${delay}ms, transform 900ms var(--ease-brush) ${delay}ms, clip-path 1100ms var(--ease-brush) ${delay}ms`,
          }
        : undefined;

  return (
    // @ts-expect-error polymorphic ref is fine for these intrinsic tags
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
