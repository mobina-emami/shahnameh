import "server-only";
import storiesRaw from "@/data/stories.json";
import worldRaw from "@/data/world.json";
import treasuresRaw from "@/data/treasures.json";
import { resolve, type Cite } from "@/lib/family";
import { loadSection, splitTitle, stripAiPrefix } from "@/lib/text";

/**
 * Stories, the mythic world and the treasury. Every entry cites couplets as
 * "section/shN#from-to"; a citation that is not in the text fails the build.
 */
export type Tone = "ink" | "lapis" | "burgundy" | "gold" | "div";
export type Story = {
  slug: string;
  title: string;
  era: "myth" | "heroic" | "historic";
  tone: Tone;
  section: string;
  characters: string[];
  lead: string;
  verse: string;
  /** [part] or [part, highlighted couplets], in reading order. */
  scenes: string[][];
};
export type Entry = {
  id: string;
  name: string;
  owner?: string;
  text: string;
  cites: string[];
  character?: string;
  story?: string;
  /** Picture from another entry that shows this very scene, until it has its own. */
  art?: string;
  /** The character's portrait is a picture of the entry itself (e.g. the Simurgh). */
  portrait?: boolean;
};
export type Group = { id: string; title: string; lead: string; entries: Entry[] };

export const stories = storiesRaw as Story[];
export const world = (worldRaw as { groups: Group[] }).groups;
export const treasures = (treasuresRaw as { groups: Group[] }).groups;
export const storyTitle = (slug: string) => stories.find((s) => s.slug === slug)?.title;

export type Scene = {
  href: string;
  where: string;
  heading: string;
  summary: string | null;
  /** Ganjoor marks machine-written summaries; we pass that on to the reader. */
  aiSummary: boolean;
  couplets: number;
  cite?: Cite;
};

export async function storyScenes(story: Story): Promise<Scene[]> {
  return Promise.all(
    story.scenes.map(async ([path, cite]) => {
      const text = await loadSection(path.split("/")[0]);
      const part = text?.poems.find((p) => p.path === path);
      if (!text || !part) throw new Error(`story ${story.slug}: part not found ${path}`);
      const { num, heading } = splitTitle(part.title);
      return {
        href: `/shahnameh/${path}`,
        where: `${text.section.title}${num ? `، ${num}` : ""}`,
        heading,
        summary: part.summary && stripAiPrefix(part.summary),
        aiSummary: !!part.summary?.startsWith("هوش مصنوعی"),
        couplets: part.couplets.length,
        cite: cite ? await resolve(cite) : undefined,
      };
    }),
  );
}

export type ResolvedEntry = Omit<Entry, "cites"> & { cites: Cite[] };
export type ResolvedGroup = Omit<Group, "entries"> & { entries: ResolvedEntry[] };

export async function resolveGroups(groups: Group[]): Promise<ResolvedGroup[]> {
  return Promise.all(
    groups.map(async (g) => ({
      ...g,
      entries: await Promise.all(g.entries.map(async (e) => ({ ...e, cites: await Promise.all(e.cites.map(resolve)) }))),
    })),
  );
}
