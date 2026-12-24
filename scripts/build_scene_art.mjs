// Story, treasury and world art: art/inbox/scenes/<group>-<id>.png → public/art/<name>-{640,1120}.webp
// and src/data/scene_art.json. Names must match an entry id. Run: node scripts/build_scene_art.mjs
import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const inbox = path.join(root, "art", "inbox", "scenes");
const out = path.join(root, "public", "art");
await mkdir(out, { recursive: true });

const data = async (f) => JSON.parse(await readFile(path.join(root, "src", "data", f), "utf8"));
const known = new Set([
  ...(await data("stories.json")).map((s) => `story-${s.slug}`),
  ...(await data("treasures.json")).groups.flatMap((g) => g.entries.map((e) => `treasure-${e.id}`)),
  ...(await data("world.json")).groups.flatMap((g) => g.entries.map((e) => `being-${e.id}`)),
]);
const result = {};
for (const f of (await readdir(inbox)).sort()) {
  const { name } = path.parse(f);
  if (!known.has(name)) throw new Error(`no entry for ${f}`);
  const { width, height } = await sharp(path.join(inbox, f)).metadata();
  for (const w of [640, 1120]) {
    await sharp(path.join(inbox, f)).resize({ width: w }).webp({ quality: 80 }).toFile(path.join(out, `${name}-${w}.webp`));
  }
  result[name] = { width, height };
}
await writeFile(path.join(root, "src", "data", "scene_art.json"), JSON.stringify(result, null, 1) + "\n");
console.log(`${Object.keys(result).length} images`);
