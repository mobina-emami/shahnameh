import Link from "next/link";
import { Reveal } from "@/components/fx/Reveal";
import { Divider } from "@/components/ornament/Divider";

/** Invitation to the site's own semantic search page. */
export function SearchInvite() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28 text-center sm:px-10" aria-labelledby="ask-title">
      <Reveal>
        <Divider className="mx-auto max-w-md" />
        <h2 id="ask-title" className="mt-10 font-display text-h2 text-parchment">از شاهنامه بپرسید</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lead leading-relaxed text-parchment/75">
          جستجوی معنایی در گفتارهای محجوب و بیت‌های شاهنامه، با هوش مصنوعی محلی و بدون اینترنت. هر پاسخ با منبعش
          می‌آید: بیت در متن شاهنامه یا لحظه‌ای از گفتار.
        </p>
        <Link
          href="/search"
          className="mt-10 inline-flex items-center gap-3 px-8 py-3 text-gold ring-1 ring-gold transition-colors hover:bg-gold hover:text-ink"
        >
          پرسیدن
        </Link>
      </Reveal>
    </section>
  );
}
