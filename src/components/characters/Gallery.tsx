"use client";

import Link from "next/link";
import { useState } from "react";
import type { Character } from "@/lib/characters";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SigilPlay } from "./SigilPlay";
import { Portrait, hasPortrait } from "./Portrait";

const fa = new Intl.NumberFormat("fa-IR");
const FILTERS = [
  { id: "all", label: "همه" },
  { id: "myth", label: "دوران اسطوره‌ای" },
  { id: "heroic", label: "دوران پهلوانی" },
] as const;

/** Era filter + character cards. The name links to the page; the emblem plays the mood. */
export function Gallery({ list }: { list: Character[] }) {
  const [era, setEra] = useState<(typeof FILTERS)[number]["id"]>("all");
  const shown = era === "all" ? list : list.filter((c) => c.era === era);

  return (
    <div>
      <div role="group" aria-label="صافی دوران" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={era === f.id}
            onClick={() => setEra(f.id)}
            className={`min-h-11 px-5 ring-1 transition-colors duration-[var(--dur-quick)] ${
              era === f.id ? "bg-gold text-ink ring-gold" : "text-parchment/80 ring-gold/30 hover:ring-gold"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-caption text-stone" aria-live="polite">
        {fa.format(shown.length)} شخصیت
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c, i) => (
          <MangaPanel key={c.slug} as="li" tone={c.tone} seed={i + 21} cut={i % 5 === 0 ? "top-left" : "none"} className="flex flex-col">
            {hasPortrait(c.slug) && (
              <div className="-mx-2 -mt-2 mb-6 sm:-mx-4 sm:-mt-4">
                <Portrait slug={c.slug} name={c.name} />
              </div>
            )}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-[2rem] leading-tight text-parchment">
                  <Link href={`/characters/${c.slug}`} className="after:absolute after:inset-0 hover:text-gold focus-visible:text-gold">
                    {c.name}
                  </Link>
                </h2>
                <p className="mt-1 text-caption text-stone">
                  {c.era === "myth" ? "دوران اسطوره‌ای" : "دوران پهلوانی"}
                </p>
              </div>
              <SigilPlay slug={c.slug} name={c.name} accent={c.accent} effect={c.effect} mood={c.mood} />
            </div>
            <p className="mt-5 flex-1 leading-relaxed text-parchment/80">{c.role}</p>
            <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-gold/15 pt-4 text-center">
              {[
                ["گفتارها", c.sources.talks.count],
                ["کتاب محجوب", c.sources.book.count],
                ["شاهنامه", c.mentions],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-caption text-stone">{k}</dt>
                  <dd className="font-display text-xl text-parchment">{fa.format(v as number)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-caption text-gold">دیدن شخصیت ←</p>
          </MangaPanel>
        ))}
      </ul>
    </div>
  );
}
