# پرامپت سیمرغ صفحه‌ی اول (برای ChatGPT)

کل متن زیر خط را در ChatGPT بچسبانید. جوابش یک فایل `Simurgh.tsx` است؛ همان را برای من بفرستید (متن کد یا لینک گفتگو) تا جایگزین کنم.

---

You are an expert SVG illustrator and React/TypeScript developer. Redesign the Simurgh (the mythical Persian bird from Ferdowsi's Shahnameh) for the opening scene of a Persian storytelling website. The current drawing looks like a cheap stick-figure bird: a plain teardrop body, wings made of identical spiky leaves, and three thin spiral tails. I need a far more beautiful, detailed, majestic bird.

## Art direction
- Style: gold line-work in the manner of Safavid / Timurid Persian miniature painting and illuminated manuscripts (tazhib). Think of the Simurgh in classical Persian art: a long graceful neck, a crested head with a curved beak and a clearly drawn eye, wings spread wide and lifted in flight, each wing built from layered, curved, overlapping feathers of different lengths (not identical spikes), and a very long, flowing tail of several ribbon-like plumes with peacock-style "eyes", curling like the cloud-scrolls (chi) of Persian art.
- Elegant, calligraphic curves; varied line rhythm; no geometric or clip-art look. Symmetry is not required; a slight 3/4 turn of the head looks more alive.
- It must read well as a line drawing on a very dark background (#14110f), seen large (about 900 px wide on desktop).
- No text, no letters, no background, no frame.

## Hard technical contract (must follow exactly; the page animates this component)
1. Output ONE file, `Simurgh.tsx`, TypeScript + React, no imports, no external libraries.
2. Export exactly: `export function Simurgh({ className = "", strokeWidth = 2 }: { className?: string; strokeWidth?: number })`
3. It returns a single SVG `<g>` element (NOT an `<svg>`); it is placed inside an existing `<svg viewBox="0 0 1200 800">` with `transform="translate(600 300) scale(0.78)"`.
4. Coordinate system: origin (0,0) is between the shoulders. The whole bird must fit inside x from -320 to 320 and y from -230 to 290 (about 640 × 520 units). Wings go up, tail goes down.
5. The outer `<g>` must have: `className={className} stroke="url(#goldLine)" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"`. The gradient `#goldLine` already exists in the page; do not define it.
6. Every visible line is a `<path>` (or `<circle>`) with the attribute `data-stroke`. The page "draws" each `[data-stroke]` path on entrance with stroke-dasharray, one after another (stagger 0.06 s, total ~2 s). So:
   - Use between 25 and 60 `data-stroke` paths, in a sensible drawing order (body and head first, then wings from the body outward, then tail plumes, then small details).
   - Each path should be one continuous stroke (avoid hundreds of tiny paths; avoid one giant path).
7. Shapes that should get a faint gold fill go inside `<g className="simurgh-fill" fill="#c6a15b" fillOpacity=".12">` (the page fades this fill in after drawing). Lines that must stay unfilled go inside `<g fill="none">`.
8. Colours: only `url(#goldLine)` for strokes, `#c6a15b` for fills, and `#e3c588` for at most a few small accents (for example the eye). No other colours, no filters, no `<defs>`, no gradients of your own, no images.
9. Keep the file under about 25 KB. Path coordinates rounded to 1 decimal.
10. You may generate repeated feathers with small helper functions in TypeScript (as the current file does), but the result must be deterministic (no Math.random).

## Current file, for reference (replace it entirely)

```tsx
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

function wing(side: -1 | 1) {
  const primaries: string[] = [];
  const coverts: string[] = [];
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
        <path data-stroke d="M-26 0 C-30 -40 20 -52 34 -20 C44 6 30 50 0 78 C-22 56 -24 24 -26 0Z" />
        <path data-stroke d="M18 -30 C34 -70 58 -96 84 -104 C100 -108 110 -98 104 -88 C92 -80 70 -62 42 -16Z" />
        <path data-stroke d="M104 -96 L126 -92 L106 -86Z" />
      </g>
      <g fill="none">
        <path data-stroke d="M86 -104 C84 -126 94 -142 112 -150" />
        <path data-stroke d="M92 -104 C94 -124 108 -134 124 -136" />
        <path data-stroke d="M80 -102 C72 -120 74 -136 86 -148" />
        <path data-stroke d="M-8 70 C-40 140 -120 180 -200 170 C-256 162 -278 128 -258 104 C-242 86 -214 96 -218 116" />
        <path data-stroke d="M0 76 C-6 160 -40 230 -100 262 C-140 282 -178 268 -172 244 C-166 226 -142 230 -144 246" />
        <path data-stroke d="M8 72 C40 150 100 196 176 200 C232 202 256 170 238 150 C224 136 200 146 206 162" />
        <circle cx="-214" cy="114" r="5" />
        <circle cx="-150" cy="244" r="5" />
        <circle cx="210" cy="158" r="5" />
        <circle cx="98" cy="-96" r="2.6" fill="#e3c588" stroke="none" />
      </g>
    </g>
  );
}
```

Before writing the code, briefly describe the bird you will draw. Then give the complete `Simurgh.tsx` in one code block. If you can, also render a preview of it so I can see it.
