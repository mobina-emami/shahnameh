import Link from "next/link";
import type { ResolvedGroup } from "@/lib/codex";
import { storyTitle } from "@/lib/codex";
import { characterBySlug } from "@/lib/characters";
import { ManuscriptFrame } from "@/components/ornament/ManuscriptFrame";
import { Portrait, hasPortrait } from "@/components/characters/Portrait";
import { SceneArt, hasArt } from "./SceneArt";
import { Verses } from "./Verses";

/** Couplets shown before the rest is folded away. */
const SHOWN = 2;
const faNum = (n: number) => n.toLocaleString("fa-IR");

/** Grouped encyclopedia entries (world and treasury), each backed by couplets. */
export function Codex({ groups, art }: { groups: ResolvedGroup[]; art: "treasure" | "being" }) {
  return (
    <>
      <nav aria-label="بخش‌های این صفحه" className="mx-auto max-w-6xl px-6 pt-10 sm:px-10">
        <ul className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="inline-flex min-h-11 items-center gap-2 px-5 text-parchment/85 ring-1 ring-gold/30 transition-colors hover:ring-gold">
                {g.title}
                <span className="text-caption text-gold">{faNum(g.entries.length)}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {groups.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-14 sm:px-10">
          <h2 id={`${g.id}-h`} className="font-display text-h2 text-gold">{g.title}</h2>
          <p className="mt-2 text-lead text-parchment/75">{g.lead}</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {g.entries.map((e) => {
              const hero = e.character ? characterBySlug(e.character) : undefined;
              const own = `${art}-${e.id}`;
              const pic = hasArt(own) || !e.art ? own : e.art;
              // Two couplets on the card keep neighbours the same height; the rest unfold.
              const [first, ...others] = e.cites;
              const more = [
                ...(first.couplets.length > SHOWN ? [{ ...first, couplets: first.couplets.slice(SHOWN) }] : []),
                ...others,
              ];
              const moreCount = more.reduce((n, c) => n + c.couplets.length, 0);
              const story = e.story ? storyTitle(e.story) : undefined;
              return (
                <article key={e.id} className="grid min-w-0">
                  <ManuscriptFrame className="grid min-w-0 bg-charcoal/40">
                    <div id={e.id} className="flex h-full scroll-mt-28 flex-col">
                      <div className={`flex items-start gap-5 ${hasArt(pic) || e.portrait ? "flex-col-reverse sm:flex-row" : ""}`}>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-h3 leading-tight text-parchment">{e.name}</h3>
                          {e.owner && <p className="mt-1 text-caption text-gold">{e.owner}</p>}
                          <p className="mt-3 leading-loose text-parchment/85">{e.text}</p>
                        </div>
                        {hasArt(pic) && (
                          <div className="w-full shrink-0 sm:w-44 xl:w-52">
                            <SceneArt name={pic} alt={`تصویر ${e.name}`} sizes="(min-width: 640px) 13rem, 90vw" zoom />
                          </div>
                        )}
                        {!hasArt(pic) && e.portrait && hero && hasPortrait(hero.slug) && (
                          <Link href={`/characters/${hero.slug}`} aria-label={hero.name} className="w-full shrink-0 sm:w-44 xl:w-52">
                            <Portrait slug={hero.slug} name={hero.name} />
                          </Link>
                        )}
                      </div>
                      <div className="mb-5 mt-5">
                        <Verses cite={{ ...first, couplets: first.couplets.slice(0, SHOWN) }} stacked />
                        {moreCount > 0 && (
                          <details className="group/more mt-3">
                            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-caption text-gold hover:text-gold-hi [&::-webkit-details-marker]:hidden">
                              <span aria-hidden className="transition-transform group-open/more:-rotate-90">◂</span>
                              {faNum(moreCount)} بیت دیگر
                            </summary>
                            <div className="mt-3 space-y-4">
                              {more.map((c, i) => (
                                <Verses key={i} cite={c} stacked />
                              ))}
                            </div>
                          </details>
                        )}
                      </div>
                      {(story || hero) && (
                        <p className="mt-auto flex flex-wrap gap-x-6 border-t border-gold/15 pt-3 text-caption">
                          {story && (
                            <Link href={`/stories/${e.story}`} className="py-1 text-gold hover:text-gold-hi">داستان: {story}</Link>
                          )}
                          {hero && (
                            <Link href={`/characters/${hero.slug}`} className="py-1 text-gold hover:text-gold-hi">پهلوان: {hero.name}</Link>
                          )}
                        </p>
                      )}
                    </div>
                  </ManuscriptFrame>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
