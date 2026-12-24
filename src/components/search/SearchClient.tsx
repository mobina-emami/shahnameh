"use client";

import { useEffect, useRef, useState } from "react";
import type { AutoEvent, Source, StreamEvent, Summary } from "@/lib/rag";
import { SourceCard } from "@/components/search/SourceCard";
import { DEFAULT_OPTIONS, labelOf, SearchOptions, type Options } from "@/components/search/SearchOptions";
import { ManuscriptFrame } from "@/components/ornament/ManuscriptFrame";
import { Button } from "@/components/ui/Button";
import { isStaticSite, ragUrl } from "@/lib/backend";

const EXAMPLES = ["سیمرغ زال را کجا پرورد؟", "چرا سیاوش از آتش گذشت؟", "رستم و سهراب چرا یکدیگر را نشناختند؟"];

const fa = new Intl.NumberFormat("fa-IR");

type State = {
  busy: boolean;
  stages: string[];
  sources: Source[];
  summary: Summary | null;
  answer: string;
  error: string | null;
  auto: AutoEvent | null;
};

const EMPTY: State = { busy: false, stages: [], sources: [], summary: null, answer: "", error: null, auto: null };

/** Question box, live search stages, the answer, and ranked sources. */
export function SearchClient() {
  const [q, setQ] = useState("");
  const [st, setSt] = useState<State>(EMPTY);
  const [opt, setOpt] = useState<Options>(DEFAULT_OPTIONS);
  const [asked, setAsked] = useState("");
  const abort = useRef<AbortController | null>(null);

  // /search?q=… (from a character or story page) fills the box and asks once.
  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get("q")?.trim();
    if (!preset) return;
    const t = setTimeout(() => {
      setQ(preset);
      ask(preset);
    }, 0);
    return () => clearTimeout(t);
    // Runs once on arrival; later option changes must not re-ask.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function ask(question: string, o: Options = opt) {
    if (!question.trim()) return;
    abort.current?.abort();
    const ctl = new AbortController();
    abort.current = ctl;
    setSt({ ...EMPTY, busy: true });
    setAsked(question);
    try {
      const res = await fetch(ragUrl("ask_stream"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          mode: o.mode,
          expand: o.expand,
          clean: o.clean,
          k: o.k,
          entity: o.entity || null,
          auto: o.auto ? null : false,
          sources: o.off.length ? await activeSources(o.off) : null,
        }),
        signal: ctl.signal,
      });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += value;
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const ev = JSON.parse(line) as StreamEvent;
          setSt((s) => {
            switch (ev.type) {
              case "stage": return { ...s, stages: [...s.stages, ev.text] };
              case "sources": return { ...s, sources: ev.sources, summary: ev.summary ?? null };
              case "token": return { ...s, answer: s.answer + ev.text };
              case "replace": return { ...s, answer: ev.text };
              case "clean":
                return { ...s, sources: s.sources.map((x) => (ev.items[x.rank] ? { ...x, snippet: ev.items[x.rank] } : x)) };
              case "auto": return { ...s, auto: ev };
              case "error": return { ...s, error: ev.text };
              default: return s;
            }
          });
        }
      }
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setSt((s) => ({
        ...s,
        error: isStaticSite
          ? "سرور جستجو در دسترس نیست. جستجو فقط وقتی کار می‌کند که برنامهٔ semantic_media_rag (پورت 8000) و Ollama روی همین رایانه روشن باشند."
          : "سرور جستجو پاسخ نداد. باید برنامهٔ semantic_media_rag (پورت 8000) و Ollama روشن باشند.",
      }));
    } finally {
      setSt((s) => ({ ...s, busy: false }));
    }
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
        className="flex flex-col gap-3 sm:flex-row"
        role="search"
      >
        <label htmlFor="q" className="sr-only">پرسش</label>
        <input
          id="q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="پرسش خود را دربارهٔ شاهنامه بنویسید…"
          className="min-h-14 flex-1 border-b-2 border-gold/50 bg-transparent px-2 text-lead text-parchment placeholder:text-stone focus:border-gold focus:outline-none"
          autoComplete="off"
        />
        <Button type="submit" disabled={st.busy || !q.trim()} className="min-h-14 px-8">
          {st.busy ? "در حال جستجو…" : "بپرس"}
        </Button>
      </form>

      <SearchOptions value={opt} onChange={setOpt} />

      <div className="mt-4 flex flex-wrap gap-2 text-caption">
        <span className="text-stone">نمونه:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            className="rounded-pill px-3 py-1 text-parchment/75 ring-1 ring-gold/30 hover:text-gold hover:ring-gold"
            onClick={() => {
              setQ(ex);
              ask(ex);
            }}
          >
            {ex}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-12 space-y-10">
        {st.stages.length > 0 && (
          <ol className="space-y-1 text-caption text-stone">
            {st.stages.map((s, i) => (
              <li key={i} className={i === st.stages.length - 1 && st.busy ? "text-gold" : ""}>• {s}</li>
            ))}
          </ol>
        )}

        {st.error && <p className="border-s-2 border-burgundy-hi ps-4 text-parchment">{st.error}</p>}

        {st.auto && (
          <AutoFilter
            key={asked}
            ev={st.auto}
            busy={st.busy}
            onRemove={(rest) => {
              // The names left stay as an ordinary name filter (shown in the options); the automatic filter is off for this one search only.
              const o = { ...opt, entity: rest.join("،") };
              setOpt(o);
              ask(asked, { ...o, auto: false });
            }}
            onOnly={async (keep) => {
              const lib = await librarySources();
              const k = new Set(keep);
              const o = { ...opt, off: lib.filter((s) => !k.has(s)) };
              setOpt(o);
              ask(asked, o);
            }}
          />
        )}

        {st.answer && (
          <ManuscriptFrame illuminated className="bg-charcoal/50">
            <h2 className="text-caption text-gold">پاسخ</h2>
            <p className="mt-3 whitespace-pre-wrap text-lead leading-9 text-parchment">{st.answer}</p>
          </ManuscriptFrame>
        )}

        {st.sources.length > 0 && (
          <section aria-labelledby="src-title">
            <h2 id="src-title" className="font-display text-h3 text-parchment">منابع، به ترتیب ارتباط</h2>
            {st.summary?.found ? (
              <p className="mt-2 text-caption text-stone">
                {fa.format(st.summary.found)} نامزد پیدا شد
                {st.summary.reranked ? `؛ ${fa.format(st.summary.reranked)} تای اول با Reranker امتیاز دقیق گرفتند` : ""}
                {st.summary.auto === false ? ` · ${fa.format(st.sources.length)} مورد به انتخاب شما` : " · تعداد نتایج خودکار از روی افت امتیاز"}
                {opt.entity && ` · فقط بخش‌هایی که «${opt.entity}» را دارند`}
              </p>
            ) : null}
            <ol className="mt-6 space-y-4">
              {st.sources.map((s) => (
                <SourceCard
                  key={`${asked}#${s.rank}`}
                  s={s}
                  question={asked}
                  terms={st.summary?.terms ?? []}
                  ready={!st.busy}
                  auto={s.rank <= 3}
                  onEntity={(n) => {
                    const o = { ...opt, entity: n };
                    setOpt(o);
                    ask(q, o);
                  }}
                />
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}

/** Turn the switched-off list into the list of sources to search (the API takes the ones to keep). */
let libCache: string[] | null = null;
async function librarySources(): Promise<string[]> {
  if (!libCache) {
    const d = (await (await fetch(ragUrl("library"))).json()) as { source: string }[];
    libCache = d.map((x) => x.source);
  }
  return libCache;
}
async function activeSources(off: string[]): Promise<string[]> {
  const o = new Set(off);
  return (await librarySources()).filter((s) => !o.has(s));
}

/** «لوح ۳، قطعهٔ ۱ · title» for a talk, the book's name, or the Shahnameh story title. */
function sourceLabel(s: { source: string; title: string }): string {
  const l = labelOf({ source: s.source, title: s.title });
  return l !== s.title && /CD \d+ - Track \d+/i.test(s.source) ? `${l} · ${s.title}` : l;
}

/** The automatic name filter: a removable chip per name, why the question was (not) expanded, and the ticked sources. */
function AutoFilter({ ev, busy, onRemove, onOnly }: {
  ev: AutoEvent;
  busy: boolean;
  onRemove: (rest: string[]) => void;
  onOnly: (keep: string[]) => void;
}) {
  const [off, setOff] = useState<Set<string>>(new Set());
  const used = (ev.entities ?? []).filter((e) => e.used !== false);
  const groups: Record<string, NonNullable<AutoEvent["sources"]>> = {};
  (ev.sources ?? []).forEach((s) => (groups[s.type] ??= []).push(s));
  if (!ev.applied && !ev.note && !ev.expand_reason) return null;
  return (
    <div className="border border-gold/25 bg-ink/60 px-5 py-4 text-caption">
      <div className="flex flex-wrap items-center gap-2">
        {ev.applied &&
          used.map((e) => (
            <span key={e.name} className="inline-flex items-center gap-1 rounded-pill py-1 ps-3 pe-1 text-gold ring-1 ring-gold/60">
              فیلتر خودکار: {e.name}
              <button
                type="button"
                disabled={busy}
                aria-label={`برداشتن فیلتر ${e.name}`}
                title="برداشتن این فیلتر و جستجوی دوباره"
                onClick={() => onRemove(used.filter((u) => u !== e).map((u) => u.name))}
                className="px-2 text-base leading-none hover:text-parchment disabled:opacity-40"
              >
                ×
              </button>
            </span>
          ))}
        {ev.note && (
          <span className="text-stone">
            {ev.applied ? "" : "🏷 "}
            {ev.note}
            {ev.applied && ev.count ? ` — ${fa.format(ev.count)} بخش` : ""}
          </span>
        )}
      </div>
      {ev.expand_reason && <p className="mt-2 text-stone">🧭 {ev.expand_reason}</p>}
      {ev.applied && (ev.sources?.length ?? 0) > 0 && (
        <details className="mt-3">
          <summary className="cursor-pointer text-parchment/85 hover:text-gold">
            منابعی که این نام را دارند ({fa.format(ev.sources!.length)}) — تیک‌خورده‌ها جستجو شدند
          </summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {Object.entries(groups).map(([t, list]) => (
              <fieldset key={t}>
                <legend className="text-gold">{t}</legend>
                {list.map((s) => (
                  <label key={s.source} className="mt-1 flex cursor-pointer items-center gap-2 text-parchment/85">
                    <input
                      type="checkbox"
                      checked={!off.has(s.source)}
                      onChange={(e) => {
                        const n = new Set(off);
                        if (e.target.checked) n.delete(s.source);
                        else n.add(s.source);
                        setOff(n);
                      }}
                      className="accent-[var(--color-gold)]"
                    />
                    {sourceLabel(s)} ({fa.format(s.count)})
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
          <button
            type="button"
            disabled={busy || off.size === ev.sources!.length}
            onClick={() => onOnly(ev.sources!.filter((s) => !off.has(s.source)).map((s) => s.source))}
            className="mt-4 rounded-pill px-4 py-1 text-parchment/85 ring-1 ring-gold/40 hover:text-gold hover:ring-gold disabled:opacity-40"
          >
            جستجوی دوباره فقط در منابع تیک‌خورده
          </button>
        </details>
      )}
    </div>
  );
}
