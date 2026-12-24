import type { FChild, FNode, FTree } from "@/lib/family";

/**
 * Lays the family trees out as one chart: each person in a box, wives and
 * husbands beside them joined by a marriage line, children in the row below
 * hanging from that couple. Computed left-to-right, then mirrored for RTL.
 */
export type LBox = {
  key: string;
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** 0: has a character page, 1: everyone else, 2: a pointer to where this person is drawn in full */
  tier: 0 | 1 | 2;
  home?: string;
  unnamed?: boolean;
  sub?: string;
};
export type LTree = { id: string; title: string; x: number; y: number; w: number; root: string };
export type FamilyLayout = {
  width: number;
  height: number;
  boxes: LBox[];
  /** polylines as flat [x1,y1,x2,y2,…] lists */
  lines: number[][];
  rings: { x: number; y: number }[];
  trees: LTree[];
};

const ROW = 128;
const GAP = 26;
const SP = 46;
const CY = 27; // centre line of a row, measured from the row's top
const FS = [21, 16, 13.5];
const H = [52, 40, 32];

function boxW(name: string, tier: 0 | 1 | 2) {
  return Math.max(tier === 2 ? 64 : 84, Math.round([...name].length * FS[tier] * 0.6 + (tier === 0 ? 42 : 30)));
}

export function layoutFamily(trees: FTree[], parentsOf: Record<string, string[]>, names: Record<string, string>): FamilyLayout {
  const boxes: LBox[] = [];
  const lines: number[][] = [];
  const rings: { x: number; y: number }[] = [];
  const memo = new Map<FNode, number>();

  const tierOf = (n: { slug?: string }) => (n.slug ? 0 : 1) as 0 | 1;
  // Spouse 0 sits on one side of the person, spouse 1 on the other.
  const unitW = (n: FNode) =>
    boxW(n.person.name, tierOf(n.person)) +
    n.spouses.reduce((s, sp) => s + SP + boxW(sp.person.name, sp.ref ? 2 : tierOf(sp.person)), 0);
  const groups = (n: FNode): { origin: "s0" | "self" | "s1"; items: FChild[] }[] =>
    [
      { origin: "s0" as const, items: n.spouses[0]?.children ?? [] },
      { origin: "self" as const, items: n.children },
      { origin: "s1" as const, items: n.spouses[1]?.children ?? [] },
    ].filter((g) => g.items.length);
  const itemW = (c: FChild) => (c.node ? measure(c.node) : boxW(c.ref!.person.name, 2));
  function childrenW(n: FNode) {
    const all = groups(n).flatMap((g) => g.items);
    return all.reduce((s, c) => s + itemW(c), 0) + GAP * Math.max(0, all.length - 1);
  }
  function measure(n: FNode): number {
    if (!memo.has(n)) memo.set(n, Math.max(unitW(n), childrenW(n)));
    return memo.get(n)!;
  }

  let maxY = 0;
  function place(n: FNode, left: number, top: number) {
    const W = measure(n);
    const cy = top + CY;
    maxY = Math.max(maxY, top + ROW);
    let x = left + (W - unitW(n)) / 2;
    const unit: { cx: number; l: number; r: number; h: number }[] = [];
    const put = (key: string, id: string, name: string, tier: 0 | 1 | 2, extra: Partial<LBox>) => {
      const w = boxW(name, tier);
      const h = H[tier];
      boxes.push({ key, id, name, x, y: cy - h / 2, w, h, tier, ...extra });
      unit.push({ cx: x + w / 2, l: x, r: x + w, h });
      x += w;
    };
    const spouse = (i: number) => {
      const s = n.spouses[i];
      if (!s) return;
      put(`${n.anchor}~${s.id}`, s.id, s.person.name, s.ref ? 2 : tierOf(s.person), {
        home: s.ref?.anchor,
        unnamed: s.person.unnamed,
      });
    };
    spouse(0);
    if (n.spouses[0]) x += SP;
    put(n.anchor, n.id, n.person.name, tierOf(n.person), { unnamed: n.person.unnamed });
    if (n.spouses[1]) x += SP;
    spouse(1);

    const self = unit[n.spouses[0] ? 1 : 0];
    const gapMid = (a: { r: number }, b: { l: number }) => (a.r + b.l) / 2;
    if (n.spouses[0]) {
      lines.push([unit[0].r, cy, self.l, cy]);
      rings.push({ x: gapMid(unit[0], self), y: cy });
    }
    if (n.spouses[1]) {
      const s1 = unit[unit.length - 1];
      lines.push([self.r, cy, s1.l, cy]);
      rings.push({ x: gapMid(self, s1), y: cy });
    }

    const gs = groups(n);
    let cx = left + (W - childrenW(n)) / 2;
    const childTop = top + ROW;
    const busBase = cy + H[0] / 2 + (ROW - H[0]) / 2;
    gs.forEach((g, gi) => {
      const origin =
        g.origin === "self"
          ? { x: self.cx, y: cy + self.h / 2 }
          : g.origin === "s0"
            ? { x: gapMid(unit[0], self), y: cy }
            : { x: gapMid(self, unit[unit.length - 1]), y: cy };
      const bus = busBase + (gi - (gs.length - 1) / 2) * 8;
      const centres: number[] = [];
      for (const c of g.items) {
        const w = itemW(c);
        if (c.node) {
          place(c.node, cx, childTop);
          const b = boxes.find((bx) => bx.key === c.node!.anchor)!;
          centres.push(b.x + b.w / 2);
          lines.push([b.x + b.w / 2, bus, b.x + b.w / 2, b.y]);
        } else {
          const r = c.ref!;
          const bw = boxW(r.person.name, 2);
          const bx = cx + (w - bw) / 2;
          boxes.push({ key: `${n.anchor}>${r.id}`, id: r.id, name: r.person.name, x: bx, y: childTop + CY - H[2] / 2, w: bw, h: H[2], tier: 2, home: r.anchor });
          centres.push(bx + bw / 2);
          lines.push([bx + bw / 2, bus, bx + bw / 2, childTop + CY - H[2] / 2]);
          maxY = Math.max(maxY, childTop + ROW);
        }
        cx += w + GAP;
      }
      lines.push([origin.x, origin.y, origin.x, bus]);
      const lo = Math.min(origin.x, ...centres);
      const hi = Math.max(origin.x, ...centres);
      if (hi > lo) lines.push([lo, bus, hi, bus]);
    });
  }

  // Shelf-pack the trees into about two rows, so the whole chart suits a wide screen.
  const sizes = trees.map((t) => t.roots.reduce((s, r) => s + measure(r), 0) + GAP * 2 * (t.roots.length - 1));
  const total = sizes.reduce((a, b) => a + b, 0);
  const shelf = Math.max(...sizes, (total + 150 * trees.length) * 0.56);
  const TG = 150;
  const placed: LTree[] = [];
  let sx = 0;
  let sy = 0;
  let rowBottom = 0;
  trees.forEach((t, i) => {
    if (sx > 0 && sx + sizes[i] > shelf) {
      sx = 0;
      sy = rowBottom + 110;
    }
    const top = sy + 64;
    maxY = top;
    let rx = sx;
    for (const r of t.roots) {
      place(r, rx, top);
      rx += measure(r) + GAP * 2;
    }
    placed.push({ id: t.id, title: t.title, x: sx, y: sy, w: sizes[i], root: t.roots[0].anchor });
    rowBottom = Math.max(rowBottom, maxY);
    sx += sizes[i] + TG;
  });

  // Parents who are not drawn anywhere (a bride's father, say) go under the child's box as a caption.
  const drawn = new Set(boxes.filter((b) => b.tier !== 2).map((b) => b.id));
  const captioned = new Set<string>();
  for (const b of boxes) {
    if (b.tier === 2 || captioned.has(b.id)) continue;
    const missing = (parentsOf[b.id] ?? []).filter((p) => !drawn.has(p));
    if (missing.length) {
      b.sub = `فرزند ${missing.map((p) => names[p]).join(" و ")}`;
      captioned.add(b.id);
    }
  }

  const width = Math.max(...placed.map((t) => t.x + t.w));
  const height = rowBottom + 20;
  const mx = (x: number) => width - x;
  for (const b of boxes) b.x = width - b.x - b.w;
  for (const t of placed) t.x = width - t.x - t.w;
  for (const l of lines) for (let i = 0; i < l.length; i += 2) l[i] = mx(l[i]);
  for (const r of rings) r.x = mx(r.x);
  return { width, height, boxes, lines, rings, trees: placed };
}
