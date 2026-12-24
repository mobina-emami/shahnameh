import type { Metadata } from "next";
import { familyCounts, familyTrees } from "@/lib/family";
import { Person } from "@/components/family/FamilyTree";
import { SceneTitle } from "@/components/ui/SceneTitle";

export const metadata: Metadata = {
  title: "تبارنامهٔ شاهنامه",
  description: "چه کسی با چه کسی پیوند بست و فرزندشان که شد: خاندان‌های شاهنامه از کیومرث تا اسکندر، با بیت گواه برای هر پیوند.",
};

const faNum = (n: number) => n.toLocaleString("fa-IR");

export default async function FamilyPage() {
  const trees = await familyTrees();
  return (
    <main id="main" className="flex-1">
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-12 pt-36 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <SceneTitle
            level={1}
            eyebrow="خاندان‌ها"
            title="تبارنامهٔ شاهنامه"
            lead="چه کسی با چه کسی پیوند بست و فرزندشان که شد. کنار هر پیوند دکمهٔ «بیت» هست: بیتی از خود شاهنامه که آن پیوند را می‌گوید، با پیوند به جای آن در متن."
          />
          <nav aria-label="خاندان‌ها" className="mt-8 flex flex-wrap gap-2">
            {trees.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="rounded-full border border-gold/30 px-3 py-1 text-caption text-parchment hover:border-gold hover:text-gold">
                {t.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:px-10 lg:grid-cols-2">
        {trees.map((t) => (
          <section key={t.id} id={t.id} aria-labelledby={`${t.id}-h`} className="min-w-0 scroll-mt-28 rounded-control border border-gold/20 bg-charcoal/30 p-4 sm:p-6">
            <h2 id={`${t.id}-h`} className="font-display text-2xl text-gold">{t.title}</h2>
            {t.blurb && <p className="mt-1 text-caption text-stone">{t.blurb}</p>}
            <div className="mt-4 space-y-4 overflow-x-auto pb-2">
              {t.roots.map((r) => <Person key={r.id} node={r} />)}
            </div>
          </section>
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-16 sm:px-10">
        <p className="max-w-3xl text-caption leading-relaxed text-stone">
          {faNum(familyCounts.people)} نفر، {faNum(familyCounts.marriages)} پیوند زناشویی و {faNum(familyCounts.parents)} پیوند پدر و مادری، همه از متن شاهنامهٔ همین سایت.
          کسانی که شاهنامه نامشان را نمی‌گوید (مانند مادر سیاوش یا شاه سمنگان) با همان وصف آمده‌اند.
          هر جا بیت گواه نسبت را با نام خانوادگی می‌گوید (مانند «طوس نوذر» یا «بیژن گیو») یا با برادری (مانند «زواره برادرش»)، همان در کنار پیوند نوشته شده است.
          این تبارنامه کامل نیست و خاندان‌های دوران تاریخی (ساسانیان) هنوز در آن نیامده‌اند.
        </p>
      </div>
    </main>
  );
}
