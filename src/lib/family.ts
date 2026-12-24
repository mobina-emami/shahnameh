import "server-only";
import data from "@/data/family.json";
import { loadSection, splitTitle } from "@/lib/text";

/**
 * Family trees of the Shahnameh. Every marriage and parent link in
 * src/data/family.json cites the couplets that state it; this module turns
 * those citations into the couplet text and builds one tree per lineage.
 */
type Person = { name: string; slug?: string; note?: string; unnamed?: boolean };
type RawLink = { type: "parent" | "spouse"; a: string; b: string; cite: string; label?: string };
type RawTree = { id: string; title: string; roots: string[]; blurb?: string };

const people = data.people as Record<string, Person>;
const links = data.links as RawLink[];
const trees = data.trees as RawTree[];

export type Cite = {
  href: string;
  where: string;
  couplets: { n: number; m: string[] }[];
};
export type Rel = { cite: Cite; label?: string };
export type Ref = { id: string; person: Person; anchor: string };
export type FChild = { rel: Rel; node?: FNode; ref?: Ref };
export type FSpouse = { id: string; person: Person; rel: Rel; ref?: Ref; children: FChild[] };
export type FNode = { id: string; person: Person; anchor: string; spouses: FSpouse[]; children: FChild[] };
export type FTree = { id: string; title: string; blurb?: string; roots: FNode[] };

export async function resolve(cite: string): Promise<Cite> {
  const m = cite.match(/^(\w+)\/(sh\d+)#(\d+)(?:-(\d+))?$/);
  if (!m) throw new Error(`bad citation ${cite}`);
  const [, slug, part, from, to] = m;
  const text = await loadSection(slug);
  const poem = text?.poems.find((p) => p.path === `${slug}/${part}`);
  const couplets = poem?.couplets.filter((c) => c.n >= +from && c.n <= +(to ?? from)) ?? [];
  if (!text || !poem || couplets.length === 0) throw new Error(`citation not found ${cite}`);
  const { num, heading } = splitTitle(poem.title);
  return {
    href: `/shahnameh/${slug}/${part}#b${from}`,
    where: `${text.section.title}، ${num ?? heading}`,
    couplets: couplets.map((c) => ({ n: c.n, m: c.m })),
  };
}

export async function familyTrees(): Promise<FTree[]> {
  const cites = new Map<string, Cite>();
  await Promise.all([...new Set(links.map((l) => l.cite))].map(async (c) => cites.set(c, await resolve(c))));
  const rel = (l: RawLink): Rel => ({ cite: cites.get(l.cite)!, label: l.label });

  // Where each person is first drawn in full; later mentions link back there.
  const home = new Map<string, string>();
  const ref = (id: string): Ref => ({ id, person: people[id], anchor: home.get(id)! });

  const build = (id: string, tree: string): FNode => {
    const anchor = `${tree}-${id}`;
    home.set(id, anchor);
    const kids = links.filter((l) => l.type === "parent" && l.a === id);
    const child = (l: RawLink): FChild =>
      home.has(l.b) ? { rel: rel(l), ref: ref(l.b) } : { rel: rel(l), node: build(l.b, tree) };

    const shared = new Set<string>();
    const spouses = links
      .filter((l) => l.type === "spouse" && (l.a === id || l.b === id))
      .map((l) => {
        const other = l.a === id ? l.b : l.a;
        const together = kids.filter((k) => links.some((p) => p.type === "parent" && p.a === other && p.b === k.b));
        together.forEach((k) => shared.add(k.b));
        return { other, l, together };
      })
      .map(({ other, l, together }) => ({
        id: other,
        person: people[other],
        rel: rel(l),
        ref: home.has(other) ? ref(other) : undefined,
        children: together.map(child),
      }));
    const children = kids.filter((k) => !shared.has(k.b)).map(child);
    return { id, person: people[id], anchor, spouses, children };
  };

  return trees.map((t) => ({ id: t.id, title: t.title, blurb: t.blurb, roots: t.roots.map((r) => build(r, t.id)) }));
}

export const familyCounts = {
  people: Object.keys(people).length,
  marriages: links.filter((l) => l.type === "spouse").length,
  parents: links.filter((l) => l.type === "parent").length,
};

export type FamilyPerson = Person;
export type FamilyLink = RawLink;

/** Everyone, every link and every cited passage, for the chart's detail panel. */
export async function familyGraph() {
  const cites: Record<string, Cite> = {};
  await Promise.all([...new Set(links.map((l) => l.cite))].map(async (c) => (cites[c] = await resolve(c))));
  const parentsOf: Record<string, string[]> = {};
  for (const l of links) if (l.type === "parent") (parentsOf[l.b] ??= []).push(l.a);
  const names = Object.fromEntries(Object.entries(people).map(([k, p]) => [k, p.name]));
  return { people, links, cites, parentsOf, names };
}
