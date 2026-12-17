import { seeded } from "@/lib/motion";

type Props = {
  /** Number of strokes. */
  count?: number;
  /** Empty radius in the centre, 0–1 of the half-diagonal. */
  focus?: number;
  color?: string;
  seed?: number;
  className?: string;
};

/**
 * Manga focus lines: tapered ink wedges converging on the centre.
 * Pure SVG, deterministic, rendered on the server.
 */
export function SpeedLines({
  count = 90,
  focus = 0.32,
  color = "currentColor",
  seed = 7,
  className,
}: Props) {
  const rnd = seeded(seed);
  const R = 100;
  const wedges: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + rnd() * 0.05;
    const w = 0.004 + rnd() * 0.012;
    const inner = R * (focus + rnd() * 0.25);
    const x0 = Math.cos(a) * inner;
    const y0 = Math.sin(a) * inner;
    const x1 = Math.cos(a - w) * R * 1.5;
    const y1 = Math.sin(a - w) * R * 1.5;
    const x2 = Math.cos(a + w) * R * 1.5;
    const y2 = Math.sin(a + w) * R * 1.5;
    wedges.push(
      `M${x0.toFixed(2)} ${y0.toFixed(2)}L${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}Z`,
    );
  }
  return (
    <svg
      viewBox="-100 -100 200 200"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <path d={wedges.join("")} fill={color} />
    </svg>
  );
}
