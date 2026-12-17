import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sections, ERAS, faNum } from "@/lib/content";
import { loadSection, partSlug, splitTitle } from "@/lib/text";
import { ManuscriptFrame } from "@/components/ornament/ManuscriptFrame";
import { SpeedLines } from "@/components/fx/SpeedLines";

type Params = { section: string };

export function generateStaticParams(): Params[] {
  return sections.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { section } = await params;
  const data = await loadSection(section);
  if (!data) return {};
  return {
    title: data.section.title,
    description: `${data.section.title} در شاهنامهٔ فردوسی: ${faNum(data.poems.length)} بخش و ${faNum(data.section.couplets)} بیت.`,
  };
}

export default async function SectionPage({ params }: { params: Promise<Params> }) {
  const { section } = await params;
  const data = await loadSection(section);
  if (!data) notFound();
  const { section: s, poems } = data;
  const era = ERAS.find((e) => e.id === s.era);
  const i = sections.findIndex((x) => x.slug === s.slug);
  const prev = sections[i - 1];
  const next = sections[i + 1];

  return (
    <main id="main" className="flex-1">
      <header className="grain relative isolate overflow-hidden border-b border-gold/20 bg-ink px-6 pb-16 pt-36 sm:px-10">
        <SpeedLines seed={s.ganjoorId} count={80} focus={0.5} className="absolute inset-0 -z-10 h-full w-full text-charcoal" />
        <div className="mx-auto max-w-6xl">
          <nav aria-label="مسیر" className="text-caption text-stone">
            <Link href="/shahnameh" className="hover:text-gold">متن شاهنامه</Link>
            {era && <span> / {era.name}</span>}
          </nav>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.05] text-parchment">{s.title}</h1>
          <p className="mt-5 text-caption text-gold">
            {faNum(poems.length)} بخش · {faNum(s.couplets)} بیت
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <ol className="space-y-4">
          {poems.map((p) => {
            const t = splitTitle(p.title);
            const first = p.couplets[0];
            return (
              <li key={p.id}>
                <Link href={`/shahnameh/${s.slug}/${partSlug(p)}`} className="group block">
                  <ManuscriptFrame className="transition-colors duration-[var(--dur-base)] group-hover:bg-charcoal/50">
                    <div className="grid gap-4 md:grid-cols-[10rem_1fr]">
                      <div>
                        {t.num && <p className="font-display text-h3 text-gold">{t.num}</p>}
                        <p className="text-caption text-stone">{faNum(p.couplets.length)} بیت</p>
                      </div>
                      <div>
                        <h2 className="text-lead font-bold text-parchment transition-colors group-hover:text-gold">{t.heading}</h2>
                        {first && (
                          <p className="beyt mt-3 text-parchment/60">
                            {first.m.map((h, k) => <span key={k}>{h}</span>)}
                          </p>
                        )}
                        {p.summary && <p className="mt-3 line-clamp-2 text-[0.95rem] text-parchment/65">{p.summary}</p>}
                      </div>
                    </div>
                  </ManuscriptFrame>
                </Link>
              </li>
            );
          })}
        </ol>

        <nav className="mt-16 flex justify-between gap-6 border-t border-gold/25 pt-6" aria-label="بخش قبلی و بعدی">
          {prev ? (
            <Link href={`/shahnameh/${prev.slug}`} className="text-parchment/80 hover:text-gold">→ {prev.title}</Link>
          ) : <span />}
          {next ? (
            <Link href={`/shahnameh/${next.slug}`} className="text-end text-parchment/80 hover:text-gold">{next.title} ←</Link>
          ) : <span />}
        </nav>
      </div>
    </main>
  );
}
