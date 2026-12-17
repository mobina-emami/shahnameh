import data from "@/data/characters.json";
import sourcesJson from "@/data/character_sources.json";
import type { Mood } from "./mood";
import type { ButtonEffect } from "@/components/ui/Button";

/**
 * Character bible. Counts, verses and key moments come from the text
 * (scripts/build_characters.py). The role line is a one-sentence summary of
 * the key moments listed with it; the rest (colour, emblem, motion) is the
 * site's design, not a claim about the poem.
 */
export type CharacterData = {
  slug: string;
  name: string;
  mentions: number;
  sectionsCount: number;
  first: string;
  top: { slug: string; count: number }[];
  verses: { path: string; part: string; n: number; m: string[] }[];
  moments: { path: string; section: string; title: string }[];
};

export type Bible = {
  /** One line, drawn only from the key moments' titles. */
  role: string;
  era: "myth" | "heroic";
  tone: "ink" | "lapis" | "burgundy" | "gold" | "div";
  /** Colour of the emblem and accents. */
  accent: string;
  /** Atmosphere on the character's page and when their sigil is played. */
  mood: Mood;
  /** Drawn reaction when the sigil is pressed. */
  effect: ButtonEffect | "focus";
  /** How this character moves on screen: the rule the animation follows. */
  motion: string;
};

const BIBLE: Record<string, Bible> = {
  zahhak: {
    role: "شاه ستمگری که بر دوشش مار رویید و مارها را با مغز جوانان سیر می‌کرد، تا فریدون او را به بند کشید.",
    era: "myth", tone: "div", accent: "#8fa37a", mood: "zahhak", effect: "focus",
    motion: "کند و سنگین؛ نور از صفحه کم می‌شود، هیچ جلوهٔ شاد یا درخششی ندارد.",
  },
  kaveh: {
    role: "آهنگری که درفش کاویانی را برافراشت و مردم را در برابر ضحاک به پای فریدون آورد.",
    era: "myth", tone: "burgundy", accent: "#d9622b", mood: "none", effect: "impact",
    motion: "ضربهٔ پتک: یک تکان کوتاه و محکم، بعد سکون. درفش آرام موج برمی‌دارد.",
  },
  fereydun: {
    role: "شاهی که با گرز گاوسر بر ضحاک شورید و او را به بند کرد، و جهان را میان سه پسرش بخش کرد.",
    era: "myth", tone: "gold", accent: "#e3c27e", mood: "none", effect: "impact",
    motion: "باشکوه و آرام؛ حرکت‌ها از بالا فرود می‌آیند، با ضربهٔ گرز به پایان می‌رسند.",
  },
  simurgh: {
    role: "مرغ فرزانه‌ای که زال رهاشده را در آشیانهٔ خود پرورد و در زادن رستم و نبرد با اسفندیار چاره نشان داد.",
    era: "heroic", tone: "lapis", accent: "#7fa6d6", mood: "simurgh", effect: "glow",
    motion: "شناور و بی‌وزن؛ پرها آهسته فرو می‌ریزند، هیچ برخورد یا لرزشی ندارد.",
  },
  zal: {
    role: "پسر سپیدموی سام که سیمرغ پروردش؛ در دربار منوچهر به معماها پاسخ داد و با رودابه پیوند بست.",
    era: "heroic", tone: "lapis", accent: "#e8dcc1", mood: "simurgh", effect: "glow",
    motion: "خردمند و سنجیده؛ پیش از هر حرکت مکث می‌کند، نور پر سیمرغ همراهش است.",
  },
  rudabeh: {
    role: "دختر مهراب کابلی که گیسویش را برای زال کمند کرد و رستم از او زاده شد.",
    era: "heroic", tone: "burgundy", accent: "#d68a96", mood: "none", effect: "glow",
    motion: "روان و موج‌دار، مانند گیسوی کمندشده؛ از بالا به پایین باز می‌شود.",
  },
  rostam: {
    role: "پسر زال و رودابه؛ از هفت خوان گذشت، دیو سپید را کشت، و ندانسته پسرش سهراب را کشت.",
    era: "heroic", tone: "burgundy", accent: "#c6a15b", mood: "battle", effect: "clash",
    motion: "انفجاری: آماده‌شدن کوتاه، ضربهٔ تند با قاب برخورد، بعد ایستادن محکم.",
  },
  rakhsh: {
    role: "اسب رستم که در خان نخست شیر را کشت و در نبرد با اژدها یار او بود.",
    era: "heroic", tone: "div", accent: "#d9622b", mood: "battle", effect: "impact",
    motion: "تاخت: خطوط سرعت افقی، گرد و خاک زیر پا، توقف ناگهانی.",
  },
  tahmineh: {
    role: "زنی که شبی در سمنگان با رستم پیمان بست، مهرهٔ او را نگه داشت و سهراب را زاد.",
    era: "heroic", tone: "burgundy", accent: "#d68a96", mood: "none", effect: "glow",
    motion: "آرام و درونی؛ روشنایی کم‌رنگ، تمرکز روی مهره.",
  },
  sohrab: {
    role: "پسر رستم و تهمینه که به ایران لشکر کشید، با پدر نبرد کرد و ندانسته به دست او کشته شد.",
    era: "heroic", tone: "burgundy", accent: "#e3c27e", mood: "battle", effect: "clash",
    motion: "جوان و شتاب‌زده؛ حرکت‌های تند ولی ناتمام. پایانش در سکوت است، نه انفجار.",
  },
  gordafarid: {
    role: "زن جنگاوری که در دژ سپید با سهراب نبرد کرد و با فریب از دست او رهایی یافت.",
    era: "heroic", tone: "lapis", accent: "#7fa6d6", mood: "battle", effect: "clash",
    motion: "چابک و دقیق؛ ضربه‌های باریک، چرخش و گریز.",
  },
  siavash: {
    role: "شاهزاده‌ای که بی‌گزند از کوه آتش گذشت، به توران رفت و بی‌گناه به فرمان افراسیاب کشته شد.",
    era: "heroic", tone: "burgundy", accent: "#d9622b", mood: "fire", effect: "none",
    motion: "آرام و پاک؛ آتش گرداگردش می‌سوزد ولی به او نمی‌رسد. هیچ برخورد شادی ندارد.",
  },
  afrasiab: {
    role: "شاه توران که از خوابی سهمگین ترسید، با سیاوش پیمان بست و سپس او را کشت.",
    era: "heroic", tone: "div", accent: "#8fa37a", mood: "battle", effect: "focus",
    motion: "پرتنش و بدگمان؛ خطوط تمرکز تیره، سایه‌ای که از کنار وارد می‌شود.",
  },
  esfandiyar: {
    role: "شاهزادهٔ رویین‌تن که از هفت خوان گذشت و در نبرد با رستم به تیر گز از پا افتاد.",
    era: "heroic", tone: "gold", accent: "#e3c27e", mood: "battle", effect: "clash",
    motion: "استوار و رویین؛ ضربه‌ها از او برمی‌گردند، تا آخرین لحظه که همه‌چیز می‌ایستد.",
  },
};

/** Mentions in Dr. Mahjoub's talks (speech-to-text) and his book «آفرین فردوسی» (OCR); scripts/build_mentions.py. */
export type Sources = {
  variants: string[];
  talks: { count: number; tracks: { id: string; count: number; hits: { start: number; end: number; n: number; text: string }[] }[] };
  book: { count: number; hits: { page: number | null; text: string }[] };
};
const SOURCES = sourcesJson as Record<string, Sources>;

export type Character = CharacterData & Bible & { sources: Sources };

export const characters: Character[] = (data as CharacterData[]).map((c) => ({ ...c, ...BIBLE[c.slug], sources: SOURCES[c.slug] }));

export const characterBySlug = (slug: string) => characters.find((c) => c.slug === slug);

/** "بخش ۳ - بازگشت زال..." → "بازگشت زال..." */
export const momentTitle = (t: string) => t.replace(/^بخش\s+[۰-۹\d]+\s*-\s*/, "");
