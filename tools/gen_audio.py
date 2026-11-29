"""Genera el audio grabado de la app con Piper (voz alemana Thorsten, CC0).
Agrupa los MP3 en paquetes de ~1,5 MB y crea un índice texto -> (paquete, inicio, longitud)."""
import io, json, os, subprocess, sys, wave, time
from piper import PiperVoice, SynthesisConfig

# Uso: node tools/extract_audio_lines.js lines.json && python3 tools/gen_audio.py lines.json de_DE-thorsten-high.onnx de_DE-kerstin-low.onnx [carpeta] [velocidad] [prefijo]
#   versión lenta: ... audio 1.45 s-
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[4] if len(sys.argv) > 4 else os.path.join(ROOT, 'audio')
# Velocidad: 1.1 = normal (10 % más lenta que la voz original); 1.45 = versión lenta.
LENGTH = float(sys.argv[5]) if len(sys.argv) > 5 else 1.1
PREFIX = sys.argv[6] if len(sys.argv) > 6 else ''
INDEX = 'index-slow.json' if PREFIX else 'index.json'
os.makedirs(OUT, exist_ok=True)
lines = json.load(open(sys.argv[1], encoding='utf-8'))
groups = list(dict.fromkeys(i['g'] for i in lines))
lines.sort(key=lambda i: groups.index(i['g']))  # agrupa por paquete
voices = {'m': PiperVoice.load(sys.argv[2]), 'f': PiperVoice.load(sys.argv[3])}

def mp3(text, v='m'):
    b = io.BytesIO()
    with wave.open(b, 'wb') as w:
        # 10 % más lenta que la voz original: más clara para estudiantes, sin estirar el audio después
        voices[v].synthesize_wav(text, w, syn_config=SynthesisConfig(length_scale=LENGTH))
    # Piper genera una voz con mucho grave y poca presencia, y normalizada al máximo (0 dBFS).
    # Ecualización para claridad (menos graves, +4 dB en 3,2 kHz, +2 dB en 7 kHz) y limitador
    # a -6 dBFS para que el MP3 no se recorte. 96 kbps.
    r = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-f', 'wav', '-i', 'pipe:0',
                        '-af', 'highpass=f=90,equalizer=f=200:t=q:w=1:g=-3,equalizer=f=3200:t=q:w=1:g=4,equalizer=f=7000:t=q:w=1:g=2,volume=-3dB,alimiter=limit=0.5:level=false', '-ac', '1', '-ar', '22050',
                        '-c:a', 'libmp3lame', '-b:a', '96k', '-f', 'mp3', 'pipe:1'],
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
        cur_name = f"{PREFIX}{g.lower()}-{sum(1 for p in packs if p.startswith(PREFIX + g.lower() + '-')) + 1}.mp3"
    data = mp3(item['t'], item.get('v', 'm'))
    index[item['t']] = [cur_name, len(cur), len(data)]
    cur.extend(data)
    if n % 500 == 0:
        print(n, round(time.time() - t0), 's', flush=True)
flush()
with open(os.path.join(OUT, INDEX), 'w', encoding='utf-8') as f:
    json.dump(index, f, ensure_ascii=False, separators=(',', ':'))
total = sum(os.path.getsize(os.path.join(OUT, p)) for p in packs)
print('clips', len(index), 'packs', len(packs), 'MB', round(total / 1e6, 1), 'time', round(time.time() - t0), 's')
