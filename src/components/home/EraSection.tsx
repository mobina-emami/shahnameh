import { ERAS, sectionsOf, faNum } from "@/lib/content";
import Link from "next/link";
import { Reveal } from "@/components/fx/Reveal";
import { MangaPanel } from "@/components/ui/MangaPanel";

const TONE: Record<string, { bg: string; accent: string }> = {
  lapis: { bg: "bg-lapis/30", accent: "text-[#9fb6d6]" },
  burgundy: { bg: "bg-burgundy/35", accent: "text-burgundy-hi" },
  gold: { bg: "bg-gold/10", accent: "text-gold" },
};

/**
 * The three ages of the Shahnameh as manga panels of unequal size: the heroic
 * age is the largest because it holds most of the book.
 */
export function EraSection() {
  return (
    <section id="world" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-28 sm:px-10" aria-labelledby="world-title">
      <Reveal className="max-w-3xl">
        <p className="text-caption text-gold">جهان شاهنامه</p>
        <h2 id="world-title" className="mt-2 font-display text-h2 text-parchment">سه دوران، یک کتاب</h2>
        <p className="mt-4 text-lead leading-relaxed text-parchment/75">
          شاهنامه از نخستین شاه جهان آغاز می‌کند و تا فروپاشی ساسانیان پیش می‌رود. پژوهشگران معمولاً آن را
          در سه دوران می‌خوانند؛ مرز این دوران‌ها در پژوهش‌ها یکسان نیست و این‌جا تقسیم رایج آمده است.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-3 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
        {ERAS.map((era, i) => {
          const list = sectionsOf(era.id);
          const couplets = list.reduce((n, s) => n + s.couplets, 0);
          const tone = TONE[era.tone];
          const layout =
            i === 0
              ? "lg:col-span-5"
              : i === 1
                ? "lg:col-span-7 lg:row-span-2"
                : "lg:col-span-5";
          return (
            <Reveal key={era.id} delay={i * 120} className={layout}>
              <MangaPanel as="article" tone={era.tone as "lapis" | "burgundy" | "gold"} seed={i + 3} cut={i === 1 ? "top-left" : "none"} className="h-full">
              <p className={`font-display text-h3 ${tone.accent}`}>{["۱", "۲", "۳"][i]}</p>
              <h3 className="mt-1 font-display text-[clamp(2rem,3.4vw,3rem)] leading-tight text-parchment">{era.name}</h3>
              <p className="mt-3 max-w-md text-parchment/75">{era.tagline}</p>
              <p className="mt-5 text-caption text-stone">
                {faNum(list.length)} بخش · {faNum(couplets)} بیت
              </p>
              <ul className={`mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[0.95rem] `}>
                {list.map((s) => (
                  <li key={s.ganjoorId}>
                    <Link
                      href={`/shahnameh/${s.slug}`}
                      className="text-parchment/80 underline decoration-gold/0 underline-offset-8 transition-colors hover:text-gold hover:decoration-gold/60"
                      title={`${s.title} (${faNum(s.couplets)} بیت)`}
                    >
                      {s.title.replace(/^پادشاهی /, "")}
                    </Link>
                  </li>
                ))}
              </ul>
              </MangaPanel>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-4 text-caption text-stone">
        روی هر نام بزنید تا متن کامل آن بخش را همین‌جا بخوانید. متن از گنجور استخراج شده است.
      </p>
    </section>
  );
}
