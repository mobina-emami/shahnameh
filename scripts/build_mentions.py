"""Count each character in Dr. Mahjoub's talks (the 32 transcribed tracks) and
his book «آفرین فردوسی» (the OCR'd PDF), as indexed by the running
semantic_media_rag server. Read-only: it only calls /api/library and
/api/chunks on http://127.0.0.1:8000.

Output: src/data/character_sources.json
"""
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
API = "http://127.0.0.1:8000/api"
TRANSCRIPTS = Path(r"D:\rag\semantic_media_rag\data\transcripts")
SUBS = ROOT / "public" / "subs"

# Exact spellings plus the forms speech-to-text and OCR actually produce.
NAMES = {
    "zahhak": ["ضحاک", "زحاک"],
    "kaveh": ["کاوه"],
    "fereydun": ["فریدون"],
    "simurgh": ["سیمرغ"],
    "zal": ["زال"],
    "rudabeh": ["رودابه", "روداوه", "روداغه"],
    "rostam": ["رستم"],
    "rakhsh": ["رخش"],
    "tahmineh": ["تهمینه"],
    "sohrab": ["سهراب"],
    "gordafarid": ["گردآفرید", "گرد آفرید", "گردافرید"],
    "siavash": ["سیاوش", "سیاوخش", "سیاووش"],
    "afrasiab": ["افراسیاب"],
    "esfandiyar": ["اسفندیار"],
}
LETTER = "؀-ۿ"
FA = str.maketrans("۰۱۲۳۴۵۶۷۸۹", "0123456789")


def get(path):
    with urllib.request.urlopen(API + path, timeout=120) as r:
        return json.loads(r.read().decode("utf-8"))


def rx(variants):
    alts = "|".join(re.escape(v) for v in variants)
    return re.compile(rf"(?<![{LETTER}])(?:{alts})(?![{LETTER}])")


def snippet(text, m, width=90):
    a, b = max(0, m.start() - width), min(len(text), m.end() + width)
    return ("…" if a else "") + text[a:b].strip() + ("…" if b < len(text) else "")


def page_of(text):
    # OCR'd pages often start or end with the running head: "۱۲۸ آفرین فردوسی".
    m = re.match(r"\s*(?:([۰-۹\d]{1,3})\s*آفرین فردوسی|آفرین فردوسی\s*([۰-۹\d]{1,3}))", text)
    return int((m.group(1) or m.group(2)).translate(FA)) if m else None


def main():
    lib = get("/library")
    talks, book, summaries = [], None, {}
    for item in lib:
        src = item["source"]
        name = item.get("orig_name") or src
        tm = re.search(r"CD (\d+) - Track (\d+)", name)
        if tm:
            tid = f"cd{int(tm.group(1)):02d}-t{tm.group(2)}"
            talks.append((tid, src))
            summaries[tid] = (item.get("summary") or "").strip()
        elif name.endswith(".pdf") and "karaketab" in name:
            book = src
    print(f"{len(talks)} talks, book: {bool(book)}")

    # Talks: the raw transcripts (segments of up to ~20 s, each with start and end).
    # The indexed chunks overlap by one segment, so counting them double-counts.
    segs = {}
    for p in TRANSCRIPTS.glob("*.json"):
        d = json.loads(p.read_text(encoding="utf-8"))
        tm = re.search(r"CD (\d+) - Track (\d+)", d.get("url", "") + d.get("title", ""))
        if tm:
            segs[f"cd{int(tm.group(1)):02d}-t{tm.group(2)}"] = [
                {"s": round(x["start"], 2), "e": round(x["end"], 2), "t": x["text"].strip()} for x in d["segments"] if x["text"].strip()
            ]
    SUBS.mkdir(parents=True, exist_ok=True)
    for tid, ss in segs.items():
        (SUBS / f"{tid}.json").write_text(json.dumps(ss, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{len(segs)} transcripts -> public/subs")

    book_chunks = get("/chunks?source=" + urllib.parse.quote(book)) if book else []
    # Book chunks overlap too: count each sentence once.
    seen, book_sents = set(), []
    for c in book_chunks:
        if "....." in c["text"]:  # table of contents
            continue
        for sent in re.split(r"(?<=[.!؟?])\s+|\n+", c["text"]):
            key = re.sub(r"\s+", " ", sent).strip()
            if len(key) > 8 and key not in seen:
                seen.add(key)
                book_sents.append((key, page_of(c["text"])))

    out = {}
    for slug, variants in NAMES.items():
        r = rx(variants)
        per_talk = []
        for tid, ss in sorted(segs.items()):
            hits = []
            for x in ss:
                ms = list(r.finditer(x["t"]))
                if ms:
                    hits.append({"start": x["s"], "end": x["e"], "n": len(ms), "text": x["t"]})
            if hits:
                per_talk.append({"id": tid, "count": sum(h["n"] for h in hits), "hits": hits})
        bn, bhits = 0, []
        for sent, page in book_sents:
            ms = list(r.finditer(sent))
            if not ms:
                continue
            bn += len(ms)
            if len(bhits) < 4:
                bhits.append({"page": page, "text": snippet(sent, ms[0], 140)})
        per_talk.sort(key=lambda t: -t["count"])
        out[slug] = {
            "variants": variants,
            "talks": {"count": sum(t["count"] for t in per_talk), "tracks": per_talk},
            "book": {"count": bn, "hits": bhits},
        }
        print(f"{slug}: talks {out[slug]['talks']['count']} in {len(per_talk)} tracks, book {bn}")
    (ROOT / "src" / "data" / "talk_summaries.json").write_text(json.dumps(summaries, ensure_ascii=False, indent=1), encoding="utf-8")
    (ROOT / "src" / "data" / "character_sources.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
