/**
 * Same-origin proxy to the semantic search backend (semantic_media_rag).
 * A route handler instead of a rewrite: rewrites cut a request after 30 s,
 * and the local LLM can stay silent longer than that while it writes.
 */
const RAG_ORIGIN = process.env.RAG_ORIGIN ?? "http://127.0.0.1:8000";

// Only the read-only endpoints the site uses; nothing that ingests or deletes.
const ALLOWED = new Set(["ask_stream", "retrieve", "models", "library", "entities"]);

async function forward(req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const name = path.join("/");
  if (!ALLOWED.has(name)) return new Response("not allowed", { status: 404 });
  try {
    const upstream = await fetch(`${RAG_ORIGIN}/api/${name}`, {
      method: req.method,
      headers: { "Content-Type": req.headers.get("content-type") ?? "application/json" },
      body: req.method === "GET" ? undefined : await req.text(),
      signal: req.signal,
    });
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return new Response(JSON.stringify({ detail: "search backend unreachable" }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export { forward as GET, forward as POST };
