"""Chatterbox Multilingual (MIT lisanslı, Resemble AI) ile cümle listesini seslendirir.

    ~/.macera-tts/bin/python -I tools/tts_chatterbox.py liste.json wav_klasörü

Kurulum (bir kez): python3.11 -m venv ~/.macera-tts && ~/.macera-tts/bin/pip install chatterbox-tts "setuptools<81"
Ayar "neşeli": exaggeration 0.8, cfg_weight 0.35.

Liste: [{lang, text, key}]. Var olan <key>.wav atlanır, yani yeniden çalıştırmak güvenli.
Süre beklenenin dışındaysa (kesik ya da uzayıp giden) başka tohumla 3 kez daha dener.
"""
import json, os, sys, time, torch, torchaudio

LISTE, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

_load = torch.load
torch.load = lambda *a, **k: _load(*a, **{**k, "map_location": torch.device("cpu")})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

dev = "mps" if torch.backends.mps.is_available() else "cpu"
m = ChatterboxMultilingualTTS.from_pretrained(device=torch.device(dev))
print("model hazır", dev, flush=True)


def sinir(text):
    n = len(text)
    return max(0.45, n * 0.035), max(2.4, n * 0.2)   # en kısa / en uzun makul süre (sn)


items = json.load(open(LISTE))
todo = [x for x in items if not os.path.exists(f"{OUT}/{x['key']}.wav")]
print(f"toplam {len(items)}, yapılacak {len(todo)}", flush=True)
t_all = time.time()
for n, it in enumerate(todo, 1):
    lo, hi = sinir(it["text"])
    best = None
    for deneme, seed in enumerate((7, 11, 23, 42)):
        torch.manual_seed(seed)
        wav = None
        t = it["text"]
        for metin in (t, t.rstrip("!.?") + ".", t.rstrip("!.?").upper() + "!", t.rstrip("!.?") + ", " + t.rstrip("!.?") + "!"):
            try:
                wav = m.generate(metin, language_id=it["lang"], exaggeration=0.8, cfg_weight=0.35)
                break
            except Exception as e:
                print("  hata:", repr(metin), type(e).__name__, flush=True)
        if wav is None:
            continue
        d = wav.shape[-1] / m.sr
        if best is None or abs(d - (lo + hi) / 2) < abs(best[1] - (lo + hi) / 2):
            best = (wav, d)
        if lo <= d <= hi:
            break
    if best is None:
        print(f"{n}/{len(todo)} {it['key']} ATLANDI", flush=True); continue
    torchaudio.save(f"{OUT}/{it['key']}.wav", best[0].cpu(), m.sr)
    durum = "" if lo <= best[1] <= hi else "  !! SÜRE ŞÜPHELİ"
    print(f"{n}/{len(todo)} {it['key']} {best[1]:.1f}sn deneme={deneme + 1}{durum}", flush=True)
print("bitti", round((time.time() - t_all) / 60, 1), "dk", flush=True)
