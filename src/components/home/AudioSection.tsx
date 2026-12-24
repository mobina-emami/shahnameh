import { tracks, totals, faNum, faDuration } from "@/lib/content";
import { Reveal } from "@/components/fx/Reveal";
import { TalkShelf } from "@/components/audio/TalkShelf";
import summaries from "@/data/talk_summaries.json";

/** The 16 CDs of Dr. Mahjoub's narration as a shelf of gold discs. */
export function AudioSection() {
  const talks = [...tracks]
    .sort((a, b) => a.cd - b.cd || a.track - b.track)
    .map((t) => ({
      id: t.id,
      cd: t.cd,
      track: t.track,
      duration: faDuration(t.seconds),
      summary: (summaries as Record<string, string>)[t.id] ?? "",
    }));
  const hours = Math.floor(totals.seconds / 3600);
  const minutes = Math.round((totals.seconds % 3600) / 60);

  return (
    <section id="audio" className="relative scroll-mt-20 border-y border-gold/15 bg-charcoal/40" aria-labelledby="audio-title">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 sm:px-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="text-caption text-gold">گفتارها</p>
          <h2 id="audio-title" className="mt-2 font-display text-h2 text-parchment">شاهنامه به روایت محجوب</h2>
          <p className="mt-4 text-lead leading-relaxed text-parchment/75">
            گفتارهای دکتر محمدجعفر محجوب دربارهٔ شاهنامه، در {faNum(totals.cds)} لوح فشرده و {faNum(totals.tracks)} قطعه.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-gold/25 pt-6">
            <div>
              <dt className="text-caption text-stone">لوح</dt>
              <dd className="font-display text-h2 text-gold">{faNum(totals.cds)}</dd>
            </div>
            <div>
              <dt className="text-caption text-stone">قطعه</dt>
              <dd className="font-display text-h2 text-gold">{faNum(totals.tracks)}</dd>
            </div>
            <div>
              <dt className="text-caption text-stone">زمان</dt>
              <dd className="font-display text-h2 text-gold">
                {faNum(hours)}<span className="text-h3">:{faNum(minutes).padStart(2, "۰")}</span>
              </dd>
            </div>
          </dl>
          <p className="mt-8 text-caption leading-6 text-stone">
            روی هر قطعه بزنید تا پخش شود؛ زیرنویس همراه صدا می‌آید. زیرنویس‌ها و چکیده‌ها ماشینی‌اند و شاید لغزش داشته باشند.
          </p>
        </Reveal>

        <div className="min-w-0">
          <TalkShelf talks={talks} />
        </div>
      </div>
    </section>
  );
}
