import type { Metadata } from "next";
import Link from "next/link";
import { stories } from "@/lib/codex";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SceneTitle } from "@/components/ui/SceneTitle";
import { SceneArt } from "@/components/codex/SceneArt";
import { characterBySlug } from "@/lib/characters";

export const metadata: Metadata = {
  title: "داستان‌های شاهنامه",
  description: "داستان‌های بزرگ شاهنامه، صحنه به صحنه، با چکیدهٔ هر بخش و راه به متن کامل.",
};

const faNum = (n: number) => n.toLocaleString("fa-IR");

export default function StoriesPage() {
  return (
    <main id="main" className="flex-1">
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-14 pt-36 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <SceneTitle
            level={1}
            eyebrow="صحنه به صحنه"
            title="داستان‌ها"
            lead="داستان‌های بزرگ شاهنامه از ضحاک تا مرگ رستم. هر داستان به صحنه‌هایش بخش شده و هر صحنه به متن کامل همان بخش می‌رسد."
          />
        </div>
      </section>
      <ul className="mx-auto grid max-w-6xl gap-5 px-6 py-14 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
        {stories.map((s, i) => {
          const names = s.characters.map((c) => characterBySlug(c)?.name).filter(Boolean);
          return (
            <MangaPanel key={s.slug} as="li" tone={s.tone} seed={i + 51} cut={i % 4 === 0 ? "top-left" : "none"} className="flex flex-col">
              <div className="-mx-2 -mt-2 mb-6 sm:-mx-4 sm:-mt-4">
                <SceneArt
                  name={`story-${s.slug}`}
                  alt={`صحنه‌ای از داستان ${s.title}`}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  priority={i < 3}
                />
              </div>
              <h2 className="font-display text-[1.75rem] leading-tight text-parchment">
                <Link href={`/stories/${s.slug}`} className="after:absolute after:inset-0 hover:text-gold focus-visible:text-gold">
                  {s.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 leading-loose text-parchment/80">{s.lead}</p>
              <p className="mt-5 text-caption text-gold">
                {faNum(s.scenes.length)} صحنه<span className="text-stone"> · {names.join("، ")}</span>
              </p>
            </MangaPanel>
          );
        })}
      </ul>
    </main>
  );
}
