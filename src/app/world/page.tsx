import type { Metadata } from "next";
import { resolveGroups, world } from "@/lib/codex";
import { Codex } from "@/components/codex/Codex";
import { SceneTitle } from "@/components/ui/SceneTitle";

export const metadata: Metadata = {
  title: "جهان اسطوره",
  description: "دیوها و سیمرغ، کوه‌ها و دژها، و آغاز آتش و نوروز؛ هرکدام با بیتی از خود شاهنامه.",
};

export default async function Page() {
  const groups = await resolveGroups(world);
  return (
    <main id="main" className="flex-1">
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-14 pt-36 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <SceneTitle level={1} eyebrow="موجودات، جاها و آغازها" title="جهان اسطوره" lead="دیوها و سیمرغ، کوه‌ها و دژها، و آغاز آتش و نوروز؛ هرکدام با بیتی از خود شاهنامه." />
        </div>
      </section>
      <Codex groups={groups} art="being" />
      <p className="mx-auto max-w-6xl px-6 pb-16 text-caption leading-relaxed text-stone sm:px-10">
        شرح‌های کوتاه از روی همان بیت‌ها نوشته شده‌اند. این فهرست گزیده است و همهٔ موجودات و جاهای شاهنامه را در بر ندارد.
      </p>
    </main>
  );
}
