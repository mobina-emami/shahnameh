import type { ReactNode } from "react";
import { Reveal } from "@/components/fx/Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  level?: 1 | 2;
  className?: string;
};

/** Section opener: small gold eyebrow, display title, optional lead; brush-revealed. */
export function SceneTitle({ eyebrow, title, lead, id, level = 2, className = "" }: Props) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="text-caption text-gold">{eyebrow}</p>}
      <H id={id} className={`mt-2 font-display leading-tight text-parchment ${level === 1 ? "text-h1" : "text-h2"}`}>
        {title}
      </H>
      {lead && <p className="mt-4 text-lead leading-relaxed text-parchment/75">{lead}</p>}
    </Reveal>
  );
}
