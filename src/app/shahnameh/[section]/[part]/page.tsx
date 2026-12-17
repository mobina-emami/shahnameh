import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sections, faNum } from "@/lib/content";
import { loadSection, partSlug, splitTitle, stripAiPrefix } from "@/lib/text";
import { Divider } from "@/components/ornament/Divider";
import { ManuscriptFrame } from "@/components/ornament/ManuscriptFrame";

type Params = { section: string; part: string };

export async function generateStaticParams(): Promise<Params[]> {
  const out: Params[] = [];
  for (const s of sections) {
    const data = await loadSection(s.slug);
    for (const p of data?.poems ?? []) out.push({ section: s.slug, part: partSlug(p) });
  }
  return out;
}

async function find(params: Promise<Params>) {
  const { section, part } = await params;
  const data = await loadSection(section);
  const idx = data?.poems.findIndex((p) => partSlug(p) === part) ?? -1;
  if (!data || idx < 0) return null;
  return { data, idx, poem: data.poems[idx] };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const r = await find(params);
  if (!r) return {};
  const t = splitTitle(r.poem.title);
  return {
    title: `${t.heading} | ${r.data.section.title}`,
    description: r.poem.summary?.slice(0, 160) ?? r.poem.couplets[0]?.m.join(" / "),
  };
}

export default async function PartPage({ params }: { params: Promise<Params> }) {
  const r = await find(params);
  if (!r) notFound();
  const { data, idx, poem } = r;
  const s = data.section;
  const t = splitTitle(poem.title);
  const prev = data.poems[idx - 1];
  const next = data.poems[idx + 1];
  const hasMeanings = poem.couplets.some((c) => c.meaning);

  return (
    <main id="main" className="flex-1">
      <header className="border-b border-gold/20 px-6 pb-12 pt-32 sm:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <nav aria-label="مسیر" className="text-caption text-stone">
            <Link href="/shahnameh" className="hover:text-gold">متن شاهنامه</Link>
            {" / "}
            <Link href={`/shahnameh/${s.slug}`} className="hover:text-gold">{s.title}</Link>
          </nav>
          {t.num && <p className="mt-6 font-display text-h3 text-gold">{t.num}</p>}
          <h1 className="mt-2 font-display text-[clamp(1.9rem,4.5vw,3.2rem)] leading-snug text-parchment">{t.heading}</h1>
          <p className="mt-4 text-caption text-stone">{faNum(poem.couplets.length)} بیت</p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-14 sm:px-10">
        {poem.summary && (
          <ManuscriptFrame className="bg-charcoal/40">
            <h2 className="text-caption text-gold">چکیدهٔ این بخش</h2>
            <p className="mt-3 leading-8 text-parchment/80">{poem.summary}</p>
          </ManuscriptFrame>
        )}

        {hasMeanings && (
          <p className="mt-8 text-caption leading-6 text-stone">
            معنی هر بیت با زدن روی آن باز می‌شود. این معنی‌ها را گنجور با هوش مصنوعی نوشته و ممکن است خطا داشته باشند.
          </p>
        )}

        <Divider className="my-10" />

        <ol className="space-y-1">
          {poem.couplets.map((c) => {
            const line = (
              <span className="grid grid-cols-[2.5rem_1fr] items-baseline gap-2">
                <a href={`#b${c.n}`} className="text-caption text-stone/70 tabular-nums hover:text-gold" aria-label={`بیت ${faNum(c.n)}`}>
                  {faNum(c.n)}
                </a>
                <span className={c.m.length === 2 ? "beyt text-[1.15rem] text-parchment sm:text-[1.3rem]" : "text-center font-[family-name:var(--font-poem)] text-[1.15rem] leading-[2.6] text-parchment"}>
                  {c.m.map((h, k) => <span key={k}>{h}</span>)}
                </span>
              </span>
            );
            return (
              <li key={c.n} id={`b${c.n}`} className="scroll-mt-24 target:bg-gold/10">
                {c.meaning ? (
                  <details className="group rounded-control px-2 open:bg-charcoal/50 hover:bg-charcoal/30">
                    <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">{line}</summary>
                    <p className="pb-4 ps-12 pe-2 text-[0.95rem] leading-8 text-parchment/70">
                      <span className="me-2 text-caption text-gold/80">معنی:</span>
                      {stripAiPrefix(c.meaning)}
                    </p>
                  </details>
                ) : (
                  <div className="px-2">{line}</div>
                )}
              </li>
            );
          })}
        </ol>

        <nav className="mt-16 grid gap-4 border-t border-gold/25 pt-6 sm:grid-cols-2" aria-label="بخش قبلی و بعدی">
          {prev ? (
            <Link href={`/shahnameh/${s.slug}/${partSlug(prev)}`} className="text-parchment/80 hover:text-gold">
              → {splitTitle(prev.title).heading}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/shahnameh/${s.slug}/${partSlug(next)}`} className="text-end text-parchment/80 hover:text-gold">
              {splitTitle(next.title).heading} ←
            </Link>
          ) : <span />}
        </nav>
        <p className="mt-10 text-center text-caption text-stone">متن، چکیده و معنی بیت‌ها از گنجور.</p>
      </div>
    </main>
  );
}
