import type { Metadata } from "next";
import Link from "next/link";
import { ERAS, sections, sectionsOf, faNum, totals } from "@/lib/content";
import { Divider } from "@/components/ornament/Divider";

export const metadata: Metadata = {
  title: "متن شاهنامه",
  description: `متن کامل شاهنامهٔ فردوسی در ${faNum(totals.sections)} بخش و ${faNum(totals.couplets)} بیت، از آغاز کتاب تا پادشاهی یزدگرد.`,
};

export default function BookIndex() {
  const prologue = sections.find((s) => s.era === "prologue");
  return (
    <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-32 sm:px-10">
      <header className="max-w-3xl">
        <p className="text-caption text-gold">کتاب</p>
        <h1 className="mt-2 font-display text-h1 leading-none text-parchment">متن شاهنامه</h1>
        <p className="mt-6 text-lead text-parchment/75">
          {faNum(totals.sections)} بخش و {faNum(totals.couplets)} بیت. هر بخش را باز کنید تا بخش‌های کوچک‌تر و
          متن کامل بیت‌ها را ببینید.
        </p>
      </header>

      {prologue && (
        <Link
          href={`/shahnameh/${prologue.slug}`}
          className="mt-12 flex items-baseline justify-between border-y border-gold/30 py-6 transition-colors hover:bg-charcoal/40"
        >
          <span className="font-display text-h3 text-parchment">{prologue.title}</span>
          <span className="text-caption text-stone">{faNum(prologue.couplets)} بیت</span>
        </Link>
      )}

      {ERAS.map((era) => (
        <section key={era.id} className="mt-20" aria-labelledby={`era-${era.id}`}>
          <h2 id={`era-${era.id}`} className="font-display text-h2 text-gold">{era.name}</h2>
          <p className="mt-2 text-parchment/60">{era.tagline}</p>
          <ol className="mt-8 grid gap-px bg-gold/15 sm:grid-cols-2 lg:grid-cols-3">
            {sectionsOf(era.id).map((s) => (
              <li key={s.slug} className="bg-ink">
                <Link href={`/shahnameh/${s.slug}`} className="group flex h-full flex-col justify-between gap-4 p-5 transition-colors hover:bg-charcoal/60">
                  <span className="text-parchment transition-colors group-hover:text-gold">{s.title}</span>
                  <span className="text-caption text-stone">
                    {faNum(s.parts)} بخش · {faNum(s.couplets)} بیت
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <Divider className="mt-24" />
      <p className="mt-6 text-center text-caption text-stone">
        متن و چکیده‌ها از پایگاه گنجور استخراج شده‌اند. تقسیم سه دوران، تقسیم رایج پژوهشی است.
      </p>
    </main>
  );
}
