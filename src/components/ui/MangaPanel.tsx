import type { ReactNode } from "react";
import { SpeedLines } from "@/components/fx/SpeedLines";

type Props = {
  children: ReactNode;
  /** Cut one corner like a manga gutter. */
  cut?: "none" | "top-left" | "bottom-left";
  tone?: "ink" | "lapis" | "burgundy" | "gold" | "div";
  /** Focus lines appear on hover/focus-within. */
  lines?: boolean;
  seed?: number;
  className?: string;
  as?: "div" | "article" | "li" | "section";
};

const TONE = {
  ink: "bg-charcoal/40",
  lapis: "bg-lapis/30",
  burgundy: "bg-burgundy/35",
  gold: "bg-gold/10",
  div: "bg-div/50",
};

// In RTL the reading line ends on the left, so the cut sits there.
const CUT = {
  none: undefined,
  "top-left": "polygon(2.5rem 0, 100% 0, 100% 100%, 0 100%, 0 2.5rem)",
  "bottom-left": "polygon(0 0, 100% 0, 100% 100%, 2.5rem 100%, 0 calc(100% - 2.5rem))",
};

/** A story panel: ink frame, optional cut corner, focus lines on hover. */
export function MangaPanel({ children, cut = "none", tone = "ink", lines = true, seed = 1, className = "", as: Tag = "div" }: Props) {
  return (
    <Tag
      className={`group relative isolate overflow-hidden p-7 ring-1 ring-gold/25 sm:p-10 ${TONE[tone]} ${className}`}
      style={{ clipPath: CUT[cut] }}
    >
      {lines && (
        <SpeedLines
          seed={seed}
          count={60}
          focus={0.55}
          className="absolute inset-0 -z-10 h-full w-full text-ink/40 opacity-0 transition-opacity duration-[var(--dur-scene)] group-hover:opacity-100 group-focus-within:opacity-100"
        />
      )}
      {children}
    </Tag>
  );
}
