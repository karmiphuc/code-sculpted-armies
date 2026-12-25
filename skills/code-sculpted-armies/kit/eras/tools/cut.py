"""Cut single sounds out of long takes and measure them.   python eras/tools/cut.py RAWDIR OUTDIR
Every hit in a take becomes one file name-seed-n.wav (48 kHz mono) and one line in list.json:
 last    1: nothing follows within 0.6 s, its own echo is whole. at  second in the take          peak   loudest sample, 1 is full
 rise    ms from 10 to 90 % of the peak: a shot is under 2, a thud over 5
 over    dB of the first 50 ms above the noise before it: a clean take has over 30
 low, mid, high  share of the energy under 200 Hz, 200-2000, above 2000 in the first 80 ms
 tail    s until it has sunk by 30 dB     flat   share of samples pressed against the top (clipped)"""
import sys, json, pathlib
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt
raw, out = map(pathlib.Path, sys.argv[1:3]); out.mkdir(parents=True, exist_ok=True); rows = []
for f in sorted(raw.glob('*.wav')):
    x, R = sf.read(f, always_2d=True); x = x.mean(1); n = R // 1000   # frames of 1 ms
    x = sosfiltfilt(butter(8, 15000, fs=R, output='sos'), x)   # the model leaves a tone at 16 kHz in every loud sound
    e = np.convolve(sosfilt(butter(2, 1500, 'high', fs=R, output='sos'), x) ** 2, np.ones(3 * n) / 3 / n, 'same')[::n] + 1e-9
    full = np.convolve(x ** 2, np.ones(3 * n) / 3 / n, 'same')[::n] + 1e-9
    hdb = 10 * np.log10(e); db = 10 * np.log10(full); top = hdb.max(); hits = []
    # A new hit: the high part jumps by 7 dB over the mean of the 20 ms before it, so shots inside a burst are found too
    for i in range(1, len(hdb) - 3):
        was = 10 * np.log10(e[max(0, i - 22):max(1, i - 2)].mean())
        if hdb[i] > top - 24 and hdb[i] - was > 7 and hdb[i] >= hdb[max(0, i - 2):i + 1].max() and (not hits or i - hits[-1] > 45): hits.append(i)
    for k, h in enumerate(hits):
        a = max(0, h * n - R // 200); b = hits[k + 1] * n - R // 125 if k + 1 < len(hits) else len(x); more = k + 1 < len(hits); c = x[a:min(b, a + int(4.5 * R))].copy()
        if len(c) < R // 33: continue
        p = np.abs(c[:R // 5]); m = int(p.argmax()); pk = float(p[m]); env = np.maximum.accumulate(p[:m + 1]); rise = (m - int(np.argmax(env > pk * .1))) if m else 0; rise = (int(np.argmax(env >= pk * .9)) - int(np.argmax(env >= pk * .1))) / R * 1000
        w = c[:int(.08 * R)]; S = np.abs(np.fft.rfft(w)) ** 2; F = np.fft.rfftfreq(len(w), 1 / R); T = S.sum() + 1e-12
        before = x[max(0, a - R // 20):a]; noise = 10 * np.log10((before ** 2).mean() + 1e-9) if len(before) else -90
        d = db[h:h + (b - a) // n]; peakdb = d[:40].max() if len(d) else 0; q = np.nonzero(d > peakdb - 30)[0]
        fade = min(len(c), R // 25); c[-fade:] *= np.linspace(1, 0, fade)
        name = f'{f.stem}-{k}'; sf.write(out / (name + '.wav'), c, R)
        rows.append(dict(name=name, last=int(not more or hits[k + 1] - h > 600), at=round(a / R, 2), secs=round(len(c) / R, 2), peak=round(pk, 2), rise=round(rise, 1), over=round(float(10 * np.log10((c[:R // 20] ** 2).mean() + 1e-9) - noise)), low=round(float(S[F < 200].sum() / T), 2), mid=round(float(S[(F >= 200) & (F < 2000)].sum() / T), 2), high=round(float(S[F >= 2000].sum() / T), 2), tail=round(float((q[-1] if len(q) else 0) * n / R), 2), flat=round(float((np.abs(c) > .985 * np.abs(c).max()).mean() * 1000), 2)))
(out / 'list.json').write_text(json.dumps(rows, indent=0))
for r in rows: print(' '.join(f'{k} {v}' if k != 'name' else str(v).ljust(13) for k, v in r.items()))
