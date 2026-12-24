"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Cite, FamilyLink, FamilyPerson } from "@/lib/family";
import type { FamilyLayout, LBox } from "@/lib/familyLayout";

type Props = {
  layout: FamilyLayout;
  people: Record<string, FamilyPerson>;
  links: FamilyLink[];
  cites: Record<string, Cite>;
};
type View = { x: number; y: number; k: number };

const faNum = (n: number) => n.toLocaleString("fa-IR", { useGrouping: false });
const MIN_K = 0.12;
const MAX_K = 2.5;
const norm = (s: string) => s.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\u064b-\u0652\s]/g, "");

function Verse({ cite, label }: { cite: Cite; label?: string }) {
  return (
    <details className="group/v mt-1">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-full border border-gold/25 px-2 py-0.5 text-[0.7rem] text-gold/80 hover:border-gold/60 hover:text-gold [&::-webkit-details-marker]:hidden">
        بیت گواه
        <span aria-hidden className="transition-transform group-open/v:rotate-180">▾</span>
      </summary>
      <div className="mt-2 rounded-control border border-gold/15 bg-ink/60 p-2">
        {label && <p className="mb-1 text-caption text-gold/80">{label}</p>}
        <ul className="space-y-1 font-[family-name:var(--font-poem)] text-[0.95rem] leading-8 text-parchment">
          {cite.couplets.map((c) => (
            <li key={c.n} className="flex flex-wrap gap-x-5">
              {c.m.map((h, i) => <span key={i}>{h}</span>)}
            </li>
          ))}
        </ul>
        <Link href={cite.href} className="mt-1 inline-block text-caption text-stone hover:text-gold">
          {cite.where}، بیت {faNum(cite.couplets[0].n)} ←
        </Link>
      </div>
    </details>
  );
}

export function FamilyChart({ layout, people, links, cites }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 1 });
  const viewRef = useRef(view);
  useEffect(() => {
    viewRef.current = view;
  }, [view]);
  const [ready, setReady] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const anim = useRef(0);

  const byKey = useMemo(() => new Map(layout.boxes.map((b) => [b.key, b])), [layout]);
  // The box where each person is drawn in full (or their first pointer, if never).
  const homeOf = useMemo(() => {
    const m = new Map<string, LBox>();
    for (const b of layout.boxes) if (b.tier !== 2 && !m.has(b.id)) m.set(b.id, b);
    for (const b of layout.boxes) if (!m.has(b.id)) m.set(b.id, b);
    return m;
  }, [layout]);
  const selBox = sel ? byKey.get(sel) : undefined;
  const selId = selBox?.id;
  const kin = useMemo(() => {
    const s = new Set<string>();
    if (selId) for (const l of links) if (l.a === selId) s.add(l.b); else if (l.b === selId) s.add(l.a);
    return s;
  }, [selId, links]);

  const size = () => {
    const r = wrap.current!.getBoundingClientRect();
    return { w: r.width, h: r.height };
  };
  const goTo = useCallback((target: View) => {
    cancelAnimationFrame(anim.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = viewRef.current;
    if (reduce) return setView(target);
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 450);
      const e = 1 - Math.pow(1 - p, 3);
      setView({ x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, k: from.k + (target.k - from.k) * e });
      if (p < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  }, []);
  const centreOn = useCallback(
    (b: LBox, k = Math.max(viewRef.current.k, 0.9)) => {
      const { w, h } = size();
      // On wide screens the detail panel covers the right side; aim at the middle of what is left.
      const off = w > 720 ? -170 : 0;
      goTo({ x: w / 2 + off - (b.x + b.w / 2) * k, y: (w > 720 ? h / 2 : h * 0.3) - (b.y + b.h / 2) * k, k });
    },
    [goTo],
  );
  const fitAll = useCallback(() => {
    const { w, h } = size();
    const k = Math.min(w / (layout.width + 80), h / (layout.height + 80));
    goTo({ x: (w - layout.width * k) / 2, y: (h - layout.height * k) / 2, k });
  }, [goTo, layout]);
  const zoomBy = useCallback((f: number, cx?: number, cy?: number) => {
    const { w, h } = size();
    const v = viewRef.current;
    const k = Math.min(MAX_K, Math.max(MIN_K, v.k * f));
    const px = cx ?? w / 2;
    const py = cy ?? h / 2;
    setView({ k, x: px - ((px - v.x) / v.k) * k, y: py - ((py - v.y) / v.k) * k });
  }, []);

  const select = useCallback(
    (key: string, move = true) => {
      const b = byKey.get(key);
      if (!b) return;
      const target = b.tier === 2 && b.home ? byKey.get(b.home) ?? b : b;
      setSel(target.key);
      if (move) centreOn(target);
    },
    [byKey, centreOn],
  );

  // First view: the opening tree, readable size.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const first = layout.trees[0];
      const b = first && byKey.get(first.root);
      const { w } = size();
      const k = w < 640 ? 0.7 : 0.9;
      if (b) setView({ x: w / 2 - (b.x + b.w / 2) * k, y: 40 - b.y * k + 30, k });
      setReady(true);
    });
    return () => cancelAnimationFrame(id);
  }, [layout, byKey]);

  // Wheel zoom (needs a non-passive listener) and pointer pan/pinch.
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const moved = useRef(0);
  useEffect(() => {
    const el = wrap.current!;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomBy]);

  const onDown = (e: React.PointerEvent) => {
    if ((e.target as Element).closest("[data-ui]")) return;
    cancelAnimationFrame(anim.current);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) moved.current = 0;
  };
  const onMove = (e: React.PointerEvent) => {
    const ps = pointers.current;
    const prev = ps.get(e.pointerId);
    if (!prev) return;
    if (ps.size === 1) {
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      moved.current += Math.abs(dx) + Math.abs(dy);
      if (moved.current > 4) (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }));
    } else if (ps.size === 2) {
      const [a, b] = [...ps.values()];
      const other = a === prev ? b : a;
      const before = Math.hypot(prev.x - other.x, prev.y - other.y);
      const after = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      const r = wrap.current!.getBoundingClientRect();
      moved.current += 10;
      if (before > 0) zoomBy(after / before, (e.clientX + other.x) / 2 - r.left, (e.clientY + other.y) / 2 - r.top);
    }
    ps.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const onUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
  };
  const onBoxClick = (key: string) => {
    if (moved.current > 6) return;
    select(key, byKey.get(key)?.tier === 2);
  };

  const [full, setFull] = useState(false);
  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === wrap.current?.parentElement);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);
  const toggleFull = () => {
    const host = wrap.current?.parentElement;
    if (!host) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void host.requestFullscreen?.();
  };

  const matches = useMemo(() => {
    const q = norm(query);
    if (!q) return [];
    return [...homeOf.values()].filter((b) => norm(b.name).includes(q)).slice(0, 8);
  }, [query, homeOf]);

  const person = selId ? people[selId] : undefined;
  const rel = (pred: (l: FamilyLink) => boolean, other: (l: FamilyLink) => string) =>
    links.filter(pred).map((l) => ({ id: other(l), l }));
  const parents = selId ? rel((l) => l.type === "parent" && l.b === selId, (l) => l.a) : [];
  const spouses = selId ? rel((l) => l.type === "spouse" && (l.a === selId || l.b === selId), (l) => (l.a === selId ? l.b : l.a)) : [];
  const children = selId ? rel((l) => l.type === "parent" && l.a === selId, (l) => l.b) : [];

  const ctl = "grid size-10 place-items-center rounded-control border border-gold/30 bg-charcoal/90 text-parchment hover:border-gold hover:text-gold";

  return (
    <div className={`relative flex flex-col gap-3 ${full ? "bg-ink p-3" : ""}`}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-56 flex-1 sm:max-w-sm">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches[0]) {
                select(matches[0].key);
                setQuery("");
              }
            }}
            placeholder="جستجوی نام…"
            aria-label="جستجوی نام در تبارنامه"
            className="w-full rounded-control border border-gold/30 bg-charcoal/70 px-3 py-2 text-parchment placeholder:text-stone focus:border-gold focus:outline-none"
          />
          {matches.length > 0 && (
            <ul className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-control border border-gold/30 bg-charcoal shadow-xl">
              {matches.map((m) => (
                <li key={m.key}>
                  <button
                    type="button"
                    onClick={() => {
                      select(m.key);
                      setQuery("");
                    }}
                    className="block w-full px-3 py-2 text-start text-parchment hover:bg-gold/10 hover:text-gold"
                  >
                    {m.name}
                    {people[m.id]?.note && <span className="ms-2 text-caption text-stone">{people[m.id].note}</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="رفتن به خاندان" className="flex flex-wrap gap-1.5">
          {layout.trees.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                const b = byKey.get(t.root);
                if (b) centreOn(b, 0.8);
              }}
              className="rounded-full border border-gold/25 px-2.5 py-1 text-caption text-parchment hover:border-gold hover:text-gold"
            >
              {t.title}
            </button>
          ))}
        </nav>
      </div>

      <div
        ref={wrap}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={`relative touch-none select-none overflow-hidden rounded-control border border-gold/30 bg-[radial-gradient(ellipse_at_center,rgba(201,162,74,0.07),transparent_70%)] ${full ? "flex-1" : "h-[78vh] min-h-[28rem]"} cursor-grab active:cursor-grabbing`}
      >
        <svg className={`absolute inset-0 size-full transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`} role="group" aria-label="نمودار تبارنامه">
          <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
            {layout.trees.map((t) => (
              <text key={t.id} x={t.x + t.w} y={t.y + 22} textAnchor="end" direction="rtl" className="fill-gold/70 font-display" fontSize={26}>
                {t.title}
              </text>
            ))}
            <g className="stroke-gold/40" fill="none" strokeWidth={1.6}>
              {layout.lines.map((l, i) => (
                <polyline key={i} points={l.join(" ")} />
              ))}
            </g>
            {layout.rings.map((r, i) => (
              <g key={i} transform={`translate(${r.x} ${r.y})`}>
                <circle r={9} className="fill-ink stroke-gold/60" strokeWidth={1.2} />
                <text textAnchor="middle" dy="0.35em" fontSize={11} className="fill-gold">⚭</text>
              </g>
            ))}
            {layout.boxes.map((b) => {
              const on = sel === b.key;
              const near = !on && selId && (b.id === selId || kin.has(b.id));
              const dim = selId && !on && !near;
              const fs = [21, 16, 13.5][b.tier];
              return (
                <g
                  key={b.key}
                  role="button"
                  tabIndex={0}
                  aria-label={b.tier === 2 ? `${b.name}، رفتن به جای اصلی` : b.name}
                  onClick={() => onBoxClick(b.key)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      select(b.key, true);
                    }
                  }}
                  className={`cursor-pointer outline-none transition-opacity [&:focus-visible>rect]:stroke-gold-hi ${dim ? "opacity-45" : ""}`}
                >
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx={b.tier === 0 ? 12 : 9}
                    strokeWidth={on ? 2.4 : b.tier === 0 ? 1.6 : 1.1}
                    strokeDasharray={b.tier === 2 ? "5 4" : undefined}
                    className={
                      on
                        ? "fill-burgundy stroke-gold-hi"
                        : near
                          ? "fill-charcoal stroke-gold"
                          : b.tier === 2
                            ? "fill-ink/60 stroke-gold/45"
                            : b.tier === 0
                              ? "fill-charcoal stroke-gold/80"
                              : "fill-charcoal/90 stroke-gold/35"
                    }
                  />
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + b.h / 2}
                    dy="0.36em"
                    textAnchor="middle"
                    direction="rtl"
                    fontSize={fs}
                    fontStyle={b.unnamed ? "italic" : undefined}
                    className={`font-display ${b.tier === 2 ? "fill-stone" : b.tier === 0 ? "fill-parchment" : "fill-parchment/85"}`}
                  >
                    {b.name}
                  </text>
                  {b.sub && (
                    <text x={b.x + b.w / 2} y={b.y + b.h + 15} textAnchor="middle" direction="rtl" fontSize={11.5} className="fill-stone">
                      {b.sub}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>

        <div data-ui className="absolute bottom-3 end-3 flex flex-col gap-1.5">
          <button type="button" className={ctl} onClick={() => zoomBy(1.3)} aria-label="بزرگ‌نمایی">+</button>
          <button type="button" className={ctl} onClick={() => zoomBy(1 / 1.3)} aria-label="کوچک‌نمایی">−</button>
          <button type="button" className={ctl} onClick={fitAll} aria-label="نمایش کل تبارنامه" title="نمایش کل">
            <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M7 3h6v4H7zM2 13h6v4H2zM12 13h6v4h-6zM10 7v3M5 13v-3h10v3" /></svg>
          </button>
          <button type="button" className={ctl} onClick={toggleFull} aria-label={full ? "خروج از تمام‌صفحه" : "تمام‌صفحه"} title="تمام‌صفحه">
            <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6}>
              {full ? <path d="M7 3v4H3M13 3v4h4M17 13h-4v4M3 13h4v4" /> : <path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5" />}
            </svg>
          </button>
        </div>

        {person && selId && (
          <aside
            data-ui
            aria-label={`جزئیات ${person.name}`}
            className="absolute inset-x-2 bottom-2 max-h-[52%] overflow-y-auto rounded-control border border-gold/35 [color-scheme:dark] bg-charcoal/95 p-4 shadow-2xl backdrop-blur sm:inset-x-auto sm:bottom-auto sm:start-3 sm:top-3 sm:max-h-[calc(100%-1.5rem)] sm:w-80"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl text-gold">{person.name}</h3>
                {person.note && <p className="text-caption text-stone">{person.note}</p>}
                {person.unnamed && <p className="text-caption text-stone">شاهنامه نام او را نمی‌گوید.</p>}
              </div>
              <button type="button" onClick={() => setSel(null)} aria-label="بستن" className="rounded-control px-2 text-xl text-stone hover:text-gold">×</button>
            </div>
            {person.slug && (
              <Link href={`/characters/${person.slug}`} className="mt-2 inline-block text-caption text-gold underline underline-offset-4 hover:text-gold-hi">
                صفحه‌ی {person.name}، با بیت‌ها و لحظه‌های کلیدی ←
              </Link>
            )}
            {[
              { t: "پدر و مادر", list: parents },
              { t: "همسر", list: spouses },
              { t: "فرزندان", list: children },
            ].map(
              (g) =>
                g.list.length > 0 && (
                  <section key={g.t} className="mt-4">
                    <h4 className="mb-1 text-caption text-gold/80">{g.t}</h4>
                    <ul className="space-y-2">
                      {g.list.map(({ id, l }) => {
                        const h = homeOf.get(id);
                        return (
                          <li key={id + l.cite} className="border-b border-gold/10 pb-2 last:border-0">
                            {h ? (
                              <button type="button" onClick={() => select(h.key)} className="text-parchment underline decoration-gold/40 underline-offset-4 hover:text-gold">
                                {people[id].name}
                              </button>
                            ) : (
                              <span className="text-parchment">{people[id].name}</span>
                            )}
                            {people[id].note && <span className="ms-2 text-caption text-stone">{people[id].note}</span>}
                            <Verse cite={cites[l.cite]} label={l.label} />
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ),
            )}
          </aside>
        )}
      </div>
      <p className="text-caption text-stone">
        با کشیدن جابه‌جا کنید، با چرخ موس یا دو انگشت بزرگ و کوچک کنید و روی هر نام بزنید تا همسر، فرزندان و بیت گواه هر پیوند را ببینید. جعبه‌های خط‌چین یعنی آن شخص جای دیگری از تبارنامه کامل آمده است؛ با زدن رویشان به همان‌جا می‌روید.
      </p>
    </div>
  );
}
