import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { sections, type Section } from "@/lib/content";

export type Couplet = { n: number; m: string[]; meaning?: string };
export type Part = { id: number; path: string; title: string; summary: string | null; couplets: Couplet[] };
export type SectionText = { section: Section; poems: Part[] };

const DIR = path.join(process.cwd(), "src", "data", "text");

/** Full text of one Shahnameh section (extracted from Ganjoor by scripts/build_data.py). */
export async function loadSection(slug: string): Promise<SectionText | null> {
  "use cache";
  if (!sections.some((s) => s.slug === slug)) return null;
  const raw = await readFile(path.join(DIR, `${slug}.json`), "utf8");
  return JSON.parse(raw) as SectionText;
}

/** "siavosh/sh3" -> "sh3" */
export const partSlug = (p: Part) => p.path.split("/").pop()!;

/** Ganjoor titles read "بخش ۳ - زادن سیاوش، ..."; split number from heading. */
export function splitTitle(title: string): { num: string | null; heading: string } {
  const m = title.match(/^(بخش\s+[۰-۹\d]+)\s*-\s*(.+)$/);
  return m ? { num: m[1], heading: m[2] } : { num: null, heading: title };
}

/** Ganjoor marks machine-written meanings with this prefix; we show our own label instead. */
export const stripAiPrefix = (s: string) => s.replace(/^هوش مصنوعی:\s*/, "");
