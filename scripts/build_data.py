"""Build the site's static data from sources already on this laptop.

- Shahnameh sections: Ganjoor JSON in semantic_media_rag/data/shahnameh
- Audio tracks: Dr. Mohammad Jafar Mahjoub's MP3s in D:/dr mahjub (durations read with PyAV)

Run with the project's venv:  D:\\rag\\venv\\Scripts\\python.exe -I scripts\\build_data.py
Writes src/data/sections.json and src/data/tracks.json. Nothing here is invented:
every field comes from a file, and era boundaries are flagged as a convention.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GANJOOR = Path(r"D:\rag\semantic_media_rag\data\shahnameh")
AUDIO = Path(r"D:\dr mahjub")
OUT = ROOT / "src" / "data"

# Common scholarly three-part division. Boundaries differ between scholars,
# so the UI must present this as a convention, not a fact of the text.
ERA_BY_CAT = {}
for cid in range(35, 41):
    ERA_BY_CAT[cid] = "myth"
for cid in range(41, 63):
    ERA_BY_CAT[cid] = "heroic"
for cid in range(63, 97):
    ERA_BY_CAT[cid] = "historic"


def load(p: Path):
    return json.loads(p.read_text(encoding="utf-8"))


def count_cat(cat_id: int) -> tuple[int, int]:
    """Couplets and poem pages under a Ganjoor category, including sub-categories."""
    f = GANJOOR / f"cat_{cat_id}.json"
    if not f.exists():
        return 0, 0
    cat = load(f)["cat"]
    couplets = parts = 0
    for poem in cat.get("poems") or []:
        pf = GANJOOR / f"poem_{poem['id']}.json"
        if pf.exists():
            verses = load(pf).get("verses") or []
            # A couplet is two hemistichs; versePosition 0/1 are right/left halves.
            couplets += sum(1 for v in verses if v.get("versePosition") == 0)
            parts += 1
    for child in cat.get("children") or []:
        c, p = count_cat(child["id"])
        couplets += c
        parts += p
    return couplets, parts


def sections():
    root = load(GANJOOR / "cat_33.json")["cat"]
    out = []
    for order, ch in enumerate(root["children"], 1):
        couplets, parts = count_cat(ch["id"])
        out.append({
            "order": order,
            "ganjoorId": ch["id"],
            "title": ch["title"],
            "slug": ch["urlSlug"],
            "url": f"https://ganjoor.net/ferdousi/shahname/{ch['urlSlug']}",
            "era": ERA_BY_CAT.get(ch["id"], "prologue"),
            "parts": parts,
            "couplets": couplets,
        })
    return out


def tracks():
    import av  # PyAV, already installed for the transcription pipeline

    out = []
    pat = re.compile(r"CD (\d+) - Track (\d+)\.mp3$", re.I)
    for f in sorted(AUDIO.glob("*.mp3")):
        m = pat.search(f.name)
        if not m:
            continue
        with av.open(str(f)) as c:
            seconds = round(c.duration / av.time_base) if c.duration else None
        out.append({
            "id": f"cd{int(m[1]):02d}-t{int(m[2])}",
            "cd": int(m[1]),
            "track": int(m[2]),
            "file": f.name,
            "seconds": seconds,
            "bytes": f.stat().st_size,
        })
    return out


def poem_path(full_url: str) -> str:
    """'/ferdousi/shahname/siavosh/sh3' -> 'siavosh/sh3' (the site mirrors Ganjoor's paths)."""
    return full_url.split("/ferdousi/shahname/", 1)[1].strip("/")


def couplets_of(verses: list[dict]) -> list[dict]:
    """Group hemistichs into couplets by coupletIndex; keep Ganjoor's per-couplet meaning."""
    groups: dict[int, dict] = {}
    for v in sorted(verses, key=lambda v: v["vOrder"]):
        g = groups.setdefault(v["coupletIndex"], {"n": v["coupletIndex"] + 1, "m": [], "meaning": None})
        g["m"].append(v["text"])
        if v.get("coupletSummary"):
            g["meaning"] = v["coupletSummary"]
    out = []
    for g in groups.values():
        item = {"n": g["n"], "m": g["m"]}
        if g["meaning"]:
            item["meaning"] = g["meaning"]
        out.append(item)
    return out


def section_text(cat_id: int) -> list[dict]:
    """All poem pages under a section, in Ganjoor order, with their couplets."""
    f = GANJOOR / f"cat_{cat_id}.json"
    if not f.exists():
        return []
    cat = load(f)["cat"]
    poems = []
    for p in cat.get("poems") or []:
        pf = GANJOOR / f"poem_{p['id']}.json"
        if not pf.exists():
            continue
        d = load(pf)
        poems.append({
            "id": d["id"],
            "path": poem_path(d["fullUrl"]),
            "title": d["title"],
            "summary": d.get("poemSummary") or None,
            "couplets": couplets_of(d.get("verses") or []),
        })
    for child in cat.get("children") or []:
        poems.extend(section_text(child["id"]))
    return poems


def texts(secs: list[dict]):
    tdir = OUT / "text"
    tdir.mkdir(parents=True, exist_ok=True)
    n = 0
    for s in secs:
        poems = section_text(s["ganjoorId"])
        n += len(poems)
        (tdir / f"{s['slug']}.json").write_text(json.dumps({"section": s, "poems": poems}, ensure_ascii=False), encoding="utf-8")
    return n


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    s = sections()
    print(f"poem pages={texts(s)}")
    t = tracks()
    (OUT / "sections.json").write_text(json.dumps(s, ensure_ascii=False, indent=1), encoding="utf-8")
    (OUT / "tracks.json").write_text(json.dumps(t, ensure_ascii=False, indent=1), encoding="utf-8")
    total = sum(x["seconds"] or 0 for x in t)
    print(f"sections={len(s)} couplets={sum(x['couplets'] for x in s)} tracks={len(t)} hours={total/3600:.2f}")


if __name__ == "__main__":
    sys.exit(main())
