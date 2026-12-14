"""Membuat musik orisinal (CC0) dan data/songs.json. Jalankan: python tools/generate_audio.py"""
import json, math, random, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RATE = 11025
# id, judul, bpm, nada dasar (MIDI), jumlah ketukan
SONGS = [("langit", "Langit Pastel", 92, 60, 24), ("senja", "Senja Navy", 76, 57, 24),
         ("hujan", "Hujan Merah Muda", 84, 62, 20), ("awan", "Awan Krim", 100, 65, 32),
         ("kopi", "Kopi Pagi", 118, 55, 28), ("kunang", "Kunang-Kunang", 108, 64, 40)]

def freq(m): return 440 * 2 ** ((m - 69) / 12)

for sid, title, bpm, root, beats in SONGS:
    rng = random.Random(sid)
    n, out = int(RATE * 60 / bpm), []
    for b in range(beats):
        bass = root + [0, -3, 5, 7][(b // 4) % 4] - 12
        note = root + rng.choice([0, 2, 4, 7, 9, 12])  # tangga nada pentatonik
        for i in range(n):
            t, env = i / RATE, min(1, i / 200) * (1 - i / n)
            v = 0.5 * env * math.sin(2 * math.pi * freq(note) * t)
            v += 0.3 * env * math.sin(2 * math.pi * freq(bass) * t)
            out.append(int(128 + 110 * v))
    with wave.open(str(ROOT / "assets/audio" / f"{sid}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(1); w.setframerate(RATE)
        w.writeframes(bytes(out))

data = [{"id": s, "title": t, "artist": "ImMusic Studio", "bpm": bpm,
         "duration": round(int(RATE * 60 / bpm) * beats / RATE, 1),
         "src": f"assets/audio/{s}.wav"} for s, t, bpm, _, beats in SONGS]
(ROOT / "data/songs.json").write_text(json.dumps(data, indent=2))
