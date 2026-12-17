import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Use the denser «جدول» double rule of illuminated pages. */
  illuminated?: boolean;
};

/** Corner piece: a quarter of an eight-pointed khatam star with a lotus bud. */
function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`absolute h-10 w-10 text-gold ${className}`} aria-hidden="true">
      <path d="M2 2h20M2 2v20" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path
        d="M10 10l6 -4l6 4l4 6l-4 6l-6 4l-6 -4l-4 -6z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <path d="M16 10l3 6l-3 6l-3 -6z" fill="currentColor" opacity=".7" />
      <circle cx="16" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}

/**
 * The page frame of a Shahnameh manuscript: ruled «جدول» borders in gold
 * with geometric corner pieces. Original vector drawing, not a copied motif.
 */
export function ManuscriptFrame({ children, className = "", illuminated = false }: Props) {
  return (
    <div className={`relative p-6 sm:p-10 ${className}`}>
      <div className="pointer-events-none absolute inset-2 border border-gold/70" aria-hidden="true" />
      {illuminated && (
        <>
          <div className="pointer-events-none absolute inset-3.5 border border-gold/30" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-[18px] border border-burgundy/60" aria-hidden="true" />
        </>
      )}
      <Corner className="left-0 top-0" />
      <Corner className="right-0 top-0 -scale-x-100" />
      <Corner className="bottom-0 left-0 -scale-y-100" />
      <Corner className="bottom-0 right-0 -scale-100" />
      <div className="relative">{children}</div>
    </div>
  );
}
