import art from "@/data/scene_art.json";
import { asset } from "@/lib/backend";

const A = art as Record<string, { width: number; height: number }>;

/** `name` is "<group>-<id>", e.g. "story-sohrab"; files come from scripts/build_scene_art.mjs. */
export const hasArt = (name: string) => name in A;

/** One illustration at its own proportions, in the same ink border and cut corner as the portraits. */
export function SceneArt({ name, alt, sizes, priority = false, zoom = false }: { name: string; alt: string; sizes: string; priority?: boolean; zoom?: boolean }) {
  const a = A[name];
  if (!a) return null;
  const full = asset(`/art/${name}-1120.webp`);
  const small = asset(`/art/${name}-640.webp`);
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={small}
      srcSet={`${small} 640w, ${full} 1120w`}
      sizes={sizes}
      width={a.width}
      height={a.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className="block h-auto w-full transition-transform duration-[var(--dur-scene)] ease-[var(--ease-brush)] group-hover/art:scale-[1.04]"
    />
  );
  return (
    <figure
      className="group/art overflow-hidden bg-parchment ring-4 ring-ink"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%)" }}
    >
      {zoom ? (
        <a href={full} target="_blank" rel="noopener" title="دیدن در اندازهٔ بزرگ" className="block">
          {img}
        </a>
      ) : (
        img
      )}
    </figure>
  );
}
