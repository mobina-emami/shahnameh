import { Simurgh } from "@/components/art/Simurgh";

/**
 * Opening illustration: the Simurgh over the peaks of Alborz, where the
 * Shahnameh places her nest and where she raised Zal. Original vector drawing
 * in the «جوهر و زر» style: ink ridges, a gold sun disc, gold line-work bird.
 * Layers carry data-layer so the hero can animate and parallax them.
 */
export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sky" cx="50%" cy="38%" r="70%">
          <stop offset="0" stopColor="#3a2a22" />
          <stop offset=".45" stopColor="#1a1512" />
          <stop offset="1" stopColor="#0b0a09" />
        </radialGradient>
        <linearGradient id="ridgeFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c2622" />
          <stop offset="1" stopColor="#151210" />
        </linearGradient>
        <linearGradient id="ridgeNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1715" />
          <stop offset="1" stopColor="#0a0908" />
        </linearGradient>
        <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3c588" />
          <stop offset="1" stopColor="#a8803c" />
        </linearGradient>
      </defs>

      <rect width="1200" height="800" fill="url(#sky)" />

      {/* Sun disc with khatam rosette */}
      <g data-layer="sun" transform="translate(600 300)">
        <circle r="190" fill="none" stroke="#c6a15b" strokeOpacity=".25" />
        <circle r="150" fill="#c6a15b" fillOpacity=".08" stroke="#c6a15b" strokeOpacity=".5" />
        <g stroke="#c6a15b" strokeOpacity=".35" fill="none">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d="M0 -150 L10 -168 L0 -186 L-10 -168Z" transform={`rotate(${i * 22.5})`} />
          ))}
        </g>
      </g>

      {/* Persian cloud bands */}
      <g data-layer="clouds" fill="none" stroke="#c6a15b" strokeOpacity=".28" strokeWidth="1.5">
        <path d="M140 250c30-30 70-30 90 0s60 30 80 0 60-28 80 2c-20 18-50 18-70 4" />
        <path d="M860 210c30-30 70-30 90 0s60 30 80 0 60-28 80 2c-20 18-50 18-70 4" />
        <path d="M960 380c24-22 56-22 72 0s48 22 64 0" />
      </g>

      {/* Far ridges of Alborz */}
      <path
        data-layer="far"
        d="M0 560 L120 470 L210 520 L330 400 L420 470 L520 360 L600 300 L680 370 L790 330 L880 430 L980 380 L1090 470 L1200 420 V800 H0Z"
        fill="url(#ridgeFar)"
      />
      <path
        data-layer="far"
        d="M520 360 L600 300 L680 370"
        fill="none"
        stroke="#c6a15b"
        strokeOpacity=".5"
        strokeWidth="1.5"
      />

      {/* The Simurgh: painted, with wings that spread and beat */}
      <g data-layer="bird">
        <g transform="translate(600 350) scale(0.37)">
          <Simurgh />
        </g>
      </g>

      {/* Near ridges, solid ink */}
      <path
        data-layer="near"
        d="M0 650 L160 560 L260 610 L380 540 L470 600 L560 570 L640 620 L760 540 L860 600 L980 550 L1080 610 L1200 570 V800 H0Z"
        fill="url(#ridgeNear)"
      />
      <path
        data-layer="near"
        d="M0 650 L160 560 L260 610 L380 540 L470 600 L560 570 L640 620 L760 540 L860 600 L980 550 L1080 610 L1200 570"
        fill="none"
        stroke="#c6a15b"
        strokeOpacity=".22"
      />
      <rect y="700" width="1200" height="100" fill="#11100f" />
    </svg>
  );
}
