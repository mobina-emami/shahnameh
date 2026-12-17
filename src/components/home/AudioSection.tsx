import { tracks, totals, faNum, faDuration } from "@/lib/content";
import { Reveal } from "@/components/fx/Reveal";
import { ManuscriptFrame } from "@/components/ornament/ManuscriptFrame";

/** The 16 CDs of Dr. Mahjoub's narration as a shelf of gold discs. */
export function AudioSection() {
  const cds = Array.from(new Set(tracks.map((t) => t.cd))).sort((a, b) => a - b);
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
            پخش‌کنندهٔ صوتی در مرحلهٔ بعد به همین فایل‌ها وصل می‌شود. فعلاً این فهرست فقط برای دیدن است و دکمهٔ
            پخش ندارد.
          </p>
        </Reveal>

        <ManuscriptFrame>
          <ol className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
            {cds.map((cd, i) => {
              const parts = tracks.filter((t) => t.cd === cd);
              return (
                <Reveal as="li" key={cd} delay={(i % 4) * 70} className="flex items-center gap-3">
                  <svg viewBox="0 0 40 40" className="h-11 w-11 shrink-0 text-gold" aria-hidden="true">
                    <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeOpacity=".7" />
                    <circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeOpacity=".25" />
                    <circle cx="20" cy="20" r="3" fill="currentColor" />
                  </svg>
                  <div className="leading-6">
                    <p className="font-bold text-parchment">لوح {faNum(cd)}</p>
                    <p className="text-caption text-stone">
                      {parts.map((t) => faDuration(t.seconds)).join(" · ")}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </ManuscriptFrame>
      </div>
    </section>
  );
}
