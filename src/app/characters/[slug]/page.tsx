import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { characterBySlug, characters, momentTitle } from "@/lib/characters";
import { sections, tracks, faNum } from "@/lib/content";
import { SigilPlay } from "@/components/characters/SigilPlay";
import { Portrait, hasPortrait } from "@/components/characters/Portrait";
import { TalkCard } from "@/components/characters/TalkCard";
import summariesJson from "@/data/talk_summaries.json";

const talkSummaries = summariesJson as Record<string, string>;
import { SpeedLines } from "@/components/fx/SpeedLines";
import { ManuscriptFrame } from "@/components/ornament/ManuscriptFrame";
import { Divider } from "@/components/ornament/Divider";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { ActionLabel } from "@/components/ui/ActionLabel";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/fx/Reveal";

export function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = characterBySlug((await params).slug);
  if (!c) return {};
  return { title: `${c.name} در شاهنامه`, description: c.role };
}

const talkLabel = (id: string) => {
  const t = tracks.find((x) => x.id === id);
  return `سی‌دی ${faNum(t?.cd ?? 0)} · بخش ${faNum(t?.track ?? 0)}`;
};
const sectionTitle = (slug: string) => sections.find((s) => s.slug === slug)?.title ?? slug;

export default async function CharacterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = characterBySlug(slug);
  if (!c) notFound();
  const i = characters.indexOf(c);
  const prev = characters[i - 1];
  const next = characters[i + 1];

  return (
    <main id="main" className="flex-1">
      {/* Hero */}
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-16 pt-32 sm:px-10">
        <SpeedLines seed={i + 40} count={110} focus={0.32} className="absolute inset-0 -z-10 h-full w-full text-gold/10" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_auto]">
          <Reveal>
            <p className="text-caption text-gold">
              <Link href="/characters" className="hover:underline">پهلوانان و چهره‌ها</Link>
              {" · "}
              {c.era === "myth" ? "دوران اسطوره‌ای" : "دوران پهلوانی"}
            </p>
            <h1 className="mt-2 font-display text-impact leading-none" style={{ color: c.accent }}>
              {c.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lead leading-relaxed text-parchment/85">{c.role}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="text-caption text-stone">در گفتارهای دکتر محجوب</dt>
                <dd className="font-display text-h3 text-parchment">{faNum(c.sources.talks.count)} بار</dd>
              </div>
              <div>
                <dt className="text-caption text-stone">در کتاب «آفرین فردوسی»</dt>
                <dd className="font-display text-h3 text-parchment">{faNum(c.sources.book.count)} بار</dd>
              </div>
              <div>
                <dt className="text-caption text-stone">در متن شاهنامه</dt>
                <dd className="font-display text-h3 text-parchment">{faNum(c.mentions)} بار</dd>
              </div>
            </dl>
          </Reveal>
          {hasPortrait(c.slug) ? (
            <div className="relative w-full max-w-md justify-self-center md:w-[26rem]">
              <Portrait slug={c.slug} name={c.name} size="hero" priority />
              <div className="absolute -bottom-6 -left-6 rounded-full bg-ink p-2 ring-2 ring-gold/60">
                <SigilPlay slug={c.slug} name={c.name} accent={c.accent} effect={c.effect} mood={c.mood} ambient />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <SigilPlay slug={c.slug} name={c.name} accent={c.accent} effect={c.effect} mood={c.mood} ambient size="hero" />
              <p className="text-caption text-stone">{c.effect === "none" ? "نشان او" : "نشان را بزنید"}</p>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-6 py-16 sm:px-10">
        {/* Dr. Mahjoub's talks */}
        <section aria-labelledby="talks">
          <h2 id="talks" className="font-display text-h2 text-parchment">
            در گفتارهای دکتر محجوب
          </h2>
          {c.sources.talks.count === 0 ? (
            <p className="mt-4 text-parchment/70">در متن پیاده‌شدهٔ ۳۲ گفتار، نام {c.name} پیدا نشد.</p>
          ) : (
            <>
              <p className="mt-2 text-caption text-stone">
                {faNum(c.sources.talks.count)} بار در {faNum(c.sources.talks.tracks.length)} گفتار. روی هر بازه بزنید تا صدا از همان‌جا پخش شود و زیرنویس همراهش بیاید.
              </p>
              <ol className="mt-8 space-y-4">
                {c.sources.talks.tracks.slice(0, 4).map((t, k) => (
                  <li key={t.id}>
                    <TalkCard id={t.id} label={talkLabel(t.id)} summary={talkSummaries[t.id] ?? ""} name={c.name} variants={c.sources.variants} count={t.count} hits={t.hits} highlight={k === 0} />
                  </li>
                ))}
              </ol>
              {c.sources.talks.tracks.length > 4 && (
                <details className="group mt-4">
                  <summary className="cursor-pointer list-none py-3 text-gold hover:text-gold-hi">
                    <span className="group-open:hidden">نمایش {faNum(c.sources.talks.tracks.length - 4)} گفتار دیگر ↓</span>
                    <span className="hidden group-open:inline">بستن ↑</span>
                  </summary>
                  <ol className="mt-2 space-y-4">
                    {c.sources.talks.tracks.slice(4).map((t) => (
                      <li key={t.id}>
                        <TalkCard id={t.id} label={talkLabel(t.id)} summary={talkSummaries[t.id] ?? ""} name={c.name} variants={c.sources.variants} count={t.count} hits={t.hits} />
                      </li>
                    ))}
                  </ol>
                </details>
              )}
            </>
          )}
        </section>

        {/* Dr. Mahjoub's book */}
        <section aria-labelledby="book">
          <h2 id="book" className="font-display text-h2 text-parchment">
            در کتاب «آفرین فردوسی»
          </h2>
          {c.sources.book.count === 0 ? (
            <p className="mt-4 text-parchment/70">در متن کتاب، نام {c.name} پیدا نشد.</p>
          ) : (
            <>
              <p className="mt-2 text-caption text-stone">{faNum(c.sources.book.count)} بار در کتاب دکتر محمدجعفر محجوب.</p>
              <ul className="mt-8 space-y-4">
                {c.sources.book.hits.map((h, k) => (
                  <li key={k} className="border-r-2 border-gold/50 pr-5">
                    <p className="leading-loose text-parchment/85">«{h.text}»</p>
                    {h.page && <p className="mt-1 text-caption text-stone">صفحهٔ {faNum(h.page)}</p>}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <Divider />

        {/* Verses */}
        <section aria-labelledby="verses">
          <h2 id="verses" className="font-display text-h2 text-parchment">
            از متن
          </h2>
          <p className="mt-2 text-caption text-stone">
            بیت‌هایی که نام {c.name} در آن‌ها آمده، از «{momentTitle(c.verses[0].part)}».
          </p>
          <ManuscriptFrame illuminated className="mt-8">
            <ol className="space-y-6 p-6 sm:p-10">
              {c.verses.map((v) => (
                <li key={v.n}>
                  <Link href={`/shahnameh/${v.path}#b${v.n}`} className="group block">
                    <span className="beyt font-poem text-[1.35rem] leading-[2.4] text-parchment group-hover:text-gold-hi">
                      {v.m.map((h, k) => (
                        <span key={k}>{h}</span>
                      ))}
                    </span>
                    <span className="text-caption text-stone">بیت {faNum(v.n)} · خواندن در متن ←</span>
                  </Link>
                </li>
              ))}
            </ol>
          </ManuscriptFrame>
        </section>

        <Divider />

        {/* Key moments */}
        <section aria-labelledby="moments">
          <h2 id="moments" className="font-display text-h2 text-parchment">
            لحظه‌های کلیدی
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {c.moments.map((m, k) => (
              <MangaPanel key={m.path} as="li" tone={c.tone} seed={k + i * 7} cut={k === 0 ? "top-left" : "none"}>
                <ActionLabel tone="gold">{faNum(k + 1)}</ActionLabel>
                <p className="mt-4 text-caption text-stone">{sectionTitle(m.section)}</p>
                <h3 className="mt-1 text-lead leading-relaxed text-parchment">
                  <Link href={`/shahnameh/${m.path}`} className="after:absolute after:inset-0 hover:text-gold">
                    {momentTitle(m.title)}
                  </Link>
                </h3>
              </MangaPanel>
            ))}
          </ol>
        </section>

        {/* Where the name appears most */}
        <section aria-labelledby="where">
          <h2 id="where" className="font-display text-h2 text-parchment">
            بیشترین حضور در شاهنامه
          </h2>
          <ul className="mt-6 divide-y divide-gold/15 border-y border-gold/15">
            {c.top.map((t) => (
              <li key={t.slug}>
                <Link href={`/shahnameh/${t.slug}`} className="flex items-baseline justify-between gap-4 py-3 hover:text-gold">
                  <span className="text-parchment/90">{sectionTitle(t.slug)}</span>
                  <span className="text-caption text-stone">{faNum(t.count)} بار</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Motion rule + ask */}
        <section className="grid gap-4 md:grid-cols-2">
          <MangaPanel tone="ink" lines={false}>
            <p className="text-caption text-gold">قاعدهٔ حرکت در این سایت</p>
            <p className="mt-3 leading-relaxed text-parchment/80">{c.motion}</p>
          </MangaPanel>
          <MangaPanel tone="ink" lines={false} className="flex flex-col items-start gap-5">
            <p className="leading-relaxed text-parchment/80">
              در گفتارهای دکتر محجوب و متن شاهنامه دربارهٔ {c.name} بپرسید.
            </p>
            <Button href={`/search?q=${encodeURIComponent(`${c.name} در شاهنامه کیست و چه کرد؟`)}`} variant="ghost">
              پرسیدن دربارهٔ {c.name}
            </Button>
          </MangaPanel>
        </section>

        <p className="text-caption leading-relaxed text-stone">
          شمارش‌ها خودکارند. متن گفتارها با تبدیل گفتار به متن و متن کتاب با OCR ساخته شده و ممکن است خطا داشته باشد. فقط خود نام
          شمرده شده، نه لقب‌ها.
        </p>

        <nav aria-label="شخصیت‌های دیگر" className="flex justify-between gap-4 border-t border-gold/20 pt-8">
          {prev ? (
            <Link href={`/characters/${prev.slug}`} className="hover:text-gold">
              → {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/characters/${next.slug}`} className="hover:text-gold">
              {next.name} ←
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
