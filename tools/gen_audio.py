"""Genera el audio grabado de la app con Piper (voz alemana Thorsten, CC0).
Agrupa los MP3 en paquetes de ~1,5 MB y crea un índice texto -> (paquete, inicio, longitud)."""
import io, json, os, subprocess, sys, wave, time
from piper import PiperVoice

# Uso: node tools/extract_audio_lines.js lines.json && python3 tools/gen_audio.py lines.json thorsten.onnx kerstin.onnx
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'audio')
os.makedirs(OUT, exist_ok=True)
lines = json.load(open(sys.argv[1], encoding='utf-8'))
groups = list(dict.fromkeys(i['g'] for i in lines))
lines.sort(key=lambda i: groups.index(i['g']))  # agrupa por paquete
voices = {'m': PiperVoice.load(sys.argv[2]), 'f': PiperVoice.load(sys.argv[3])}

def mp3(text, v='m'):
    b = io.BytesIO()
    with wave.open(b, 'wb') as w:
        voices[v].synthesize_wav(text, w)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-f', 'wav', '-i', 'pipe:0',
                        '-ac', '1', '-ar', '22050', '-c:a', 'libmp3lame', '-b:a', '40k', '-f', 'mp3', 'pipe:1'],
                       input=b.getvalue(), capture_output=True, check=True)
    return r.stdout

CAP = 1_500_000
index, packs = {}, []
cur, cur_name, cur_group = bytearray(), None, None
def flush():
    global cur
    if cur:
        with open(os.path.join(OUT, cur_name), 'wb') as f:
            f.write(cur)
        packs.append(cur_name)
    cur = bytearray()

t0 = time.time()
for n, item in enumerate(lines):
    g = item['g']
    if g != cur_group or len(cur) > CAP:
        flush()
        cur_group = g
        cur_name = f"{g.lower()}-{sum(1 for p in packs if p.startswith(g.lower() + '-')) + 1}.mp3"
    data = mp3(item['t'], item.get('v', 'm'))
    index[item['t']] = [cur_name, len(cur), len(data)]
    cur.extend(data)
    if n % 500 == 0:
        print(n, round(time.time() - t0), 's', flush=True)
flush()
with open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8') as f:
    json.dump(index, f, ensure_ascii=False, separators=(',', ':'))
total = sum(os.path.getsize(os.path.join(OUT, p)) for p in packs)
print('clips', len(index), 'packs', len(packs), 'MB', round(total / 1e6, 1), 'time', round(time.time() - t0), 's')
