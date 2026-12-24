"use client";

import { useEffect, useMemo, useState } from "react";
import { ragUrl } from "@/lib/backend";

const fa = new Intl.NumberFormat("fa-IR");

export type Options = {
  mode: "hybrid" | "hybrid_rerank" | "dense" | "bm25";
  /** true / false / "auto" (the RAG decides: short question without a name => expand; a named question => not). */
  expand: boolean | "auto";
  /** Automatic name filter from the question (GLiNER2). */
  auto: boolean;
  clean: boolean;
  k: number | null;
  entity: string;
  /** Sources switched off; empty = search everything. */
  off: string[];
};

export const DEFAULT_OPTIONS: Options = { mode: "hybrid", expand: "auto", auto: true, clean: true, k: null, entity: "", off: [] };

const EXPANDS: { v: Options["expand"]; label: string }[] = [
  { v: "auto", label: "خودکار" },
  { v: true, label: "همیشه" },
  { v: false, label: "هرگز" },
];

const MODES: { v: Options["mode"]; label: string; hint: string }[] = [
  { v: "hybrid", label: "ترکیبی BM25 + برداری", hint: "پیشنهادی؛ هم واژه‌های پرسش و هم معنا" },
  { v: "hybrid_rerank", label: "ترکیبی + رتبه‌بندی دقیق", hint: "Reranker نامزدهای اول را دوباره امتیاز می‌دهد؛ کندتر" },
  { v: "dense", label: "فقط برداری", hint: "فقط شباهت معنایی" },
  { v: "bm25", label: "فقط BM25", hint: "فقط هم‌خوانی واژه‌ها" },
];

type Item = { source: string; orig_name?: string; title?: string };
type Ent = { name: string; label_name: string; count: number };
type Group = "talk" | "book" | "poem" | "other";

function groupOf(it: Item): Group {
  const s = it.source;
  if (/CD \d+ - Track \d+\.mp3$/i.test(s)) return "talk";
  if (/\.pdf$/i.test(s)) return "book";
  if (/ganjoor\.net\/ferdousi\/shahname/.test(s)) return "poem";
  return "other";
}

export function labelOf(it: Item): string {
  const m = it.source.match(/CD (\d+) - Track (\d+)/i);
  if (m) return `لوح ${fa.format(Number(m[1]))}، قطعهٔ ${fa.format(Number(m[2]))}`;
  if (/\.pdf$/i.test(it.source)) return "کتاب «آفرین فردوسی»";
  return it.title || it.orig_name || it.source;
}

const GROUPS: { g: Group; label: string }[] = [
  { g: "talk", label: "گفتارهای دکتر محجوب" },
  { g: "book", label: "کتاب" },
  { g: "poem", label: "متن شاهنامه" },
  { g: "other", label: "دیگر" },
];

/** Advanced search settings: method, query expansion, result count, which sources, and a GLiNER2 name filter. */
export function SearchOptions({ value, onChange }: { value: Options; onChange: (o: Options) => void }) {
  const [items, setItems] = useState<Item[] | null>(null);
  const [ents, setEnts] = useState<Ent[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(ragUrl("library"))
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Item[]) => setItems(d))
      .catch(() => setFailed(true));
    fetch(ragUrl("entities"))
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { items: Ent[] }) => setEnts(d.items ?? []))
      .catch(() => {});
  }, []);

  const grouped = useMemo(() => {
    const g: Record<Group, Item[]> = { talk: [], book: [], poem: [], other: [] };
    items?.forEach((it) => g[groupOf(it)].push(it));
    return g;
  }, [items]);

  const entGroups = useMemo(() => {
    const g: Record<string, Ent[]> = {};
    ents.forEach((e) => (g[e.label_name] ??= []).push(e));
    return g;
  }, [ents]);

  const off = new Set(value.off);
  const set = (p: Partial<Options>) => onChange({ ...value, ...p });
  const setOff = (s: Set<string>) => set({ off: [...s] });
  const only = (gs: Group[]) => setOff(new Set((items ?? []).filter((it) => !gs.includes(groupOf(it))).map((it) => it.source)));
  const toggleGroup = (g: Group, on: boolean) => {
    const s = new Set(off);
    grouped[g].forEach((it) => (on ? s.delete(it.source) : s.add(it.source)));
    setOff(s);
  };
  const total = items?.length ?? 0;
  const active = total - (items ?? []).filter((it) => off.has(it.source)).length;

  return (
    <details className="group/opt mt-6 border border-gold/20 bg-ink/60">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-parchment/85 hover:text-gold">
        <span>تنظیمات جستجو</span>
        <span className="text-caption text-stone">
          {MODES.find((m) => m.v === value.mode)?.label}
          {value.expand === true && " · گسترش پرسش"}
          {value.expand === "auto" && " · گسترش خودکار"}
          {value.auto && !value.entity && " · فیلتر خودکار نام‌ها"}
          {value.entity && ` · فقط «${value.entity}»`}
          {items && active < total && ` · ${fa.format(active)} از ${fa.format(total)} منبع`}
        </span>
      </summary>

      <div className="grid gap-8 border-t border-gold/15 px-5 py-6 lg:grid-cols-2">
        {/* Ranking */}
        <fieldset>
          <legend className="font-display text-lg text-gold">روش بازیابی و رتبه‌بندی</legend>
          <div className="mt-3 space-y-2">
            {MODES.map((m) => (
              <label key={m.v} className="flex cursor-pointer items-start gap-3">
                <input type="radio" name="mode" checked={value.mode === m.v} onChange={() => set({ mode: m.v })} className="mt-1.5 accent-[var(--color-gold)]" />
                <span>
                  <span className="text-parchment">{m.label}</span>
                  <span className="block text-caption text-stone">{m.hint}</span>
                </span>
              </label>
            ))}
          </div>

          <div className="mt-5">
            <span className="text-parchment">گسترش پرسش با LLM</span>
            <span className="block text-caption text-stone">
              بازنویسی، ترجمه و پاسخ فرضی؛ حدود ۱۰ تا ۴۰ ثانیه کندتر. خودکار: پرسش کوتاه و بی‌نام گسترش می‌یابد، پرسشی که نام مشخص دارد نه.
            </span>
            <div className="mt-2 flex flex-wrap gap-4">
              {EXPANDS.map((x) => (
                <label key={String(x.v)} className="flex cursor-pointer items-center gap-2">
                  <input type="radio" name="expand" checked={value.expand === x.v} onChange={() => set({ expand: x.v })} className="accent-[var(--color-gold)]" />
                  <span className="text-parchment/90">{x.label}</span>
                </label>
              ))}
            </div>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={value.auto} onChange={(e) => set({ auto: e.target.checked })} className="mt-1.5 accent-[var(--color-gold)]" />
            <span>
              <span className="text-parchment">فیلتر خودکار نام‌ها</span>
              <span className="block text-caption text-stone">
                نام شخصیت یا جایی که در پرسش آمده (مثلاً سیاوش) با GLiNER2 پیدا می‌شود و فقط بخش‌هایی که آن نام را دارند جستجو می‌شوند.
              </span>
            </span>
          </label>

          <label className="mt-3 flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={value.clean} onChange={(e) => set({ clean: e.target.checked })} className="mt-1.5 accent-[var(--color-gold)]" />
            <span>
              <span className="text-parchment">متن نتایج بدون غلط املایی</span>
              <span className="block text-caption text-stone">فقط نمایش؛ رونوشت اصلی دست نمی‌خورد.</span>
            </span>
          </label>

          <label className="mt-5 flex items-center gap-3">
            <span className="text-parchment">تعداد نتایج</span>
            <input
              type="number"
              min={1}
              max={30}
              inputMode="numeric"
              placeholder="خودکار"
              value={value.k ?? ""}
              onChange={(e) => set({ k: e.target.value ? Math.max(1, Math.min(30, Number(e.target.value))) : null })}
              className="w-24 border-b border-gold/40 bg-transparent px-2 py-1 text-parchment placeholder:text-stone focus:border-gold focus:outline-none"
            />
            <span className="text-caption text-stone">خالی = خودکار (کاملاً مرتبط / مرتبط / شاید مرتبط)</span>
          </label>

          <label className="mt-6 block">
            <span className="text-parchment">فقط بخش‌هایی که این نام را دارند</span>
            <span className="block text-caption text-stone">شخصیت‌ها، جاها و آثار؛ استخراج‌شده با GLiNER2</span>
            <select
              value={value.entity}
              onChange={(e) => set({ entity: e.target.value })}
              className="mt-2 w-full border border-gold/30 bg-ink px-3 py-2 text-parchment focus:border-gold focus:outline-none"
            >
              <option value="">همه</option>
              {Object.entries(entGroups).map(([g, list]) => (
                <optgroup key={g} label={g}>
                  {list.map((e) => (
                    <option key={e.name} value={e.name}>
                      {e.name} ({fa.format(e.count)})
                    </option>
                  ))}
                </optgroup>
              ))}
              {value.entity && !ents.some((e) => e.name === value.entity) && <option value={value.entity}>{value.entity}</option>}
            </select>
          </label>
        </fieldset>

        {/* Sources */}
        <fieldset>
          <legend className="font-display text-lg text-gold">جستجو در کدام منابع</legend>
          {failed && <p className="mt-3 text-caption text-stone">فهرست منابع از سرور جستجو نیامد؛ جستجو در همه انجام می‌شود.</p>}
          {items && (
            <>
              <div className="mt-3 flex flex-wrap gap-2 text-caption">
                {[
                  { l: "همه", f: () => setOff(new Set()) },
                  { l: "فقط گفتارها", f: () => only(["talk"]) },
                  { l: "گفتارها + کتاب", f: () => only(["talk", "book"]) },
                  { l: "بدون کتاب", f: () => only(["talk", "poem", "other"]) },
                  { l: "فقط کتاب", f: () => only(["book"]) },
                  { l: "فقط متن شاهنامه", f: () => only(["poem"]) },
                ].map((b) => (
                  <button key={b.l} type="button" onClick={b.f} className="rounded-pill px-3 py-1 text-parchment/80 ring-1 ring-gold/30 hover:text-gold hover:ring-gold">
                    {b.l}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-caption text-stone">
                جستجو در {fa.format(active)} از {fa.format(total)} منبع
              </p>

              <div className="mt-4 space-y-4">
                {GROUPS.filter(({ g }) => grouped[g].length).map(({ g, label }) => {
                  const list = grouped[g];
                  const n = list.filter((it) => !off.has(it.source)).length;
                  return (
                    <div key={g}>
                      <label className="flex cursor-pointer items-center gap-3">
                        <input
                          type="checkbox"
                          checked={n === list.length}
                          ref={(el) => {
                            if (el) el.indeterminate = n > 0 && n < list.length;
                          }}
                          onChange={(e) => toggleGroup(g, e.target.checked)}
                          className="accent-[var(--color-gold)]"
                        />
                        <span className="text-parchment">{label}</span>
                        <span className="text-caption text-stone">
                          ({fa.format(n)} از {fa.format(list.length)})
                        </span>
                      </label>
                      {list.length > 1 && (
                        <ul className="mt-2 flex flex-wrap gap-1.5 ps-7">
                          {list.map((it) => {
                            const on = !off.has(it.source);
                            return (
                              <li key={it.source}>
                                <button
                                  type="button"
                                  aria-pressed={on}
                                  onClick={() => {
                                    const s = new Set(off);
                                    if (on) s.add(it.source);
                                    else s.delete(it.source);
                                    setOff(s);
                                  }}
                                  className={`px-2 py-0.5 text-caption ring-1 transition-colors ${on ? "bg-gold/15 text-parchment ring-gold/50" : "text-stone ring-gold/15 line-through"}`}
                                >
                                  {labelOf(it)}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </fieldset>
      </div>
    </details>
  );
}
