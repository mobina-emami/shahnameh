/**
 * Where the site's live features live.
 *
 * Running with `next dev` / `next start` on the laptop, everything goes through
 * this app's own routes (/rag/*, /api/digest, /audio/*) and public/ files.
 *
 * The GitHub Pages build (NEXT_PUBLIC_STATIC_EXPORT=1) has no server, so the
 * browser talks straight to the semantic_media_rag API (site_bridge.py):
 * http://localhost:8000 by default, or another address saved in localStorage
 * (a tunnel URL, for example). Open the site once with `?api=https://...` to
 * save one, or `?api=` to go back to localhost.
 */
const STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const DEFAULT_API = process.env.NEXT_PUBLIC_RAG_URL ?? "http://localhost:8000";
const KEY = "ragBase";

export const isStaticSite = STATIC;

/** Prefix a file from public/ with the Pages base path ("/repo"). */
export const asset = (p: string) => `${BASE_PATH}${p}`;

/** The search backend's origin in the static build. */
export function apiBase(): string {
  if (typeof window === "undefined") return DEFAULT_API;
  const q = new URLSearchParams(window.location.search);
  if (q.has("api")) {
    const v = (q.get("api") ?? "").trim().replace(/\/+$/, "");
    if (/^https?:\/\/[^\s]+$/.test(v)) localStorage.setItem(KEY, v);
    else localStorage.removeItem(KEY);
  }
  return localStorage.getItem(KEY) ?? DEFAULT_API;
}

/** Read-only RAG endpoint: ask_stream, library, entities, ... */
export const ragUrl = (name: string) => (STATIC ? `${apiBase()}/api/${name}` : `/rag/${name}`);
export const digestUrl = () => (STATIC ? `${apiBase()}/site/digest` : "/api/digest");
export const audioUrl = (id: string) => (STATIC ? `${apiBase()}/site/audio/${id}` : `/audio/${id}`);
export const subsUrl = (id: string) => (STATIC ? `${apiBase()}/site/subs/${id}.json` : `/subs/${id}.json`);
export const bookPageUrl = (page: number | string) =>
  STATIC ? `${apiBase()}/site/book/p-${page}.jpg` : `/book/p-${page}.jpg`;
