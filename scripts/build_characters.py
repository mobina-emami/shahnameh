"""Extract per-character facts from the Shahnameh text already exported to
src/data/text. Everything here is counted or quoted from the text; nothing is
written by hand except the names, their spelling variants and the section each
character's own story lives in.

Output: src/data/characters.json
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEXT = ROOT / "src" / "data" / "text"
SECTIONS = json.loads((ROOT / "src" / "data" / "sections.json").read_text(encoding="utf-8"))

# slug, display name, spelling variants as they appear in the text,
# home part (where their verses are quoted from), key moments (parts whose
# Ganjoor titles name the event; the titles themselves are read from the text).
CHARS = [
    ("zahhak", "ضحاک", ["ضحاک"], "zahak/sh2", ["zahak/sh1", "zahak/sh2", "zahak/sh3", "zahak/sh12"]),
    ("kaveh", "کاوه", ["کاوه"], "zahak/sh7", ["zahak/sh7", "zahak/sh8"]),
    ("fereydun", "فریدون", ["فریدون"], "zahak/sh8", ["zahak/sh4", "zahak/sh8", "zahak/sh12", "fereydoon/sh5", "fereydoon/sh11"]),
    ("simurgh", "سیمرغ", ["سیمرغ"], "manoochehr/sh2", ["manoochehr/sh2", "manoochehr/sh3", "manoochehr/sh25", "7esfandyar/sh6", "esfandyar/sh26"]),
    ("zal", "زال", ["زال"], "manoochehr/sh3", ["manoochehr/sh2", "manoochehr/sh9", "manoochehr/sh20", "esfandyar/sh25"]),
    ("rudabeh", "رودابه", ["رودابه"], "manoochehr/sh9", ["manoochehr/sh5", "manoochehr/sh9", "manoochehr/sh24", "manoochehr/sh25"]),
    ("rostam", "رستم", ["رستم"], "kkavoos/sh11", ["manoochehr/sh26", "kkavoos/sh5", "kkavoos/sh11", "sohrab/sh18", "esfandyar/sh28"]),
    ("rakhsh", "رخش", ["رخش"], "kkavoos/sh5", ["kkavoos/sh5", "kkavoos/sh7", "sohrab/sh2", "esfandyar/sh24"]),
    ("tahmineh", "تهمینه", ["تهمینه"], "sohrab/sh4", ["sohrab/sh4", "sohrab/sh5"]),
    ("sohrab", "سهراب", ["سهراب"], "sohrab/sh5", ["sohrab/sh5", "sohrab/sh7", "sohrab/sh15", "sohrab/sh18"]),
    ("gordafarid", "گردآفرید", ["گردآفرید", "گرد آفرید"], "sohrab/sh7", ["sohrab/sh7"]),
    ("siavash", "سیاوش", ["سیاوش", "سیاوخش"], "siavosh/sh4", ["siavosh/sh3", "siavosh/sh4", "siavosh/sh9", "siavosh/sh11"]),
    ("afrasiab", "افراسیاب", ["افراسیاب"], "siavosh/sh6", ["siavosh/sh6", "siavosh/sh11", "siavosh/sh15"]),
    ("esfandiyar", "اسفندیار", ["اسفندیار"], "7esfandyar/sh2", ["7esfandyar/sh2", "7esfandyar/sh6", "esfandyar/sh28", "esfandyar/sh29"]),
]
LETTER = "؀-ۿ"


def pattern(variants):
    # Whole word: no Persian letter directly before or after (ZWNJ suffixes allowed after).
    alts = "|".join(re.escape(v) for v in variants)
    return re.compile(rf"(?<![{LETTER}])(?:{alts})(?![{LETTER}])")


def main():
    order = {s["slug"]: s for s in SECTIONS}
    texts = {p.stem: json.loads(p.read_text(encoding="utf-8")) for p in TEXT.glob("*.json")}
    poems = {p["path"]: (sec, p) for sec, d in texts.items() for p in d["poems"]}
    out = []
    for slug, name, variants, home, moments in CHARS:
        rx = pattern(variants)
        per = {}
        for sec_slug, data in texts.items():
            n = sum(len(rx.findall(" ".join(c["m"]))) for p in data["poems"] for c in p["couplets"])
            if n:
                per[sec_slug] = n
        _, hp = poems[home]
        verses = [
            {"path": hp["path"], "part": hp["title"], "n": c["n"], "m": c["m"]}
            for c in hp["couplets"]
            if rx.search(" ".join(c["m"]))
        ][:4]
        assert verses, f"{slug}: no verse names them in {home}"
        ranked = sorted(per.items(), key=lambda kv: -kv[1])
        out.append(
            {
                "slug": slug,
                "name": name,
                "mentions": sum(per.values()),
                "sectionsCount": len(per),
                "first": min(per, key=lambda s: order[s]["order"]),
                "top": [{"slug": s, "count": n} for s, n in ranked[:6]],
                "verses": verses,
                "moments": [{"path": m, "section": poems[m][0], "title": poems[m][1]["title"]} for m in moments],
            }
        )
        print(f"{slug}: {sum(per.values())} mentions, {len(per)} sections, {len(verses)} verses")
    (ROOT / "src" / "data" / "characters.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
