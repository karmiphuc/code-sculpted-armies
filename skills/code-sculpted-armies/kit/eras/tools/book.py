"""Makes eras/sounds from the takes of the local model: finds the hit, gives it the fall of a real shot, writes the book for mix.mjs.
  python eras/tools/book.py RAWDIR      (recipes: eras/sounds/recipes.json)
The model keeps every shot at full loudness for 100 to 200 ms, like an overloaded microphone. A real one falls at once and leaves only its echo. The curves say how many dB are left after how many ms"""
import json, sys, pathlib, subprocess
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
raw, home = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).resolve().parents[1] / 'sounds'
CURVE = {
 'rifle':  [(0, 0), (6, -1), (25, -8), (60, -15), (120, -21), (250, -27), (600, -35), (1500, -47), (3500, -65)],
 'heavy':  [(0, 0), (10, -1), (40, -6), (90, -12), (180, -18), (400, -25), (900, -33), (2000, -45), (4500, -65)],
 'gun':    [(0, 0), (8, -1), (30, -8), (70, -16), (140, -24), (300, -31), (700, -40), (1500, -52)],
 'pistol': [(0, 0), (5, -2), (18, -10), (45, -18), (100, -26), (250, -34), (700, -46), (1500, -60)],
 'muffled':[(0, 0), (5, -2), (20, -10), (60, -20), (120, -30), (300, -42), (600, -55)],
 'crack':  [(0, 0), (2, -2), (6, -12), (15, -22), (40, -32), (120, -45), (300, -60)],
 'blast':  [(0, 0), (30, -1), (110, -5), (300, -10), (700, -16), (1500, -24), (3000, -35), (5000, -55)],
 'motor':  [(0, 0), (25, -4), (90, -9), (300, -12), (900, -18), (1800, -28), (3000, -45)],
}
def db(v): return 20 * np.log10(np.maximum(v, 1e-6))
book = json.loads((home / 'recipes.json').read_text()); out = {}
for name, e in book['sounds'].items():
    files = []
    for k, r in enumerate(e['takes']):
        x, R = sf.read(raw / (r['take'] + '.wav')); x = x if x.ndim == 1 else x.mean(1)
        a = int(max(0, r.get('at', 0) - .03) * R); x = x[a:a + int((r.get('secs', 4.5) + .06) * R)].copy()
        x = sosfiltfilt(butter(8, 15000, fs=R, output='sos'), x)                       # the tone at 16 kHz
        x = sosfiltfilt(butter(2, r.get('hp', e.get('hp', 28)), 'high', fs=R, output='sos'), x)
        if r.get('lp', e.get('lp')): x = sosfiltfilt(butter(2, r.get('lp', e.get('lp')), fs=R, output='sos'), x)
        s = r.get('pitch', 1)
        if s != 1: x = np.interp(np.arange(0, len(x) - 1, s), np.arange(len(x)), x)
        curve = CURVE.get(r.get('curve', e.get('curve')))
        if curve:
            hit = int(np.argmax(np.abs(x[:int(.2 * R)]) > .3 * np.abs(x[:int(.2 * R)]).max())); lead = int(.0006 * R); x = x[max(0, hit - lead):].copy(); x[:lead] *= np.linspace(0, 1, lead)
            dry = x.copy(); n = int(.006 * R); lev = np.sqrt(np.convolve(x ** 2, np.ones(n) / n, 'same')); lev[:n] = lev[:n].max(); ms = np.arange(len(x)) / R * 1000
            want = np.interp(ms, *zip(*curve)); have = db(lev) - db(lev[:int(.02 * R)].max()); g = np.clip(want - have, -40, 9)
            m = int(.004 * R); g = np.convolve(np.pad(g, m, 'edge'), np.ones(m) / m, 'same')[m:-m]; x = x * 10 ** (g / 20)
            # The body: the same take deeper and duller, falling slower than the crack, pressed a little so it is felt on small speakers too
            if e.get('body'):
                q = np.interp(np.arange(0, len(x) * 1.0) * .62, np.arange(len(dry)), dry)[:len(x)]; q = sosfiltfilt(butter(2, [48, 420], 'band', fs=R, output='sos'), q)
                lev = np.sqrt(np.convolve(q ** 2, np.ones(2 * n) / 2 / n, 'same')); lev[:2 * n] = lev[:2 * n].max(); slow = [(t * e.get('hold', 2.2), v) for t, v in curve]
                g = np.clip(np.interp(ms, *zip(*slow)) - db(lev) + db(lev[:int(.03 * R)].max()), -40, 9); q = q * 10 ** (g / 20); q /= np.abs(q).max() + 1e-9
                q = np.tanh(q * 2.2) / np.tanh(2.2) * np.minimum(1, np.arange(len(q)) / (.0015 * R)); x = x + q * e['body'] * np.abs(x).max()
            # The first instant: a hard front of under a millisecond, which the model rounds off
            f = e.get('front', 0); t = np.arange(int(.004 * R)) / R
            if f: x[:len(t)] += f * np.abs(x[:int(.01 * R)]).max() * (np.exp(-t * 2600) - 1.5 * np.exp(-((t - .0008) * 1900) ** 2)) * np.minimum(1, t * R / 5)
        else:
            f = int(.004 * R); x[:f] *= np.linspace(0, 1, f)
        f = min(len(x) // 3, int(.12 * R)); x[-f:] *= np.linspace(1, 0, f) ** 2; x *= .95 / np.abs(x).max()
        fn = f'{name}-{k + 1}.ogg'; tmp = raw / '_tmp.wav'; sf.write(tmp, x, R, subtype='FLOAT'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(tmp), '-ac', '1', '-c:a', 'libvorbis', '-q:a', '5', str(home / fn)], check=True); files.append(fn); tmp.unlink()
    out[name] = dict(files=files, **{q: e[q] for q in ('gain', 'send', 'vary', 'max', 'lead') if q in e})
    if CURVE.get(e.get('curve')): out[name]['lead'] = 0
(home / 'book.json').write_text(json.dumps(dict(roles=book.get('roles', {}), echo=book.get('echo', 1), **({'air': book['air']} if 'air' in book else {}), **out), indent=1)); print(len(out), 'sounds', sum(f.stat().st_size for f in home.glob('*.ogg')) // 1000, 'kB')
