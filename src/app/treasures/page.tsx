import type { Metadata } from "next";
import { resolveGroups, treasures } from "@/lib/codex";
import { Codex } from "@/components/codex/Codex";
import { SceneTitle } from "@/components/ui/SceneTitle";

export const metadata: Metadata = {
  title: "گنجینه",
  description: "درفش کاویانی، جام گیتی‌نمای، ببر بیان و چیزهای دیگری که سرنوشت داستان‌ها به آن‌ها بند است؛ هرکدام با بیت گواه.",
};

export default async function Page() {
  const groups = await resolveGroups(treasures);
  return (
    <main id="main" className="flex-1">
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-14 pt-36 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <SceneTitle level={1} eyebrow="چیزهای نام‌آور" title="گنجینه" lead="درفش کاویانی، جام گیتی‌نمای، ببر بیان و چیزهای دیگری که سرنوشت داستان‌ها به آن‌ها بند است؛ هرکدام با بیت گواه." />
        </div>
      </section>
      <Codex groups={groups} art="treasure" />
      <p className="mx-auto max-w-6xl px-6 pb-16 text-caption leading-relaxed text-stone sm:px-10">
        شرح‌های کوتاه از روی همان بیت‌ها نوشته شده‌اند. این فهرست گزیده است و همهٔ گنج‌ها و رزم‌افزارهای شاهنامه را در بر ندارد.
      </p>
    </main>
  );
}
