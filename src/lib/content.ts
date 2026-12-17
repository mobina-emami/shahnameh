import sectionsJson from "@/data/sections.json";
import tracksJson from "@/data/tracks.json";

export type Era = "prologue" | "myth" | "heroic" | "historic";

export type Section = {
  order: number;
  ganjoorId: number;
  title: string;
  slug: string;
  url: string;
  era: Era;
  parts: number;
  couplets: number;
};

export type Track = {
  id: string;
  cd: number;
  track: number;
  file: string;
  seconds: number | null;
  bytes: number;
};

export const sections = sectionsJson as Section[];
export const tracks = tracksJson as Track[];

export const ERAS: { id: Exclude<Era, "prologue">; name: string; tagline: string; tone: string }[] = [
  { id: "myth", name: "دوران اسطوره‌ای", tagline: "از کیومرث تا فریدون: نخستین شاهان، آتش، دیوان و ضحاک.", tone: "lapis" },
  { id: "heroic", name: "دوران پهلوانی", tagline: "از منوچهر تا مرگ رستم: زال و سیمرغ، سهراب، سیاوش، اسفندیار.", tone: "burgundy" },
  { id: "historic", name: "دوران تاریخی", tagline: "از بهمن تا یزدگرد: اسکندر، اشکانیان و ساسانیان.", tone: "gold" },
];

export function sectionsOf(era: Era) {
  return sections.filter((s) => s.era === era);
}

export const totals = {
  sections: sections.length,
  couplets: sections.reduce((n, s) => n + s.couplets, 0),
  tracks: tracks.length,
  cds: new Set(tracks.map((t) => t.cd)).size,
  seconds: tracks.reduce((n, t) => n + (t.seconds ?? 0), 0),
};

const fa = new Intl.NumberFormat("fa-IR");
export const faNum = (n: number) => fa.format(n);

export function faDuration(seconds: number | null) {
  if (seconds == null) return "—";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${faNum(m)}:${fa.format(s).padStart(2, "۰")}`;
}
