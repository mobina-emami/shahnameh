"""Estimate when each subtitle word is spoken, using the audio itself.

The transcripts only give a start/end per ~20 s segment. Spreading the words
evenly across that span drifts badly, because the speaker pauses, breathes
and slows down. Here each segment's words are spread over the *voiced* parts
of the audio only (20 ms frames whose loudness is above the segment's own
noise floor), in proportion to word length. Pauses no longer push the
highlight ahead of the voice.

Still an estimate, not a forced alignment. Writes "w" (word start offsets
from the segment start, seconds) into public/subs/<id>.json.

Run with: D:\\rag\\venv\\Scripts\\python.exe -I scripts\\build_word_times.py
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
import av

ROOT = Path(__file__).resolve().parent.parent
SUBS = ROOT / "public" / "subs"
AUDIO = Path(r"D:\dr mahjub")
SR = 16000
HOP = 320  # 20 ms


def decode(path: str) -> np.ndarray:
    """Mono 16 kHz float32 via PyAV (faster_whisper.decode_audio does not fit this PyAV version)."""
    out = []
    with av.open(path) as c:
        rs = av.AudioResampler(format="flt", layout="mono", rate=SR)
        for frame in c.decode(audio=0):
            for r in rs.resample(frame):
                out.append(r.to_ndarray().reshape(-1))
        for r in rs.resample(None):
            out.append(r.to_ndarray().reshape(-1))
    return np.concatenate(out)


def frames_rms(x: np.ndarray) -> np.ndarray:
    n = len(x) // HOP
    f = x[: n * HOP].reshape(n, HOP)
    return np.sqrt((f.astype(np.float32) ** 2).mean(axis=1) + 1e-12)


def word_starts(rms: np.ndarray, s: float, e: float, words: list[str]) -> list[float]:
    a, b = int(s * SR / HOP), max(int(s * SR / HOP) + 1, int(e * SR / HOP))
    seg = rms[a:b]
    if len(seg) < 3 or not words:
        return [round(i * (e - s) / max(1, len(words)), 2) for i in range(len(words))]
    db = 20 * np.log10(seg)
    floor = np.percentile(db, 15)
    peak = np.percentile(db, 95)
    voiced = db > floor + 0.35 * (peak - floor)
    # Smooth: fill tiny gaps (<100 ms) inside words, drop blips (<60 ms).
    v = voiced.copy()
    for i in range(1, len(v) - 5):
        if not v[i] and v[i - 1] and v[i : i + 5].any():
            v[i] = True
    idx = np.flatnonzero(v)
    if len(idx) < len(words):
        idx = np.arange(len(seg))
    weights = np.array([len(w) + 1.5 for w in words], dtype=np.float64)
    cum = np.concatenate([[0], np.cumsum(weights)[:-1]]) / weights.sum()
    pos = np.minimum((cum * len(idx)).astype(int), len(idx) - 1)
    return [round(float(idx[p] * HOP / SR), 2) for p in pos]


def main() -> None:
    files = sorted(SUBS.glob("*.json"))
    for f in files:
        m = re.match(r"cd(\d+)-t(\d+)", f.stem)
        if not m:
            continue
        mp3 = AUDIO / f"CD {int(m[1]):02d} - Track {int(m[2])}.mp3"
        if not mp3.exists():
            print("missing", f.stem)
            continue
        rms = frames_rms(decode(str(mp3)))
        subs = json.loads(f.read_text("utf8"))
        for seg in subs:
            seg["w"] = word_starts(rms, seg["s"], seg["e"], seg["t"].split())
        f.write_text(json.dumps(subs, ensure_ascii=False, separators=(",", ":")), "utf8")
        print(f.stem, len(subs))
        sys.stdout.flush()


if __name__ == "__main__":
    main()
