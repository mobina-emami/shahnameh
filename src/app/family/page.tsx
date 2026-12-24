import type { Metadata } from "next";
import { familyCounts, familyGraph, familyTrees } from "@/lib/family";
import { layoutFamily } from "@/lib/familyLayout";
import { Person } from "@/components/family/FamilyTree";
import { FamilyChart } from "@/components/family/FamilyChart";
import { SceneTitle } from "@/components/ui/SceneTitle";

export const metadata: Metadata = {
  title: "تبارنامهٔ شاهنامه",
  description: "چه کسی با چه کسی پیوند بست و فرزندشان که شد: خاندان‌های شاهنامه از کیومرث تا اسکندر، با بیت گواه برای هر پیوند.",
};

const faNum = (n: number) => n.toLocaleString("fa-IR");

export default async function FamilyPage() {
  const [trees, graph] = await Promise.all([familyTrees(), familyGraph()]);
  const layout = layoutFamily(trees, graph.parentsOf, graph.names);
  return (
    <main id="main" className="flex-1">
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-10 pt-36 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <SceneTitle
            level={1}
            eyebrow="خاندان‌ها"
            title="تبارنامهٔ شاهنامه"
            lead="چه کسی با چه کسی پیوند بست و فرزندشان که شد. روی هر نام بزنید تا پدر و مادر، همسر و فرزندانش را ببینید، همراه با بیتی از خود شاهنامه که هر پیوند را می‌گوید."
          />
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-3 py-8 sm:px-6">
        <FamilyChart layout={layout} people={graph.people} links={graph.links} cites={graph.cites} />
      </div>

      <details className="group mx-auto max-w-6xl px-6 pb-6 sm:px-10">
        <summary className="cursor-pointer list-none font-display text-xl text-gold hover:text-gold-hi [&::-webkit-details-marker]:hidden">
          <span aria-hidden className="me-2 inline-block transition-transform group-open:-rotate-90">◂</span>
          نمای فهرستی خاندان‌ها
        </summary>
        <div className="mt-6 grid gap-10 lg:grid-cols-2">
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
      </details>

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
