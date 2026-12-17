// Prepares a THROWAWAY copy of the site for the GitHub Pages static export.
// It deletes the server-only routes (they need the laptop: Ollama, MP3s, the
// RAG proxy) and anything that must not be published, so it refuses to run
// outside CI unless given --here.
//   CI:     node scripts/prepare_static.mjs
//   local:  copy the site elsewhere first, then  node scripts/prepare_static.mjs --here
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

if (!process.env.CI && !process.argv.includes("--here")) {
  console.error("prepare_static: run this only in CI or in a copy of the site (--here).");
  process.exit(1);
}

// Route handlers that read the request; the static site calls the laptop API instead.
for (const dir of ["src/app/api", "src/app/rag", "src/app/audio"]) rmSync(dir, { recursive: true, force: true });

// Copyrighted material served only from the laptop (site_bridge.py), never published.
for (const dir of ["public/book", "public/subs"]) rmSync(dir, { recursive: true, force: true });

// "use cache" needs Cache Components, which static export does not support.
const text = "src/lib/text.ts";
if (existsSync(text)) writeFileSync(text, readFileSync(text, "utf8").replace(/^\s*"use cache";\s*\n/m, ""));

console.log("prepare_static: ready for STATIC_EXPORT=1 next build");
