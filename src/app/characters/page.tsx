import type { Metadata } from "next";
import { characters } from "@/lib/characters";
import { Gallery } from "@/components/characters/Gallery";
import { SpeedLines } from "@/components/fx/SpeedLines";
import { SceneTitle } from "@/components/ui/SceneTitle";

export const metadata: Metadata = {
  title: "پهلوانان و چهره‌های شاهنامه",
  description: "ضحاک، کاوه، فریدون، سیمرغ، زال، رودابه، رستم، سهراب، سیاوش، اسفندیار و دیگران؛ با بیت‌ها و لحظه‌های کلیدی هر کدام از متن شاهنامه.",
};

// Only what the cards show: keeps the full verse and talk lists out of the page payload.
const light = characters.map((c) => ({
  ...c,
  verses: [],
  moments: [],
  top: [],
  sources: { variants: [], talks: { count: c.sources.talks.count, tracks: [] }, book: { count: c.sources.book.count, hits: [] } },
}));

export default function CharactersPage() {
  return (
    <main id="main" className="flex-1">
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-14 pt-36 sm:px-10">
        <SpeedLines seed={77} count={90} focus={0.4} className="absolute inset-0 -z-10 h-full w-full text-gold/10" />
        <div className="mx-auto max-w-6xl">
          <SceneTitle
            level={1}
            eyebrow="گالری شخصیت‌ها"
            title="پهلوانان و چهره‌ها"
            lead="هر نشان را بزنید تا حال‌وهوای آن شخصیت را ببینید؛ روی نام بزنید تا بیت‌ها و لحظه‌های کلیدی‌اش را بخوانید."
          />
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
        <Gallery list={light} />
        <p className="mt-10 max-w-3xl text-caption leading-relaxed text-stone">
          شمار یادکردها فقط شمار آمدن همین نام در متن است. شخصیت‌ها با لقب‌هایشان هم یاد می‌شوند (مثلاً رستم با «تهمتن»)، پس شمار واقعی بیشتر است. نشان‌ها و رنگ‌ها طراحی این سایت‌اند، نه توصیف خود شاهنامه.
        </p>
      </div>
    </main>
  );
}
