"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { audioRef, internalVerseLink, TIER, type Source } from "@/lib/rag";
import { clock, LiveSubtitle, useLiveSubs, wordsRx, type Seg } from "@/components/audio/LiveSubtitle";
import { audioUrl, bookPageUrl, digestUrl } from "@/lib/backend";

const fa = new Intl.NumberFormat("fa-IR");
const faDigits = (s: string) => s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

type Digest = { summary: string; key: string };

/* One request to the local model at a time: they share Ollama with the answer. */
let queue: Promise<unknown> = Promise.resolve();
function digestOf(question: string, text: string, signal: AbortSignal): Promise<Digest> {
  const run = () =>
    fetch(digestUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, text }),
      signal,
    }).then((r) => (r.ok ? (r.json() as Promise<Digest>) : Promise.reject(new Error(String(r.status)))));
  const p = queue.then(run, run);
  queue = p.catch(() => {});
  return p;
}

/** Fallback when the model is unavailable: the ~30-word window with the most query words. */
function keyByOverlap(text: string, terms: string[]): string {
  const words = text.split(" ");
  if (words.length <= 35) return "";
  const rx = wordsRx(terms);
  if (!rx) return "";
  const hit = words.map((w) => (rx.test(w) ? 1 : 0));
  let best = 0;
  let at = 0;
  for (let i = 0; i + 30 <= words.length; i += 5) {
    const n = hit.slice(i, i + 30).reduce((a: number, b: number) => a + b, 0);
    if (n > best) {
      best = n;
      at = i;
    }
  }
  return best ? words.slice(at, at + 30).join(" ") : "";
}

/** Text with one passage in bold gold. */
function WithKey({ text, keyPart }: { text: string; keyPart: string }) {
  const i = keyPart ? text.indexOf(keyPart) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <strong className="font-bold text-gold-hi">{keyPart}</strong>
      {text.slice(i + keyPart.length)}
    </>
  );
}

/**
 * One search result: where it is from, a short summary of its most relevant
 * part (written by the local model) with that part quoted in bold, the full
 * original text on demand, and for a talk, a player whose subtitles follow the
 * voice and light up the passage being spoken.
 */
export function SourceCard({
  s,
  question,
  terms,
  ready,
  auto,
  onEntity,
}: {
  s: Source;
  question: string;
  terms: string[];
  /** The answer has finished, so the model is free. */
  ready: boolean;
  /** Summarise without waiting for a click (top results). */
  auto: boolean;
  onEntity: (name: string) => void;
}) {
  const audio = audioRef(s);
  const textLink = internalVerseLink(s.link) ?? internalVerseLink(s.url);
  const isPdf = /\.pdf$/i.test(s.url);
  const label = audio
    ? `گفتار محجوب · لوح ${fa.format(audio.cd)}، قطعهٔ ${fa.format(audio.track)} · دقیقهٔ ${clock(audio.start)}`
    : textLink
      ? `متن شاهنامه${s.place ? ` · ${s.place}` : ""}`
      : isPdf
        ? `کتاب (PDF)${s.place ? ` · ${s.place}` : ""}`
        : (s.place ?? "");

  const bookPage = isPdf ? Number(s.link.match(/#page=(\d+)/)?.[1] ?? 0) || null : null;
  const full = useMemo(() => (s.full || s.snippet).replace(/\s+/g, " ").trim(), [s.full, s.snippet]);
  const fallbackKey = useMemo(() => keyByOverlap(full, terms), [full, terms]);

  const [dg, setDg] = useState<Digest | "loading" | "error" | null>(null);
  const [want, setWant] = useState(false);
  const [open, setOpen] = useState(false);

  // Fetch the digest once the answer is done (top results) or when asked.
  useEffect(() => {
    if (!ready || !(auto || want) || dg) return;
    const ctl = new AbortController();
    const t = setTimeout(() => {
      setDg("loading");
      digestOf(question, full, ctl.signal)
        .then((d) => setDg(d))
        .catch((e: Error) => {
          if (e.name !== "AbortError") setDg("error");
        });
    }, 0);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, auto, want]);

  const digest = typeof dg === "object" && dg ? dg : null;
  const keyPart = digest?.key || fallbackKey;
  const termRx = useMemo(() => wordsRx(terms), [terms]);

  return (
    <li className="border border-gold/20 bg-ink p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption">
        <span className="font-display text-xl text-gold">{fa.format(s.rank)}</span>
        {s.tier && <span className="text-parchment/80">{TIER[s.tier] ?? s.tier}</span>}
        <span className="text-stone" title="امتیاز ارتباط">
          امتیاز {fa.format(Math.round(s.score * 100))}٪
        </span>
        <span className="text-stone">{faDigits(label)}</span>
      </div>
      <span className="mt-2 block h-0.5 bg-gold/15">
        <span className="block h-full bg-gold" style={{ width: `${Math.max(4, s.score * 100)}%` }} />
      </span>

      {/* Summary of the part that matters */}
      <div className="mt-4 border-s-2 border-gold/60 ps-4">
        {digest?.summary ? (
          <>
            <p className="text-caption text-gold">خلاصهٔ بخش مهم این منبع</p>
            <p className="mt-1 leading-8 text-parchment">{digest.summary}</p>
          </>
        ) : dg === "loading" ? (
          <p className="text-caption text-stone">در حال خلاصه‌کردن بخش مهم با هوش مصنوعی محلی…</p>
        ) : !ready && auto ? (
          <p className="text-caption text-stone">خلاصه پس از نوشته‌شدن پاسخ می‌آید.</p>
        ) : dg === "error" ? (
          <p className="text-caption text-stone">خلاصه ساخته نشد (Ollama در دسترس نبود). بخش پررنگ از روی واژه‌های پرسش انتخاب شده است.</p>
        ) : (
          <button type="button" onClick={() => setWant(true)} className="text-caption text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
            خلاصه و بخش مهم را نشان بده
          </button>
        )}
        {keyPart && (
          <p className="mt-3 leading-8 text-parchment/90">
            <span className="text-caption text-stone">{digest?.key ? "بخش مهم، عین متن: " : "بخش نزدیک به پرسش: "}</span>
            <strong className="font-bold text-gold-hi">«…{keyPart}…»</strong>
          </p>
        )}
      </div>

      {isPdf && bookPage && <BookPage page={bookPage} />}

      {audio ? (
        <TalkPlayer id={audio.id} start={audio.start} cd={audio.cd} track={audio.track} full={full} open={open} bold={termRx} />
      ) : (
        open && (
          <p className="mt-4 leading-8 text-parchment/80">
            <WithKey text={full} keyPart={keyPart} />
          </p>
        )
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-3 text-caption text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
      >
        {open ? "بستن متن کامل" : "متن کامل این بخش"}
      </button>

      {textLink && (
        <Link href={textLink} className="ms-6 mt-4 inline-block text-caption text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
          خواندن در متن شاهنامه
        </Link>
      )}

      {s.entities && s.entities.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5 text-caption">
          {s.entities.map((g) => (
            <span key={g.name} className="contents">
              <span className="text-stone">{g.name}:</span>
              {g.names.slice(0, 10).map((n) => (
                <button
                  key={n}
                  type="button"
                  title={`فقط بخش‌هایی که «${n}» را دارند`}
                  onClick={() => onEntity(n)}
                  className="px-2 py-0.5 text-parchment/80 ring-1 ring-gold/25 hover:text-gold hover:ring-gold"
                >
                  {n}
                </button>
              ))}
            </span>
          ))}
        </div>
      )}

      {s.verses && s.verses.length > 0 && (
        <div className="mt-5 border-t border-gold/15 pt-4">
          <p className="text-caption text-stone">بیت‌هایی که در این بخش از گفتار خوانده شده:</p>
          <ul className="mt-2 space-y-2">
            {s.verses.slice(0, 3).map((v, i) => {
              const href = internalVerseLink(v.link);
              const body = (
                <>
                  <span className="font-[family-name:var(--font-poem)] leading-[2.4]">{v.text}</span>
                  {v.story && (
                    <span className="ms-3 text-caption text-stone">
                      {v.story}، بیت {fa.format(v.n)}
                    </span>
                  )}
                </>
              );
              return (
                <li key={i}>
                  {href ? (
                    <Link href={href} className="text-parchment/90 hover:text-gold">
                      {body}
                    </Link>
                  ) : (
                    body
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
}

/**
 * Player for a talk result. Its subtitles follow the voice; with the full text
 * open, the line being spoken is bold and the word being spoken is marked, and
 * any line can be clicked to play from there.
 */
function TalkPlayer({
  id,
  start,
  cd,
  track,
  full,
  open,
  bold,
}: {
  id: string;
  start: number;
  cd: number;
  track: number;
  full: string;
  open: boolean;
  bold: RegExp | null;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const { subs, now, setNow, playing, load, bind } = useLiveSubs(id, audio);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  // The transcript lines that make up this result: from its start, about as many words as the result has.
  const lines = useMemo(() => {
    if (!subs) return null;
    const want = full.split(" ").length;
    const out: Seg[] = [];
    let n = 0;
    for (const seg of subs) {
      if (seg.e <= start) continue;
      out.push(seg);
      n += seg.t.split(/\s+/).length;
      if (n >= want) break;
    }
    return out;
  }, [subs, start, full]);

  const seek = (t: number) => {
    const a = audio.current;
    if (!a) return;
    const go = () => {
      a.currentTime = t;
      setNow(t);
      a.play().catch(() => {});
    };
    if (a.readyState >= 1) go();
    else {
      a.addEventListener("loadedmetadata", go, { once: true });
      a.load();
    }
  };

  return (
    <>
      <audio
        ref={audio}
        controls
        preload="none"
        src={`${audioUrl(id)}#t=${start}`}
        className="mt-4 w-full"
        aria-label={`پخش لوح ${cd} قطعهٔ ${track} از دقیقهٔ ${clock(start)}`}
        {...bind}
      />
      {(playing || now > 0) && <LiveSubtitle subs={subs} now={now} playing={playing} bold={bold} />}

      {open && (
        <div className="mt-4 leading-9 text-parchment/75">
          {!lines && <p className="text-caption text-stone">در حال بارگذاری متن…</p>}
          {lines?.map((seg) => {
            const on = now >= seg.s && now < seg.e;
            const words = seg.t.split(/\s+/);
            let k = -1;
            if (on && seg.w && seg.w.length === words.length) for (let i = 0; i < seg.w.length && seg.w[i] <= now - seg.s; i++) k = i;
            return (
              <span
                key={seg.s}
                role="button"
                tabIndex={0}
                title={`پخش از ${clock(seg.s)}`}
                onClick={() => seek(seg.s)}
                onKeyDown={(e) => e.key === "Enter" && seek(seg.s)}
                className={`cursor-pointer rounded-sm transition-colors ${on ? "bg-gold/10 font-bold text-parchment" : "hover:text-parchment"}`}
              >
                {words.map((w, j) => (
                  <span key={j}>
                    <span className={j === k ? "bg-gold/30 text-parchment" : ""}>{w}</span>{" "}
                  </span>
                ))}
              </span>
            );
          })}
        </div>
      )}
    </>
  );
}

/** The printed page of the book this result comes from, enlargeable. */
function BookPage({ page }: { page: number }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const src = bookPageUrl(page);
  const alt = `صفحهٔ ${fa.format(page)} کتاب «آفرین فردوسی»`;
  return (
    <figure className="mt-5">
      <button
        type="button"
        onClick={() => dlg.current?.showModal()}
        className="group/page block w-full max-w-sm bg-parchment p-1.5 ring-1 ring-gold/40 transition hover:ring-gold"
        aria-label={`${alt}؛ بزرگ‌تر ببینید`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={900} height={1482} loading="lazy" className="block h-auto w-full" />
      </button>
      <figcaption className="mt-2 text-caption text-stone">
        {alt} · <span className="text-gold">برای بزرگ‌تر دیدن بزنید</span>
      </figcaption>
      <dialog
        ref={dlg}
        onClick={(e) => e.target === e.currentTarget && dlg.current?.close()}
        className="m-auto max-h-[95vh] max-w-[min(95vw,56rem)] overflow-auto bg-parchment p-2 backdrop:bg-ink/85"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={900} height={1482} className="block h-auto w-full" />
        <form method="dialog" className="sticky bottom-2 mt-2 text-center">
          <button className="bg-ink px-5 py-2 text-parchment ring-1 ring-gold">بستن</button>
        </form>
      </dialog>
    </figure>
  );
}