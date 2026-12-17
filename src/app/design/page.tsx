import type { Metadata } from "next";
import Link from "next/link";
import { ParticleField } from "@/components/fx/ParticleField";
import { SpeedLines } from "@/components/fx/SpeedLines";
import { ImpactWord } from "@/components/fx/ImpactWord";
import { ManuscriptFrame } from "@/components/ornament/ManuscriptFrame";
import { Divider } from "@/components/ornament/Divider";
import { MoodSigils } from "@/components/fx/MoodSigils";
import { Button } from "@/components/ui/Button";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { ActionLabel } from "@/components/ui/ActionLabel";
import { SceneTitle } from "@/components/ui/SceneTitle";

export const metadata: Metadata = {
  title: "زبان بصری «جوهر و زر»",
  description: "سامانهٔ طراحی سایت شاهنامه: رنگ، حروف، حرکت و اجزای مشترک.",
  robots: { index: false },
};

const SWATCHES = [
  { name: "مرکب", token: "ink", hex: "#11100F", use: "زمینهٔ اصلی؛ شب و سایه" },
  { name: "زغال", token: "charcoal", hex: "#24211F", use: "پنل‌ها و لایهٔ دوم" },
  { name: "کاغذ کهنه", token: "parchment", hex: "#E8DCC1", use: "متن و صفحه‌های روایت" },
  { name: "زر", token: "gold", hex: "#C6A15B", use: "جدول، تذهیب، کنش اصلی" },
  { name: "لاکی", token: "burgundy", hex: "#651D2A", use: "خون، پادشاهی، هشدار" },
  { name: "سنگ", token: "stone", hex: "#77716A", use: "متن کم‌اهمیت" },
  { name: "لاجورد", token: "lapis", hex: "#1F3A5F", use: "آسمان نگارگری؛ فقط تأکید" },
  { name: "آذر", token: "fire", hex: "#D9622B", use: "فقط لحظه‌های آتش" },
  { name: "دیو", token: "div", hex: "#2E3B2A", use: "فقط صحنه‌های دیو" },
];

const MOTION = [
  { name: "instant", ms: 90, use: "فلش قاب ضربه" },
  { name: "quick", ms: 180, use: "هاور و فشردن" },
  { name: "base", ms: 320, use: "آشکار شدن اجزا" },
  { name: "scene", ms: 900, use: "گذار میان فصل‌ها" },
];

export default function DesignPage() {
  return (
    <main id="main" className="flex-1">
      {/* ── Opening ── */}
      <section className="grain relative isolate flex min-h-[88vh] items-end overflow-hidden bg-ink px-6 pb-16 sm:px-12">
        <SpeedLines className="absolute inset-0 -z-10 h-full w-full text-charcoal" focus={0.45} count={120} />
        <ParticleField mode="feathers" className="absolute inset-0 -z-10 h-full w-full" />
        <div className="max-w-4xl">
          <p className="mb-4 text-caption tracking-wide text-gold">فاز ۲ · زبان بصری</p>
          <h1 className="font-display text-h1 leading-[1.05] text-parchment">
            جوهر و <span className="text-gold">زر</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lead leading-relaxed text-parchment/80">
            ترکیب سه جهان: قاب‌بندی و ضرب‌آهنگ مانگا، جدول و تذهیب نسخه‌های خطی شاهنامه، و نظم
            طراحی امروز. همه‌چیز با جوهر سیاه کشیده می‌شود و زر فقط جایی می‌نشیند که معنا دارد.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-28 px-6 py-24 sm:px-12">
        {/* ── Three worlds ── */}
        <section aria-labelledby="worlds" className="grid gap-10 md:grid-cols-3">
          <h2 id="worlds" className="sr-only">سه جهان</h2>
          {[
            ["مانگا", "قاب ضربه، خطوط تمرکز، ورود سینمایی شخصیت، سکوت پیش از نبرد. کم و به‌جا."],
            ["نسخهٔ خطی", "جدول‌کشی زرین، ستون‌بندی بیت‌ها، کتیبهٔ عنوان، نقش هندسی. نه «شرقی» کلی؛ ایرانی و دقیق."],
            ["طراحی امروز", "ترکیب نامتقارن، فاصله‌گذاری سخاوتمند، سلسله‌مراتب روشن، دسترس‌پذیری."],
          ].map(([t, d], i) => (
            <article key={t} className="border-t border-gold/40 pt-6">
              <span className="font-display text-h3 text-gold/40">{["۱", "۲", "۳"][i]}</span>
              <h3 className="mt-2 font-display text-h3 text-parchment">{t}</h3>
              <p className="mt-3 text-parchment/70">{d}</p>
            </article>
          ))}
        </section>

        <Divider />

        {/* ── Colour ── */}
        <section aria-labelledby="colour">
          <h2 id="colour" className="font-display text-h2 text-parchment">رنگ</h2>
          <p className="mt-3 max-w-2xl text-parchment/70">
            شش رنگ پایه و سه رنگ صحنه. رنگ‌های صحنه فقط در داستان خودشان ظاهر می‌شوند تا هر فصل هویت
            خودش را داشته باشد.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-px bg-gold/20 sm:grid-cols-3 lg:grid-cols-9">
            {SWATCHES.map((s) => (
              <li key={s.token} className="bg-ink">
                <div className="h-28" style={{ background: s.hex }} />
                <div className="p-3">
                  <p className="font-bold text-parchment">{s.name}</p>
                  <p className="font-mono text-caption text-stone" dir="ltr">{s.hex}</p>
                  <p className="mt-1 text-caption leading-6 text-parchment/60">{s.use}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Type ── */}
        <section aria-labelledby="type" className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="type" className="font-display text-h2 text-parchment">حروف</h2>
            <dl className="mt-6 space-y-4 text-parchment/75">
              <div><dt className="text-gold">نمایشی · لاله‌زار</dt><dd>تیترها و کلمه‌های ضربه</dd></div>
              <div><dt className="text-gold">متن · وزیرمتن</dt><dd>همهٔ رابط و متن روایت</dd></div>
              <div><dt className="text-gold">شعر · نستعلیق</dt><dd>فقط برای بیت‌ها</dd></div>
            </dl>
            <p className="mt-6 text-caption leading-6 text-stone">
              تنها نستعلیق رایگانِ Google Fonts (Noto Nastaliq Urdu) حال‌وهوای اردو دارد. اگر نستعلیق
              ایرانی با مجوز آزاد پیدا کنید، فقط یک توکن عوض می‌شود.
            </p>
          </div>
          <ManuscriptFrame illuminated className="bg-charcoal/60">
            <p className="font-display text-h1 leading-none text-gold">رستم</p>
            <p className="mt-4 text-lead text-parchment">
              پهلوانِ سیستان، پسر زال. متن روایت با وزیرمتن، با فاصلهٔ سطر گشاده برای خواندن طولانی.
            </p>
            <figure className="mt-8">
              <blockquote className="beyt text-[1.35rem] text-parchment">
                <span>به نام خداوندِ جان و خرد</span>
                <span>کز این برتر، اندیشه، بر نگذرد</span>
              </blockquote>
              <figcaption className="mt-2 text-center text-caption text-stone">
                فردوسی، شاهنامه، آغاز کتاب، بیت ۱ —{" "}
                <Link className="underline decoration-gold/50 hover:text-gold" href="/shahnameh/aghaz/sh1#b1">
                  متن کامل
                </Link>
              </figcaption>
            </figure>
          </ManuscriptFrame>
        </section>

        <Divider />

        {/* ── Impact ── */}
        <section aria-labelledby="impact">
          <h2 id="impact" className="font-display text-h2 text-parchment">قاب ضربه</h2>
          <p className="mt-3 max-w-2xl text-parchment/70">
            کلمه‌های صوتی فقط در اوج نبرد می‌آیند، هر داستان حداکثر یکی یا دو بار. با کلیک یا Enter
            اجرا می‌شوند و اگر «کاهش حرکت» در سیستم روشن باشد، ساکن می‌مانند.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <ImpactWord word="ضرب!" />
            <ImpactWord word="نبرد!" tone="burgundy" />
            <ImpactWord word="غرّش!" tone="fire" />
          </div>
        </section>

        {/* ── Atmospheres ── */}
        <section aria-labelledby="atmos">
          <h2 id="atmos" className="font-display text-h2 text-parchment">فضاسازی صحنه</h2>
          <p className="mt-3 max-w-2xl text-parchment/70">
            هر داستان جوّ خودش را دارد و روی Canvas کشیده می‌شود. وقتی از دید خارج شود متوقف می‌شود.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {([
              ["feathers", "پر سیمرغ", "bg-lapis/40"],
              ["embers", "اخگر و آتش", "bg-burgundy/40"],
              ["dust", "غبار زرین", "bg-div/60"],
            ] as const).map(([mode, label, bg]) => (
              <figure key={mode} className={`relative h-72 overflow-hidden ${bg}`}>
                <ParticleField mode={mode} density={1.6} className="absolute inset-0 h-full w-full" />
                <figcaption className="absolute bottom-4 start-4 font-display text-h3 text-parchment">{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── Motion tokens ── */}
        <section aria-labelledby="motion" className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 id="motion" className="font-display text-h2 text-parchment">حرکت</h2>
            <p className="mt-3 text-parchment/70">
              سه منحنی: «قلم» برای آشکار شدن (آرام می‌نشیند)، «ضربه» برای پیش از برخورد (کُند شروع، تند
              پایان)، «پَر» برای چیزهای معلق.
            </p>
          </div>
          <table className="w-full text-start">
            <thead className="text-caption text-stone">
              <tr><th className="pb-2 text-start font-normal">توکن</th><th className="pb-2 text-start font-normal">زمان</th><th className="pb-2 text-start font-normal">کاربرد</th></tr>
            </thead>
            <tbody>
              {MOTION.map((m) => (
                <tr key={m.name} className="border-t border-gold/20">
                  <td className="py-3 font-mono text-gold" dir="ltr">{m.name}</td>
                  <td className="py-3">{m.ms.toLocaleString("fa-IR")} میلی‌ثانیه</td>
                  <td className="py-3 text-parchment/70">{m.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <Divider />

        {/* ── Interaction system ── */}
        <section aria-labelledby="interact" className="space-y-14">
          <SceneTitle
            id="interact"
            title="سیستم تعامل"
            lead="هر شخصیت قاعدهٔ حرکت خودش را دارد. جلوه‌ها با کلیک یا Enter اجرا می‌شوند، نه خودبه‌خود، و با «کاهش حرکت» خاموش می‌مانند."
          />
          <div>
            <h3 className="mb-5 font-display text-h3 text-parchment">فضای صحنه</h3>
            <MoodSigils />
          </div>
          <div>
            <h3 className="mb-5 font-display text-h3 text-parchment">دکمه‌ها</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button>ساده</Button>
              <Button effect="clash">با برخورد شمشیر</Button>
              <Button effect="impact" variant="ghost">با ضربهٔ سنگین</Button>
              <Button effect="glow" variant="ghost">با درخشش پر</Button>
            </div>
            <p className="mt-3 text-caption text-stone">همه هنگام فشردن له می‌شوند و با فنر برمی‌گردند. جلوه فقط برای لحظه‌های داستان است، نه کارهای عادی.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <MangaPanel tone="burgundy" cut="top-left" seed={11}>
              <ActionLabel>نبرد</ActionLabel>
              <p className="mt-4 font-display text-h3 text-parchment">پنل مانگا</p>
              <p className="mt-2 text-parchment/70">گوشهٔ بریده، قاب زر، خطوط تمرکز هنگام هاور.</p>
            </MangaPanel>
            <MangaPanel tone="lapis" seed={12}>
              <ActionLabel tone="gold">گذر</ActionLabel>
              <p className="mt-4 font-display text-h3 text-parchment">برچسب صحنه</p>
              <p className="mt-2 text-parchment/70">مهر کوچک در گوشهٔ پنل؛ فقط واژه، بی‌صدا.</p>
            </MangaPanel>
            <MangaPanel tone="div" cut="bottom-left" seed={13}>
              <ActionLabel tone="fire">آتش</ActionLabel>
              <p className="mt-4 font-display text-h3 text-parchment">رنگ صحنه</p>
              <p className="mt-2 text-parchment/70">هر داستان فقط رنگ صحنهٔ خودش را دارد.</p>
            </MangaPanel>
          </div>
        </section>

        <Divider />

        {/* ── Illustration direction ── */}
        <section aria-labelledby="illus" className="max-w-3xl">
          <h2 id="illus" className="font-display text-h2 text-parchment">تصویرسازی</h2>
          <p className="mt-4 text-parchment/75">
            همهٔ تصویرها وکتور و اصیل‌اند: سیلوئت با جوهر یکدست، جزئیات زره و پوشاک با خط زر، و
            بافت کاغذ. هر شخصیت یک «نشانه» دارد که در همهٔ صفحه‌ها ثابت می‌ماند (مثلاً ببر بیان و رخش
            برای رستم) و این نشانه‌ها در «کتاب شخصیت‌ها» از روی متن شاهنامه ثبت می‌شوند، نه از
            حدس. مدل تولید تصویر روی این سیستم نداریم. هر جا بعداً نقاشی سفارشی برسد، جایگزین
            سیلوئت می‌شود بی‌آنکه چیدمان عوض شود.
          </p>
        </section>
      </div>
    </main>
  );
}
