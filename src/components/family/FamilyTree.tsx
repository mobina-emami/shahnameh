import Link from "next/link";
import type { FChild, FNode, FSpouse, Ref, Rel } from "@/lib/family";

const faNum = (n: number) => n.toLocaleString("fa-IR", { useGrouping: false });

/** The couplets that state a link, folded behind a small «بیت» toggle. */
function Proof({ rel, kind }: { rel: Rel; kind: string }) {
  const { cite, label } = rel;
  return (
    <details className="group/proof open:basis-full">
      <summary
        className="inline-flex cursor-pointer list-none items-center gap-1 rounded-full border border-gold/25 px-2 py-0.5 text-[0.7rem] text-gold/80 hover:border-gold/60 hover:text-gold [&::-webkit-details-marker]:hidden"
        aria-label={`بیت گواه: ${kind}`}
      >
        بیت
        <span aria-hidden className="transition-transform group-open/proof:rotate-180">▾</span>
      </summary>
      <div className="mt-2 w-full max-w-md rounded-control border border-gold/20 bg-charcoal/95 p-3 shadow-lg">
        {label && <p className="mb-1 text-caption text-gold/80">{label}</p>}
        <ul className="space-y-1 font-[family-name:var(--font-poem)] text-[1rem] leading-9 text-parchment">
          {cite.couplets.map((c) => (
            <li key={c.n} className="flex flex-wrap gap-x-6">
              {c.m.map((h, i) => <span key={i}>{h}</span>)}
            </li>
          ))}
        </ul>
        <Link href={cite.href} className="mt-2 inline-block text-caption text-stone hover:text-gold">
          {cite.where}، بیت {faNum(cite.couplets[0].n)} ←
        </Link>
      </div>
    </details>
  );
}

function Name({ id, person, anchor }: { id: string; person: FNode["person"]; anchor?: string }) {
  const cls = person.unnamed ? "text-parchment/80 italic" : "text-parchment";
  return (
    <span id={anchor} className="scroll-mt-28">
      {person.slug ? (
        <Link href={`/characters/${person.slug}`} className={`${cls} font-display text-lg underline decoration-gold/40 underline-offset-4 hover:text-gold`}>
          {person.name}
        </Link>
      ) : (
        <span className={`${cls} font-display text-lg`} data-id={id}>{person.name}</span>
      )}
      {person.note && <span className="ms-2 text-caption text-stone">({person.note})</span>}
    </span>
  );
}

function RefChip({ r }: { r: Ref }) {
  return (
    <a href={`#${r.anchor}`} className="text-parchment/90 underline decoration-dotted decoration-gold/50 underline-offset-4 hover:text-gold">
      {r.person.name}
      <span className="ms-1 text-caption text-stone">(در جای دیگر این تبارنامه)</span>
    </a>
  );
}

function Children({ list }: { list: FChild[] }) {
  if (!list.length) return null;
  return (
    <ul className="ms-1 mt-2 space-y-2 border-s border-gold/25 ps-3 sm:ms-3 sm:ps-5">
      {list.map((c, i) => (
        <li key={i} className="relative before:absolute before:-start-3 before:top-[1.15rem] before:h-px before:w-2 sm:before:-start-5 sm:before:w-4 before:bg-gold/25">
          {c.node ? <Person node={c.node} proof={c.rel} /> : (
            <div className="flex flex-wrap items-center gap-2 py-1">
              <RefChip r={c.ref!} />
              <Proof rel={c.rel} kind="فرزند" />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function Spouse({ s, of }: { s: FSpouse; of: string }) {
  return (
    <div className="mt-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-gold" aria-label="همسر">⚭</span>
        {s.ref ? <RefChip r={s.ref} /> : <Name id={s.id} person={s.person} />}
        <Proof rel={s.rel} kind={`پیوند ${of} و ${s.person.name}`} />
      </div>
      <Children list={s.children} />
    </div>
  );
}

export function Person({ node, proof }: { node: FNode; proof?: Rel }) {
  return (
    <div className="py-1">
      <div className="flex flex-wrap items-center gap-2">
        <Name id={node.id} person={node.person} anchor={node.anchor} />
        {proof && <Proof rel={proof} kind={`فرزندی ${node.person.name}`} />}
      </div>
      <div className="ms-1">
        {node.spouses.map((s) => <Spouse key={s.id} s={s} of={node.person.name} />)}
        <Children list={node.children} />
      </div>
    </div>
  );
}
