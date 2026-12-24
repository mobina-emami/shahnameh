/** Types and link mapping for the semantic search backend (proxied at /rag). */

export type Verse = { text: string; story?: string; section?: string; n: number; link: string; meaning?: string; heard?: string };

export type Source = {
  rank: number;
  score: number;
  kind: string; // speech | text | visual | voice
  tier: string; // high | mid | low
  title: string;
  url: string;
  link: string;
  time: string;
  snippet: string;
  full?: string;
  place?: string;
  verses?: Verse[];
  /** Names found in this chunk by GLiNER2, grouped by kind (people, places…). */
  entities?: { name: string; names: string[] }[];
};

export type Summary = { found?: number; reranked?: number; auto?: boolean; terms?: string[] };

export type StreamEvent =
  | { type: "stage"; text: string }
  | { type: "sources"; sources: Source[]; summary?: Summary }
  | { type: "token"; text: string }
  | { type: "replace"; text: string }
  | { type: "clean"; items: Record<string, string> }
  | { type: "error"; text: string }
  | AutoEvent
  | { type: "done" };

/** Automatic name filter the RAG applied from the question (GLiNER2), and its query-expansion decision. */
export type AutoEvent = {
  type: "auto";
  applied: boolean;
  expand: boolean;
  expand_reason: string;
  entities?: { name: string; label: string; count: number; via: string; used?: boolean }[];
  match?: "all" | "some" | "any" | "none";
  count?: number;
  note?: string;
  seconds?: number | null;
  sources?: { source: string; title: string; type: string; count: number }[];
};

const GANJOOR = /^https?:\/\/(?:www\.)?ganjoor\.net\/ferdousi\/shahname\/([^#?]+?)\/?(?:#bn(\d+))?$/;

/** Ganjoor Shahnameh URL -> this site's own reading page (with verse anchor). */
export function internalVerseLink(url: string): string | null {
  const m = url.match(GANJOOR);
  if (!m) return null;
  return `/shahnameh/${m[1]}${m[2] ? `#b${m[2]}` : ""}`;
}

/** A narration chunk: which CD/track and where in it. */
export function audioRef(src: Source): { id: string; cd: number; track: number; start: number } | null {
  const m = src.url.match(/CD (\d+) - Track (\d+)\.mp3/i);
  if (!m) return null;
  const t = src.link.match(/#t=(\d+)/);
  const cd = Number(m[1]);
  const track = Number(m[2]);
  return { id: `cd${String(cd).padStart(2, "0")}-t${track}`, cd, track, start: t ? Number(t[1]) : 0 };
}

export const TIER: Record<string, string> = { high: "کاملاً مرتبط", mid: "مرتبط", low: "شاید مرتبط" };
