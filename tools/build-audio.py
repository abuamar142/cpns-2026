#!/usr/bin/env python3
"""Bangun MP3 Listening TOEFL dari skrip di belajar/data/toefl-*.js.

Pakai:  uv run --with edge-tts python3 tools/build-audio.py [--force]
Hasil:  belajar/audio/<stimulus-id>.mp3 (hanya stimulus yang skripnya berubah dibangun ulang).
"""
import asyncio
import hashlib
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "belajar" / "audio"
CACHE = ROOT / "tools" / "audio-hashes.json"
VOICE = {
    "M": "en-US-AndrewNeural",
    "W": "en-US-AvaNeural",
    "M2": "en-US-BrianNeural",
    "W2": "en-US-EmmaNeural",
    "N": "en-US-ChristopherNeural",
}
PAUSE = {"line": 0.55, "before_n": 1.0}

DUMP_JS = r"""
const fs = require('fs'); const vm = require('vm'); const path = require('path');
const dir = path.join(process.argv[1], 'belajar', 'data');
const stims = [];
const take = (list) => (list || []).forEach((s) => { if (s && s.jenis === 'audio') stims.push({ id: s.id, skrip: s.skrip }); });
const ctx = {
  BELAJAR_TOPIK: (t, b, topik) => topik.forEach((x) => take(x.stimulus)),
  BELAJAR_PAKET: (t, n, b, d) => take(d.stimulus),
  BELAJAR_KONTEN: () => {},
};
vm.createContext(ctx);
for (const f of fs.readdirSync(dir).filter((f) => /^toefl-.*\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
process.stdout.write(JSON.stringify(stims));
"""


def dump_stimuli():
    res = subprocess.run(["node", "-e", DUMP_JS, str(ROOT)], capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def digest(stim):
    payload = json.dumps({"skrip": stim["skrip"], "voice": VOICE, "pause": PAUSE}, sort_keys=True)
    return hashlib.sha256(payload.encode()).hexdigest()[:16]


def silence(path: Path, seconds: float):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono",
                    "-t", str(seconds), "-c:a", "libmp3lame", "-b:a", "48k", str(path)], check=True)


async def tts(text, voice, path, sem):
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, voice, rate="-6%").save(str(path))
                return
            except Exception as e:  # jaringan/rate limit: coba lagi
                if attempt == 3:
                    raise RuntimeError(f"TTS gagal untuk {path.name}: {e}") from e
                await asyncio.sleep(2 * (attempt + 1))


async def build(stim, tmp: Path, sem, gaps):
    parts = []
    for i, line in enumerate(stim["skrip"]):
        p = tmp / f"{stim['id']}-{i:02d}.mp3"
        await tts(line["t"], VOICE[line["s"]], p, sem)
        if i:
            parts.append(gaps["before_n"] if line["s"] == "N" else gaps["line"])
        parts.append(p)
    lst = tmp / f"{stim['id']}.txt"
    lst.write_text("".join(f"file '{p}'\n" for p in parts))
    out = OUT / f"{stim['id']}.mp3"
    await asyncio.to_thread(subprocess.run, ["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst),
                                             "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "40k", str(out)], check=True)


async def main():
    force = "--force" in sys.argv
    OUT.mkdir(parents=True, exist_ok=True)
    stims = dump_stimuli()
    cache = json.loads(CACHE.read_text()) if CACHE.exists() and not force else {}
    todo = [s for s in stims if cache.get(s["id"]) != digest(s) or not (OUT / f"{s['id']}.mp3").exists()]
    print(f"{len(stims)} stimulus audio, {len(todo)} perlu dibangun")
    with tempfile.TemporaryDirectory() as d:
        tmp = Path(d)
        gaps = {"line": tmp / "gap-line.mp3", "before_n": tmp / "gap-n.mp3"}
        silence(gaps["line"], PAUSE["line"])
        silence(gaps["before_n"], PAUSE["before_n"])
        sem = asyncio.Semaphore(8)
        done = 0
        for chunk in range(0, len(todo), 12):
            batch = todo[chunk:chunk + 12]
            await asyncio.gather(*(build(s, tmp, sem, gaps) for s in batch))
            for s in batch:
                cache[s["id"]] = digest(s)
            CACHE.write_text(json.dumps(cache, indent=1, sort_keys=True))
            done += len(batch)
            print(f"  {done}/{len(todo)}")
    ids = {s["id"] for s in stims}
    stale = [p for p in OUT.glob("*.mp3") if p.stem not in ids]
    for p in stale:
        p.unlink()
    total = sum(p.stat().st_size for p in OUT.glob("*.mp3"))
    print(f"selesai: {len(ids)} file, {total / 1e6:.1f} MB, {len(stale)} file usang dihapus")


asyncio.run(main())
