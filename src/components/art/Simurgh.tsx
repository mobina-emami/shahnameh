import { asset } from "@/lib/backend";

/**
 * The hero Simurgh: a painted, transparent image (made with ChatGPT for this
 * site) cut into a rig so the wings can move.
 *
 * Coordinates are the image's own pixels (1536 x 1024), centred on 0 0 by the
 * inner group. Each wing is the same image clipped to that wing and turned at
 * its shoulder (data-pivot). The body layer hides only the outer part of each
 * wing, so when a wing moves the feathers nearest the body stay painted behind
 * it instead of leaving a hole.
 */
const W = 1536;
const H = 1024;
const SRC = "/hero/simurgh-1536.webp";

// Whole wing, used to cut the moving layer.
const FRONT = "555,525 640,450 700,420 760,300 880,150 940,110 1000,60 1080,0 1536,0 1536,340 1400,390 1240,470 1080,560 920,640 760,660 600,600";
const BACK = "120,140 200,40 360,0 680,0 700,120 690,300 640,400 560,400 500,350 496,220 490,200 400,184 300,200 220,260 150,280 120,220";
// Outer part of each wing, hidden on the body layer.
const FRONT_OUTER = "690,445 705,410 745,295 860,140 920,100 985,50 1060,0 1536,0 1536,330 1400,375 1240,445 1080,520 900,580 760,560";
const BACK_OUTER = "130,150 200,40 360,0 680,0 690,120 650,260 560,240 480,190 400,170 300,190 220,240 150,260";

export function Simurgh({ className = "" }: { className?: string }) {
  const href = asset(SRC);
  return (
    <g id="sim-root" className={className}>
      <g transform={`translate(${-W / 2} ${-H / 2})`}>
        <defs>
          <clipPath id="sim-clip-front" clipPathUnits="userSpaceOnUse">
            <polygon points={FRONT} />
          </clipPath>
          <clipPath id="sim-clip-back" clipPathUnits="userSpaceOnUse">
            <polygon points={BACK} />
          </clipPath>
          <mask id="sim-mask-body" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill="#fff" />
            <polygon points={FRONT_OUTER} fill="#000" />
            <polygon points={BACK_OUTER} fill="#000" />
          </mask>
          <radialGradient id="sim-glow">
            <stop offset="0" stopColor="#f3c36b" stopOpacity=".4" />
            <stop offset=".55" stopColor="#c6862f" stopOpacity=".1" />
            <stop offset="1" stopColor="#c6862f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse className="sim-glow" cx="740" cy="500" rx="620" ry="420" fill="url(#sim-glow)" />

        <g id="sim-wing-back" data-pivot="540 380">
          <image href={href} width={W} height={H} clipPath="url(#sim-clip-back)" />
        </g>
        <g id="sim-body" data-pivot="600 600">
          <image href={href} width={W} height={H} mask="url(#sim-mask-body)" />
        </g>
        <g id="sim-wing-front" data-pivot="560 560">
          <image href={href} width={W} height={H} clipPath="url(#sim-clip-front)" />
        </g>
      </g>
    </g>
  );
}
