import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { tracks } from "@/lib/content";

/** Folder holding Dr. Mahjoub's original MP3s. */
const AUDIO_DIR = process.env.AUDIO_DIR ?? "D:\\dr mahjub";

/**
 * Streams one narration track with HTTP Range support so the browser can
 * seek. Only files listed in tracks.json can be served.
 */
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const track = tracks.find((t) => t.id === id);
  if (!track) return new Response("not found", { status: 404 });

  const file = path.join(AUDIO_DIR, track.file);
  let size: number;
  try {
    size = (await stat(file)).size;
  } catch {
    return new Response("audio file missing", { status: 404 });
  }

  const headers = {
    "Content-Type": "audio/mpeg",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=86400",
  };
  const range = req.headers.get("range")?.match(/bytes=(\d*)-(\d*)/);
  if (!range) {
    const body = Readable.toWeb(createReadStream(file)) as ReadableStream;
    return new Response(body, { headers: { ...headers, "Content-Length": String(size) } });
  }
  const start = range[1] ? Number(range[1]) : size - Number(range[2]);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  const body = Readable.toWeb(createReadStream(file, { start, end })) as ReadableStream;
  return new Response(body, {
    status: 206,
    headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
  });
}
