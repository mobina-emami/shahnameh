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
const FRONT = "580,470 640,350 720,220 900,100 1060,30 1180,0 1536,0 1536,435 1290,495 1050,590 940,565 860,600 720,640 600,560";
const BACK = "0,0 300,0 330,40 390,110 400,170 360,250 335,330 328,410 352,480 380,560 300,575 180,470 40,340 0,300";
// Outer part of each wing, hidden on the body layer.
const FRONT_OUTER = "680,340 760,180 900,100 1060,30 1180,0 1536,0 1536,420 1290,470 1050,560 900,555 780,520";
const BACK_OUTER = "0,0 300,0 330,40 320,150 270,280 240,400 120,380 0,290";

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

        <ellipse className="sim-glow" cx="700" cy="480" rx="620" ry="420" fill="url(#sim-glow)" />

        <g id="sim-wing-back" data-pivot="360 520">
          <image href={href} width={W} height={H} clipPath="url(#sim-clip-back)" />
        </g>
        <g id="sim-body" data-pivot="600 600">
          <image href={href} width={W} height={H} mask="url(#sim-mask-body)" />
        </g>
        <g id="sim-wing-front" data-pivot="600 545">
          <image href={href} width={W} height={H} clipPath="url(#sim-clip-front)" />
        </g>
      </g>
    </g>
  );
}
