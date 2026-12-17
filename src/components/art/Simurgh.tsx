/**
 * The Simurgh as gold line-work, after the fan-winged birds of Persian
 * miniature painting: layered feather fans, a crested head, and three long
 * curling tail plumes. Geometry is generated, so the same bird can be reused
 * at any size and stays identical everywhere (Character Bible rule).
 * Draw at origin (0,0) = between the shoulders; about 640×520 units.
 */

type Pt = [number, number];

function leaf(base: Pt, angleDeg: number, length: number, width: number): string {
  const a = (angleDeg * Math.PI) / 180;
  const tip: Pt = [base[0] + Math.cos(a) * length, base[1] + Math.sin(a) * length];
  const n: Pt = [-Math.sin(a), Math.cos(a)];
  const mid: Pt = [base[0] + Math.cos(a) * length * 0.55, base[1] + Math.sin(a) * length * 0.55];
  const c1: Pt = [mid[0] + n[0] * width, mid[1] + n[1] * width];
  const c2: Pt = [mid[0] - n[0] * width, mid[1] - n[1] * width];
  const f = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  return `M${f(base)}Q${f(c1)} ${f(tip)}Q${f(c2)} ${f(base)}Z`;
}

/** One wing as feather fans; side -1 = left, 1 = right. */
function wing(side: -1 | 1) {
  const primaries: string[] = [];
  const coverts: string[] = [];
  // Angles measured on screen (0° = right, -90° = up). Left wing fans up-left.
  const mirror = (deg: number) => (side === 1 ? deg : 180 - deg);
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const base: Pt = [side * (18 + t * 70), -6 - t * 30];
    primaries.push(leaf(base, mirror(-20 - t * 62), 150 + Math.sin(t * Math.PI) * 120, 13));
  }
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const base: Pt = [side * (10 + t * 40), -t * 14];
    coverts.push(leaf(base, mirror(-14 - t * 58), 80 + Math.sin(t * Math.PI) * 40, 11));
  }
  return { primaries: primaries.join(""), coverts: coverts.join("") };
}

const L = wing(-1);
const R = wing(1);

export function Simurgh({ className = "", strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <g className={className} stroke="url(#goldLine)" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <g className="simurgh-fill" fill="#c6a15b" fillOpacity=".12">
        <path data-stroke d={L.primaries} />
        <path data-stroke d={R.primaries} />
        <path data-stroke d={L.coverts} fillOpacity=".2" />
        <path data-stroke d={R.coverts} fillOpacity=".2" />
        {/* body: a teardrop leaning toward the head */}
        <path data-stroke d="M-26 0 C-30 -40 20 -52 34 -20 C44 6 30 50 0 78 C-22 56 -24 24 -26 0Z" />
        {/* neck and head, turned right and lifted */}
        <path data-stroke d="M18 -30 C34 -70 58 -96 84 -104 C100 -108 110 -98 104 -88 C92 -80 70 -62 42 -16Z" />
        <path data-stroke d="M104 -96 L126 -92 L106 -86Z" />
      </g>
      <g fill="none">
        {/* crest: three flame-like plumes */}
        <path data-stroke d="M86 -104 C84 -126 94 -142 112 -150" />
        <path data-stroke d="M92 -104 C94 -124 108 -134 124 -136" />
        <path data-stroke d="M80 -102 C72 -120 74 -136 86 -148" />
        {/* tail: three long curling plumes */}
        <path data-stroke d="M-8 70 C-40 140 -120 180 -200 170 C-256 162 -278 128 -258 104 C-242 86 -214 96 -218 116" />
        <path data-stroke d="M0 76 C-6 160 -40 230 -100 262 C-140 282 -178 268 -172 244 C-166 226 -142 230 -144 246" />
        <path data-stroke d="M8 72 C40 150 100 196 176 200 C232 202 256 170 238 150 C224 136 200 146 206 162" />
        {/* tail eyes */}
        <circle cx="-214" cy="114" r="5" />
        <circle cx="-150" cy="244" r="5" />
        <circle cx="210" cy="158" r="5" />
        <circle cx="98" cy="-96" r="2.6" fill="#e3c588" stroke="none" />
      </g>
    </g>
  );
}
