import type { Metadata } from "next";
import { SearchClient } from "@/components/search/SearchClient";
import { asset } from "@/lib/backend";
import { ParticleField } from "@/components/fx/ParticleField";

export const metadata: Metadata = {
  title: "از شاهنامه بپرسید",
  description: "جستجوی معنایی در گفتارهای دکتر محمدجعفر محجوب و متن شاهنامه، با پاسخ و منبع.",
};

export default function SearchPage() {
  return (
    <main id="main" className="flex-1">
      <section className="grain relative isolate overflow-hidden border-b border-gold/20 px-6 pb-14 pt-36 sm:px-10">
        <ParticleField mode="dust" density={0.8} className="absolute inset-0 -z-10 h-full w-full" />
        <div className="mx-auto grid max-w-5xl items-end gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-caption text-gold">جستجوی معنایی</p>
            <h1 className="mt-2 font-display text-h1 leading-none text-parchment">از شاهنامه بپرسید</h1>
            <p className="mt-5 max-w-2xl text-lead text-parchment/75">
              پرسش شما معنایی جستجو می‌شود، نه فقط واژه‌به‌واژه، در گفتارهای دکتر محمدجعفر محجوب، کتاب «آفرین فردوسی» و
              متن شاهنامه. هوش مصنوعی محلی پاسخ را فقط از روی منابع یافته‌شده می‌نویسد و هر منبع با امتیاز ارتباطش نشان داده
              می‌شود.
            </p>
          </div>
          <figure className="relative mx-auto w-56 sm:w-64 md:-mb-14 md:w-80">
            <span aria-hidden className="absolute inset-x-6 bottom-6 top-10 -z-10 rounded-full bg-burgundy/40 blur-3xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/people/mahjoub-480.webp")}
              srcSet={`${asset("/people/mahjoub-480.webp")} 480w, ${asset("/people/mahjoub-900.webp")} 900w`}
              sizes="(min-width: 768px) 20rem, 16rem"
              width={1254}
              height={1254}
              alt="چهره‌نگاری دکتر محمدجعفر محجوب"
              fetchPriority="high"
              className="block h-auto w-full drop-shadow-[8px_8px_0_rgba(0,0,0,0.45)]"
            />
            <figcaption className="mt-1 text-center text-caption text-stone">دکتر محمدجعفر محجوب</figcaption>
          </figure>
        </div>
      </section>
      <div className="mx-auto max-w-4xl px-6 py-14 sm:px-10">
        <SearchClient />
      </div>
    </main>
  );
}
