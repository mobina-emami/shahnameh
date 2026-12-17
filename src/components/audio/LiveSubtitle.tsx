"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { subsUrl } from "@/lib/backend";

const fa = new Intl.NumberFormat("fa-IR");
export const clock = (s: number) => {
  const t = Math.floor(s);
  return `${fa.format(Math.floor(t / 60))}:${fa.format(t % 60).padStart(2, "۰")}`;
};

/** A transcript segment: start, end, text, and (if built) each word's start offset. */
export type Seg = { s: number; e: number; t: string; w?: number[] };

const LETTER = "؀-ۿ";
/** Regex that matches any of the given words as whole Persian words. */
export function wordsRx(words: string[]): RegExp | null {
  const parts = words.filter((w) => w.trim().length > 1).map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return parts.length ? new RegExp(`(?<![${LETTER}])(?:${parts.join("|")})(?![${LETTER}])`) : null;
}

/** Loads /subs/<id>.json on demand and follows the audio clock while it plays. */
export function useLiveSubs(id: string, audio: RefObject<HTMLAudioElement | null>) {
  const [subs, setSubs] = useState<Seg[] | null>(null);
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(false);
  const asked = useRef(false);

  const load = useCallback(() => {
    if (asked.current) return;
    asked.current = true;
    fetch(subsUrl(id))
      .then((r) => r.json())
      .then((d: Seg[]) => setSubs(d))
      .catch(() => {});
  }, [id]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      if (audio.current) setNow(audio.current.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, audio]);

  /** Spread these on the <audio> element. */
  const bind = {
    onPlay: () => {
      setPlaying(true);
      load();
    },
    onPause: () => setPlaying(false),
    onEnded: () => setPlaying(false),
    onSeeked: (e: React.SyntheticEvent<HTMLAudioElement>) => setNow(e.currentTarget.currentTime),
  };
  return { subs, now, setNow, playing, load, bind };
}

/** Index of the segment under the playhead. Segments never overlap, so the first match is the only one. */
function segAt(subs: Seg[], now: number): number {
  let lo = 0;
  let hi = subs.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (now < subs[mid].s) hi = mid - 1;
    else if (now >= subs[mid].e) lo = mid + 1;
    else return mid;
  }
  // In a pause between two segments keep showing the one just finished.
  return hi >= 0 && now - subs[hi].e < 1.5 ? hi : -1;
}

/** Word being spoken: from the audio-based word times when present, else by word length. */
function wordAt(seg: Seg, words: string[], now: number): number {
  const t = now - seg.s;
  if (seg.w && seg.w.length === words.length) {
    let k = -1;
    for (let i = 0; i < seg.w.length && seg.w[i] <= t; i++) k = i;
    return k;
  }
  const weights = words.map((w) => w.length + 1.5);
  const total = weights.reduce((a, b) => a + b, 0);
  const p = Math.min(1, Math.max(0, t / Math.max(0.1, seg.e - seg.s))) * total;
  for (let k = 0, acc = 0; k < weights.length; k++) {
    acc += weights[k];
    if (acc >= p) return k;
  }
  return words.length - 1;
}

/**
 * The live caption box: the sentence being said, words already said brighter,
 * the current word marked, and `bold` words (a name, the key part) in gold.
 */
export function LiveSubtitle({
  subs,
  now,
  playing,
  bold,
  idle = "پخش را بزنید؛ زیرنویس همراه صدا همین‌جا می‌آید.",
}: {
  subs: Seg[] | null;
  now: number;
  playing: boolean;
  bold?: RegExp | null;
  idle?: string;
}) {
  const i = subs ? segAt(subs, now) : -1;
  const seg = i >= 0 && subs ? subs[i] : null;
  const words = seg ? seg.t.split(/\s+/) : [];
  const k = seg ? wordAt(seg, words, now) : -1;

  return (
    <div className="mt-4 min-h-[6.5rem] bg-ink/70 px-5 py-4 ring-1 ring-gold/20" aria-live="off">
      {seg ? (
        <>
          <p className="text-caption text-stone">
            {clock(seg.s)} تا {clock(seg.e)}
          </p>
          <p className="mt-2 text-lead leading-loose">
            {words.map((w, j) => {
              const strong = bold?.test(w);
              const cls = strong ? "font-black text-gold-hi" : j <= k ? "text-parchment" : "text-parchment/50";
              return (
                <span key={j}>
                  <span className={`rounded-sm px-0.5 ${cls} ${j === k ? "bg-gold/25 text-parchment" : ""}`}>{w}</span>{" "}
                </span>
              );
            })}
          </p>
        </>
      ) : (
        <p className="text-caption leading-relaxed text-stone">{playing && !subs ? "در حال بارگذاری زیرنویس…" : idle}</p>
      )}
    </div>
  );
}
