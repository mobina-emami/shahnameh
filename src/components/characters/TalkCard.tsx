"use client";

import { useMemo, useRef, useState } from "react";
import { clock, LiveSubtitle, useLiveSubs, wordsRx } from "@/components/audio/LiveSubtitle";
import { audioUrl } from "@/lib/backend";

const fa = new Intl.NumberFormat("fa-IR");

type Hit = { start: number; end: number; n: number; text: string };

/**
 * One of Dr. Mahjoub's talks: what it is about, every stretch where the
 * character is named (from–to), one player, and live subtitles under it.
 */
export function TalkCard({
  id,
  label,
  summary,
  name,
  variants,
  count,
  hits,
  highlight = false,
}: {
  id: string;
  label: string;
  summary: string;
  name: string;
  variants: string[];
  count: number;
  hits: Hit[];
  highlight?: boolean;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const { subs, now, setNow, playing, load, bind } = useLiveSubs(id, audio);
  const nameRx = useMemo(() => wordsRx(variants), [variants]);

  const play = (i: number) => {
    setActive(i);
    load();
    const a = audio.current;
    if (!a) return;
    const go = () => {
      a.currentTime = hits[i].start;
      setNow(hits[i].start);
      a.play().catch(() => {});
    };
    if (a.readyState >= 1) go();
    else {
      a.addEventListener("loadedmetadata", go, { once: true });
      a.load();
    }
  };

  const inHit = hits.findIndex((h) => now >= h.start && now < h.end);

  return (
    <article className={`relative p-6 ring-1 sm:p-8 ${highlight ? "bg-burgundy/30 ring-gold/50" : "bg-charcoal/40 ring-gold/25"}`}>
      <header className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl text-parchment">{label}</h3>
        <p className="text-caption text-gold">
          {fa.format(count)} بار در {fa.format(hits.length)} بازه
        </p>
      </header>

      {summary && (
        <p className="mt-4 leading-loose text-parchment/80">
          <span className="text-caption text-stone">دربارهٔ این گفتار: </span>
          {summary}
        </p>
      )}

      <audio ref={audio} controls preload="none" src={audioUrl(id)} className="mt-5 w-full" {...bind} />

      <LiveSubtitle
        subs={subs}
        now={now}
        playing={playing}
        bold={nameRx}
        idle="یکی از بازه‌های زیر را بزنید یا پخش کنید؛ زیرنویس همراه صدا همین‌جا می‌آید."
      />

      <p className="mt-5 text-caption text-stone">بازه‌هایی که نام {name} در آن‌ها آمده؛ بزنید تا از همان‌جا پخش شود:</p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label={`بازه‌های یادکرد ${name}`}>
        {hits.map((h, i) => {
          const on = inHit === i || (inHit < 0 && active === i);
          return (
            <li key={h.start}>
              <button
                type="button"
                onClick={() => play(i)}
                aria-pressed={on}
                title={h.text}
                className={`min-h-9 px-3 text-sm tabular-nums ring-1 transition-colors duration-[var(--dur-quick)] ${
                  on ? "bg-gold text-ink ring-gold" : "text-parchment/85 ring-gold/30 hover:ring-gold"
                }`}
              >
                <bdi>
                  {clock(h.start)} تا {clock(h.end)}
                </bdi>
                {h.n > 1 && <span className="mr-1.5 opacity-70">({fa.format(h.n)} بار)</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
