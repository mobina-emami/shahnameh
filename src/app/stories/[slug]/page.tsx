import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stories, storyScenes } from "@/lib/codex";
import { resolve } from "@/lib/family";
import { characterBySlug } from "@/lib/characters";
import { SceneArt } from "@/components/codex/SceneArt";
import { Verses } from "@/components/codex/Verses";
import { Portrait, hasPortrait } from "@/components/characters/Portrait";
import { SceneTitle } from "@/components/ui/SceneTitle";

type Props = { params: Promise<{ slug: string }> };
const faNum = (n: number) => n.toLocaleString("fa-IR");

export const generateStaticParams = () => stories.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = stories.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.lead } : {};
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const at = stories.findIndex((x) => x.slug === slug);
  if (at < 0) notFound();
  const story = stories[at];
  const [scenes, verse] = await Promise.all([storyScenes(story), resolve(story.verse)]);
  const prev = stories[at - 1];
  const next = stories[at + 1];
  const cast = story.characters.map(characterBySlug).filter((c) => c !== undefined);

  return (
    <main id="main" className="flex-1">
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-14 pt-32 sm:px-10">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0">
          <Link href="/stories" className="inline-block py-2 text-caption text-gold hover:text-gold-hi">همهٔ داستان‌ها</Link>
          <SceneTitle level={1} eyebrow={`${faNum(scenes.length)} صحنه`} title={story.title} lead={story.lead} />
          <Verses cite={verse} className="mt-8 max-w-3xl text-lead" />
          </div>
          <SceneArt name={`story-${story.slug}`} alt={`صحنه‌ای از داستان ${story.title}`} sizes="(min-width: 768px) 40vw, 100vw" priority zoom />
        </div>
      </section>

      <section aria-labelledby="cast" className="mx-auto max-w-5xl px-6 pt-12 sm:px-10">
        <h2 id="cast" className="text-caption text-gold">چهره‌های داستان</h2>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {cast.map((c) => (
            <li key={c.slug}>
              <Link href={`/characters/${c.slug}`} className="block text-parchment hover:text-gold">
                {hasPortrait(c.slug) && <Portrait slug={c.slug} name={c.name} />}
                <span className="mt-2 block font-display text-xl">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ol className="mx-auto max-w-5xl px-6 py-14 sm:px-10">
        {scenes.map((s, i) => (
          <li key={s.href} className="relative border-s border-gold/30 pb-12 ps-8 last:pb-0 sm:ps-12">
            <span aria-hidden className="absolute start-0 top-0 grid h-10 w-10 -translate-y-1 translate-x-1/2 place-items-center rounded-full bg-ink font-display text-lg text-gold ring-1 ring-gold/60">
              {faNum(i + 1)}
            </span>
            <h2 className="font-display text-h3 leading-snug text-parchment">
              <Link href={s.href} className="hover:text-gold">{s.heading}</Link>
            </h2>
            <p className="mt-1 text-caption text-stone">{s.where} · {faNum(s.couplets)} بیت</p>
            {s.summary && (
              <p className="mt-4 max-w-3xl leading-loose text-parchment/80">
                {s.summary}
                {s.aiSummary && <span className="text-caption text-stone"> (چکیدهٔ هوش مصنوعی گنجور)</span>}
              </p>
            )}
            {s.cite && <Verses cite={s.cite} className="mt-5 max-w-3xl" />}
            <Link href={s.href} className="mt-4 inline-block py-2 text-gold hover:text-gold-hi">خواندن متن کامل این بخش</Link>
          </li>
        ))}
      </ol>

      <nav aria-label="داستان‌های دیگر" className="mx-auto flex max-w-5xl justify-between gap-6 border-t border-gold/20 px-6 py-10 sm:px-10">
        {prev ? <Link href={`/stories/${prev.slug}`} className="py-2 text-parchment/85 hover:text-gold">داستان پیشین: {prev.title}</Link> : <span />}
        {next && <Link href={`/stories/${next.slug}`} className="py-2 text-end text-parchment/85 hover:text-gold">داستان پسین: {next.title}</Link>}
      </nav>
    </main>
  );
}
