import portraits from "@/data/portraits.json";
import { SpeedLines } from "@/components/fx/SpeedLines";
import { asset } from "@/lib/backend";

const P = portraits as Record<string, { width: number; height: number; hi: boolean }>;

export const hasPortrait = (slug: string) => slug in P;

/**
 * A character's illustration in a manga panel: heavy ink border, a cut
 * corner, and focus lines that burst on hover. Plain <img> with srcset;
 * the files are pre-sized by scripts/build_portraits.mjs.
 */
export function Portrait({ slug, name, size = "card", priority = false }: { slug: string; name: string; size?: "card" | "hero"; priority?: boolean }) {
  const p = P[slug];
  if (!p) return null;
  return (
    <figure
      className={`group/portrait relative isolate overflow-hidden bg-parchment ring-4 ring-ink ${size === "hero" ? "shadow-[10px_10px_0_0_var(--color-burgundy)]" : ""}`}
      style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 2.5rem), calc(100% - 2.5rem) 100%, 0 100%)" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(`/characters/${slug}-640.webp`)}
        srcSet={p.hi ? `${asset(`/characters/${slug}-640.webp`)} 640w, ${asset(`/characters/${slug}-1120.webp`)} 1120w` : undefined}
        sizes={size === "hero" ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"}
        width={p.width}
        height={p.height}
        alt={`تصویر ${name} به سبک مانگا`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="block aspect-[4/5] h-auto w-full object-cover object-top transition-transform duration-[var(--dur-scene)] ease-[var(--ease-brush)] group-hover/portrait:scale-[1.04]"
      />
      <SpeedLines
        seed={slug.length * 13}
        count={80}
        focus={0.45}
        className="pointer-events-none absolute inset-0 h-full w-full text-ink/50 opacity-0 mix-blend-multiply transition-opacity duration-[var(--dur-base)] group-hover/portrait:opacity-100"
      />
    </figure>
  );
}
