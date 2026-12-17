/**
 * "Which part of this source matters for the question, in short?"
 *
 * Asks the local Ollama model (no cloud) to pick the most relevant passage of
 * one search result, copied word for word, and to summarise it in a sentence
 * or two. The passage is checked against the source text: if the model did not
 * copy it faithfully, `key` comes back empty and the page falls back to its own
 * word-overlap choice, so nothing is shown as a quote that the source lacks.
 */
const OLLAMA = process.env.OLLAMA_URL ?? "http://127.0.0.1:11434";
const MODEL = process.env.DIGEST_MODEL ?? "gemma3:4b";

const norm = (s: string) =>
  s
    .replace(/[ي]/g, "ی")
    .replace(/[ك]/g, "ک")
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/[«»"'.,،؛:!?؟()\-–—/\\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Find the model's passage in the source; return the source's own words for it. */
function locate(text: string, key: string): string {
  const words = text.split(/\s+/);
  const nw = words.map(norm);
  const kw = norm(key).split(" ").filter(Boolean);
  if (kw.length < 3) return "";
  let best = { i: -1, j: -1, score: 0 };
  // Slide a window the size of the passage and count shared words in order-insensitive way.
  const want = new Map<string, number>();
  kw.forEach((w) => want.set(w, (want.get(w) ?? 0) + 1));
  const L = kw.length;
  for (let i = 0; i + Math.min(L, nw.length) <= nw.length; i++) {
    const seen = new Map(want);
    let hit = 0;
    for (let j = i; j < Math.min(nw.length, i + L); j++) {
      const c = seen.get(nw[j]);
      if (c) {
        hit++;
        seen.set(nw[j], c - 1);
      }
    }
    if (hit > best.score) best = { i, j: Math.min(nw.length, i + L), score: hit };
  }
  return best.score / L >= 0.7 ? words.slice(best.i, best.j).join(" ") : "";
}

export async function POST(req: Request) {
  let body: { question?: string; text?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad json" }, { status: 400 });
  }
  const question = (body.question ?? "").slice(0, 500);
  const text = (body.text ?? "").slice(0, 4000);
  if (!question || text.length < 40) return Response.json({ summary: "", key: "" });

  const prompt = `پرسش کاربر: «${question}»

متن منبع (رونوشت گفتار یا متن کتاب/شاهنامه):
"""
${text}
"""

کار تو:
۱. مهم‌ترین بخشِ این متن را که به پرسش مربوط است پیدا کن و عیناً، کلمه به کلمه، از خود متن بردار (۱۵ تا ۴۰ کلمه). چیزی تغییر نده.
۲. همان بخش را در یک یا دو جملهٔ کوتاه به فارسی روان خلاصه کن. فقط چیزی بگو که در متن هست؛ از خودت اطلاعات اضافه نکن.

فقط JSON برگردان: {"key": "...", "summary": "..."}`;

  try {
    const r = await fetch(`${OLLAMA}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: MODEL, prompt, format: "json", stream: false, options: { temperature: 0.1, num_predict: 300 } }),
      signal: req.signal,
    });
    if (!r.ok) return Response.json({ error: `ollama ${r.status}` }, { status: 502 });
    const out = (await r.json()) as { response?: string };
    const j = JSON.parse(out.response ?? "{}") as { key?: string; summary?: string };
    return Response.json({ summary: (j.summary ?? "").trim(), key: locate(text, j.key ?? "") });
  } catch (e) {
    if ((e as Error).name === "AbortError") return new Response(null, { status: 499 });
    return Response.json({ error: "ollama unreachable" }, { status: 502 });
  }
}
