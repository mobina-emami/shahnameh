"use client";

import { useEffect, useRef, useState } from "react";
import { LiveSubtitle, useLiveSubs } from "./LiveSubtitle";
import { ManuscriptFrame } from "@/components/ornament/ManuscriptFrame";
import { audioUrl, isStaticSite } from "@/lib/backend";

export type Talk = { id: string; cd: number; track: number; duration: string; summary: string };
const fa = new Intl.NumberFormat("fa-IR");
const nameOf = (t: Talk) => `لوح ${fa.format(t.cd)}، قطعهٔ ${fa.format(t.track)}`;

/** The player proper. Mounted with key={id}, so each talk starts clean. */
function Player({ talk, onState, onStep, hasPrev, hasNext }: { talk: Talk; onState: (playing: boolean) => void; onStep: (d: 1 | -1) => void; hasPrev: boolean; hasNext: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const { subs, now, playing, bind } = useLiveSubs(talk.id, audio);

  // The person has just pressed a play button, so starting here is expected.
  useEffect(() => {
    audio.current?.play().catch(() => {});
    // On phones the disc pressed can be far below; bring the player to the eye.
    box.current?.scrollIntoView({
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  const step = "min-h-11 px-4 text-parchment/85 ring-1 ring-gold/30 hover:ring-gold disabled:opacity-40 disabled:hover:ring-gold/30";
  return (
    <div ref={box} className="mb-8 scroll-mt-20 bg-ink/60 p-5 ring-1 ring-gold/40 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl text-parchment" aria-live="polite">{nameOf(talk)}</h3>
        <div className="flex gap-2">
          <button type="button" className={step} disabled={!hasPrev} onClick={() => onStep(-1)}>قبلی</button>
          <button type="button" className={step} disabled={!hasNext} onClick={() => onStep(1)}>بعدی</button>
        </div>
      </div>
      {talk.summary && (
        <p className="mt-3 leading-loose text-parchment/80">
          {talk.summary} <span className="text-caption text-stone">(چکیدهٔ ماشینی)</span>
        </p>
      )}
      <audio
        id="talk-audio"
        ref={audio}
        controls
        preload="metadata"
        src={audioUrl(talk.id)}
        className="mt-4 w-full"
        {...bind}
        onPlay={() => {
          setFailed(false);
          bind.onPlay();
          onState(true);
        }}
        onPause={() => {
          bind.onPause();
          onState(false);
        }}
        onEnded={() => {
          bind.onEnded();
          onState(false);
          if (hasNext) onStep(1);
        }}
        onError={() => {
          setFailed(true);
          onState(false);
        }}
      />
      {failed ? (
        <p role="alert" className="mt-4 bg-burgundy/40 px-4 py-3 leading-relaxed text-parchment">
          {isStaticSite
            ? "صدا در دسترس نیست. فایل‌های گفتار روی این سایت نیستند و فقط وقتی پخش می‌شوند که سرور جستجو روی رایانهٔ صاحب سایت روشن باشد."
            : "فایل صدا باز نشد. شاید پوشهٔ گفتارها جابه‌جا شده باشد."}
        </p>
      ) : (
        <LiveSubtitle subs={subs} now={now} playing={playing} />
      )}
    </div>
  );
}

/** The 16 discs, each with a play button per track, over one shared player. */
export function TalkShelf({ talks }: { talks: Talk[] }) {
  const [at, setAt] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const cds = [...new Set(talks.map((t) => t.cd))];

  const press = (i: number) => {
    if (i !== at) {
      setPlaying(false);
      setAt(i);
      return;
    }
    const a = document.getElementById("talk-audio") as HTMLAudioElement | null;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };

  return (
    <ManuscriptFrame>
      {at !== null && (
        <Player key={talks[at].id} talk={talks[at]} onState={setPlaying} onStep={(d) => setAt(at + d)} hasPrev={at > 0} hasNext={at < talks.length - 1} />
      )}
      <ol className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4">
        {cds.map((cd) => (
          <li key={cd}>
            <p className="font-bold text-parchment">لوح {fa.format(cd)}</p>
            <ul className="mt-2 space-y-2">
              {talks.map((t, i) => {
                if (t.cd !== cd) return null;
                const on = at === i;
                const live = on && playing;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => press(i)}
                      aria-label={`${live ? "ایست" : "پخش"} ${nameOf(t)}، ${t.duration}`}
                      className={`flex min-h-11 w-full items-center gap-2 px-2 ring-1 transition-colors duration-[var(--dur-quick)] ${
                        on ? "bg-gold text-ink ring-gold" : "text-parchment/85 ring-gold/30 hover:ring-gold"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor" aria-hidden="true">
                        {live ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5l11 7-11 7z" />}
                      </svg>
                      <span className="text-sm tabular-nums">{t.duration}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </ManuscriptFrame>
  );
}
