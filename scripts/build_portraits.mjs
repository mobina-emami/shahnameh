// Character portraits: art/inbox/<slug>.png|jpg|webp → public/characters/<slug>-{640,1120}.webp
// and src/data/portraits.json (which slugs have art, with sizes). Run: node scripts/build_portraits.mjs
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const inbox = path.join(root, "art", "inbox");
const out = path.join(root, "public", "characters");
await mkdir(out, { recursive: true });

const slugs = JSON.parse(await (await import("node:fs/promises")).readFile(path.join(root, "src", "data", "characters.json"), "utf8")).map((c) => c.slug);
const files = await readdir(inbox);
const result = {};
for (const f of files) {
  const { name, ext } = path.parse(f);
  if (!slugs.includes(name) || ![".png", ".jpg", ".jpeg", ".webp"].includes(ext.toLowerCase())) continue;
  const src = sharp(path.join(inbox, f));
  const meta = await src.metadata();
  // Small sources (contact-sheet crops) are enlarged to 640 so cards stay sharp-ish; 1120 only from real large art.
  const hi = meta.width >= 1120;
  for (const w of hi ? [640, 1120] : [640]) {
    await sharp(path.join(inbox, f)).resize({ width: w, kernel: "lanczos3" }).sharpen({ sigma: 0.6 }).webp({ quality: 84 }).toFile(path.join(out, `${name}-${w}.webp`));
  }
  result[name] = { width: meta.width, height: meta.height, hi };
  console.log(`${name}: ${meta.width}x${meta.height}`);
}
await writeFile(path.join(root, "src", "data", "portraits.json"), JSON.stringify(result, null, 1));
console.log(`${Object.keys(result).length} portraits`);
