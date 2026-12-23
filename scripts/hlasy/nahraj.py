"""Namluví nahrávky ze seznamu (seznam.mjs) hlasy Supertonic 3 a uloží je do public/audio/.

    pip install sherpa-onnx numpy num2words
    node scripts/hlasy/seznam.mjs > /tmp/seznam.json
    python3 scripts/hlasy/nahraj.py /tmp/seznam.json slozka_modelu [dil celkem]

Hotové soubory přeskočí, takže po změně textu namluví jen nové věty. Nahrávky, které už
v seznamu nejsou, smaže parametr --uklid. Model (OpenRAIL-M): duration_predictor.onnx,
text_encoder.onnx, vector_estimator.onnx, vocoder.onnx, tts.json, unicode_indexer.bin, voice.bin.
Licence chce, aby u nahrávek bylo napsané, že hlas vytvořil počítač (viz app.js, SND_NOTE).
"""
import json, os, subprocess, sys
import numpy as np
from text import norm

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "public", "audio")
STEPS = 8


def load(m, threads=1):
    import sherpa_onnx as s
    f = lambda n: os.path.join(m, n)
    st = s.OfflineTtsSupertonicModelConfig(f("duration_predictor.onnx"), f("text_encoder.onnx"), f("vector_estimator.onnx"),
                                           f("vocoder.onnx"), f("tts.json"), f("unicode_indexer.bin"), f("voice.bin"))
    return s, s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=st, num_threads=threads)))


MIN_TEMPO = 0.7


def tempo(text, seconds, speed):
    """Délka proti odhadu z počtu znaků; pod MIN_TEMPO je věta namluvená moc rychle na poslech pro studenty."""
    return seconds / (0.35 + len(norm(text)) * 0.062 / speed)


def say(s, tts, text, voice, speed, steps=STEPS):
    y, sr = speak(s, tts, text, voice, speed, steps)
    k = tempo(text, len(y) / sr, speed)
    if k < MIN_TEMPO:
        y, sr = speak(s, tts, text, voice, speed * max(0.6, k / 0.78), steps)
    return y, sr


def speak(s, tts, text, voice, speed, steps):
    g = s.GenerationConfig()
    g.sid, g.num_steps, g.speed, g.extra = voice, steps, speed, {"lang": "de"}
    a = tts.generate(norm(text), g)
    y, sr = np.array(a.samples, dtype=np.float32), a.sample_rate
    loud = np.where(np.abs(y) > 0.01)[0]  # ořízne ticho na krajích
    if len(loud):
        y = y[max(0, loud[0] - sr // 25): loud[-1] + sr // 8]
    v = y[np.abs(y) > 0.01]
    y = y * (0.11 / max(1e-4, np.sqrt((v ** 2).mean())))  # stejná hlasitost všech hlasů
    y = np.tanh(y * 1.05) * 0.95 if np.abs(y).max() > 0.95 else y
    k = sr // 100
    y[:k] *= np.linspace(0, 1, k); y[-k:] *= np.linspace(1, 0, k)
    return y, sr


def save(path, y, sr):
    tmp = path + ".part"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-ar", "24000",
                    "-c:a", "libmp3lame", "-b:a", "48k", "-map_metadata", "-1", "-f", "mp3", tmp], input=y.astype("<f4").tobytes(), check=True)
    os.replace(tmp, path)


def render(s, tts, it, steps=STEPS):
    if "parts" not in it:
        return say(s, tts, it["text"], it["voice"], it["speed"], steps)
    out = []
    for p in it["parts"]:
        y, sr = say(s, tts, p["text"], p["voice"], it["speed"], steps)
        out += [y, np.zeros(int(sr * 0.5), np.float32)]
    return np.concatenate(out[:-1]), sr


if __name__ == "__main__":
    items = json.load(open(sys.argv[1]))
    os.makedirs(OUT, exist_ok=True)
    if "--uklid" in sys.argv:
        want = {i["key"] + ".mp3" for i in items}
        for f in os.listdir(OUT):
            if f not in want:
                os.remove(os.path.join(OUT, f))
        sys.exit()
    part, total = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (0, 1)
    s, tts = load(sys.argv[2])
    for it in items[part::total]:
        path = os.path.join(OUT, it["key"] + ".mp3")
        if not os.path.exists(path):
            save(path, *render(s, tts, it))
