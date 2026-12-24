import Link from "next/link";
import type { Cite } from "@/lib/family";

/** Couplets quoted from the site's own text, linked to where they stand. `stacked` puts each half on its own line, for narrow cards. */
export function Verses({ cite, stacked = false, className = "" }: { cite: Cite; stacked?: boolean; className?: string }) {
  return (
    <blockquote className={`border-s-2 border-gold/50 ps-4 ${className}`}>
      {cite.couplets.map((c) => (
        <p key={c.n} className={`font-poem text-parchment ${stacked ? "mb-2 grid text-[1.2rem] leading-loose" : "beyt grid gap-x-8 leading-loose sm:grid-cols-2"}`}>
          {c.m.map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </p>
      ))}
      <footer className="mt-1 text-caption">
        <Link href={cite.href} className="relative z-10 inline-block py-1 text-gold hover:text-gold-hi">
          {cite.where}
        </Link>
      </footer>
    </blockquote>
  );
}
