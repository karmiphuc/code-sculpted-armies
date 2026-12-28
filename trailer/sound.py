#!/usr/bin/env python3
"""The sound of the film, made from nothing: python3 trailer/sound.py BOOK.json OUT.wav
   Reads the scenes and their lengths, so drums, cannon, volleys, steel and hooves fall where they are seen. "sound" on a scene: a list of [second, what, how loud]."""
import json, sys, wave
import numpy as np
SR = 44100; rng = np.random.default_rng(1683)
book = json.load(open(sys.argv[1])); shots = book['shots']
for q in shots.values(): q['from'] = q.get('use', [0])[0]; q['secs'] = q['use'][1] - q['use'][0] if 'use' in q else q['secs']; order = book.get('cut') or list(shots)
at, t = {}, 0.0
for n in order: at[n] = t; t += shots[n]['secs']
TOTAL = t; N = int((TOTAL + 1) * SR); dry = np.zeros((N, 2)); wet = np.zeros((N, 2)); music = np.zeros((N, 2)); mwet = np.zeros((N, 2))
def put(buf, sig, sec, gain=1.0, pan=0.0):
    i = int(sec * SR); j = max(0, -i); i = max(0, i); s = sig[j:j + max(0, N - i)]
    if len(s) == 0: return
    a = (pan + 1) * np.pi / 4; buf[i:i + len(s), 0] += s * gain * np.cos(a) * 1.414; buf[i:i + len(s), 1] += s * gain * np.sin(a) * 1.414
def band(x, lo, hi, soft=.35):
    f = np.fft.rfftfreq(len(x), 1 / SR); X = np.fft.rfft(x); g = np.ones_like(f)
    if lo: g *= 1 / (1 + (lo / np.maximum(f, 1e-3)) ** (2 / soft))
    if hi: g *= 1 / (1 + (f / hi) ** (2 / soft))
    return np.fft.irfft(X * g, len(x))
def T(sec): return np.arange(int(sec * SR)) / SR
def noise(sec): return rng.standard_normal(int(sec * SR))
def env(n, a, r):
    e = np.ones(n); A = min(n, int(a * SR)); R = min(n, int(r * SR)); e[:A] *= np.linspace(0, 1, A) ** 1.5; e[n - R:] *= np.linspace(1, 0, R) ** 1.5; return e
# ----- things that strike -----
def drum(f=46, big=1.0):
    x = T(2.2 * big); ph = 2 * np.pi * np.cumsum(f * (1 + 2.1 * np.exp(-x * 26))) / SR
    return (np.sin(ph) * np.exp(-x * 2.6 / big) + .45 * np.sin(2.31 * ph) * np.exp(-x * 9) + band(noise(2.2 * big), 180, 2600) * np.exp(-x * 42) * .8)
def snare(): x = T(.35); return band(noise(.35), 900, 7000) * np.exp(-x * 17) * .7 + np.sin(2 * np.pi * 185 * x) * np.exp(-x * 28) * .5
def cannon(big=1.0):
    x = T(4.0); ph = 2 * np.pi * np.cumsum(34 * big ** -.3 * (1 + 3 * np.exp(-x * 15))) / SR; n = noise(4.0)
    return np.tanh(2.6 * (np.sin(ph) * np.exp(-x * 1.8) * 1.2 + band(n, 30, 900) * np.exp(-x * 4.2) * 1.7 + band(n, 700, 6500) * np.exp(-x * 30) * 1.0)) * .8 + band(noise(4.0), 40, 260) * np.exp(-x * 1.3) * .7
def shot(): x = T(.5); n = noise(.5); return np.tanh(3 * (band(n, 400, 9000) * np.exp(-x * 46) + band(n, 90, 700) * np.exp(-x * 15) * .8)) * .55
def steel():
    f0 = rng.uniform(1500, 3300); d = rng.uniform(.18, .55); x = T(d * 2); s = np.zeros_like(x)
    for m, a in zip((1, 1.47, 2.09, 2.56, 3.39, 4.17), (1, .7, .55, .45, .3, .2)): s += a * np.sin(2 * np.pi * f0 * m * rng.uniform(.99, 1.01) * x + rng.uniform(0, 6)) * np.exp(-x * (5 + 4 * m) / d * .35)
    return (s * .22 + band(noise(d * 2), 2500, 9500) * np.exp(-x * 60) * .5) * np.minimum(1, x * 900)
def thud(): x = T(.22); return band(noise(.22), 120, 900) * np.exp(-x * 26) + np.sin(2 * np.pi * rng.uniform(70, 110) * x) * np.exp(-x * 24) * .6
def hoof(): x = T(.13); f = rng.uniform(55, 105); return np.sin(2 * np.pi * f * x * (1 + .6 * np.exp(-x * 60))) * np.exp(-x * 34) + band(noise(.13), 250, 1800) * np.exp(-x * 60) * .35
# ----- things that go on -----
def swell(sec, n=None): x = np.linspace(0, 1, n or int(sec * SR)); return x
def voicey(sec, vowel=((620, 90, 1), (1080, 110, .55), (2500, 180, .22))):
    n = noise(sec); return sum(band(n, c - w, c + w, .22) * a for c, w, a in vowel)
def crowd(sec):
    s = np.zeros(int(sec * SR))
    for _ in range(int(sec * 34)):
        d = rng.uniform(.18, .8); x = T(d); f = rng.uniform(105, 265) * (1 + rng.uniform(.05, .45) * np.sin(np.pi * x / d)); ph = 2 * np.pi * np.cumsum(f) / SR; src = sum(np.sin(k * ph + rng.uniform(0, 6)) / k ** .8 for k in range(1, 15)); v = rng.choice([500, 640, 760]); src = band(src, v - 190, v + 260, .25) + .5 * band(src, 1000, 1500, .25); i = rng.integers(0, max(1, len(s) - len(x))); s[i:i + len(x)] += src[:len(s) - i] * np.sin(np.pi * x / d) ** .7 * rng.uniform(.2, 1)
    return s / (np.abs(s).max() + 1e-9)
def gallop(sec, dens): # a mass of horses: many quick threes, blurred
    s = np.zeros(int(sec * SR))
    for _ in range(int(dens)):
        ph, per = rng.uniform(0, .5), rng.uniform(.40, .50); g = rng.uniform(.25, 1)
        k = ph
        while k < sec - .5:
            for o in (0, .09, .19):
                h = hoof(); i = int((k + o + rng.normal(0, .008)) * SR); s[i:i + len(h)] += h[:len(s) - i] * g * rng.uniform(.6, 1)
            k += per * rng.uniform(.97, 1.03)
    return s / np.sqrt(max(1, dens)) + band(noise(sec), 22, 85) * .5
# ----- music -----
def note(m): return 440 * 2 ** ((m - 69) / 12)
def strings(ms, sec, bright=900, a=.5, r=.9):
    x = T(sec); s = np.zeros((len(x), 2))
    for m in ms:
        for v in range(5):
            f = note(m) * 2 ** (rng.normal(0, 5) / 1200); ph = 2 * np.pi * np.cumsum(f * (1 + .0028 * np.sin(2 * np.pi * rng.uniform(4.7, 5.8) * x + rng.uniform(0, 6)))) / SR + rng.uniform(0, 6)
            w = sum(np.sin(k * ph) / k for k in range(1, 13)); p = rng.uniform(0, 1); s[:, 0] += w * (1 - p); s[:, 1] += w * p
    for c in (0, 1): s[:, c] = band(s[:, c], 40, bright)
    return s * env(len(x), a, r)[:, None] / (2.2 * np.sqrt(len(ms) * 5))
def choir(ms, sec, a=.7, r=1.1):
    x = T(sec); s = np.zeros((len(x), 2))
    for m in ms:
        for v in range(6):
            f = note(m) * 2 ** (rng.normal(0, 9) / 1200); ph = 2 * np.pi * np.cumsum(f * (1 + .005 * np.sin(2 * np.pi * rng.uniform(4.6, 6) * x + rng.uniform(0, 6)))) / SR + rng.uniform(0, 6); w = sum(np.sin(k * ph) / k ** .75 for k in range(1, 20)); w = band(w, 480, 760, .25) + .6 * band(w, 980, 1300, .25) + .22 * band(w, 2300, 2900, .3); p = rng.uniform(0, 1); s[:, 0] += w * (1 - p); s[:, 1] += w * p
    return s * env(len(x), a, r)[:, None] / (1.2 * np.sqrt(len(ms) * 6))
def horn(m, sec, bright=1.0):
    x = T(sec); e = env(len(x), .05, min(.35, sec * .4)); s = np.zeros_like(x)
    for v in range(4):
        f = note(m) * 2 ** (rng.normal(0, 4) / 1200); ph = 2 * np.pi * np.cumsum(f * (1 - .02 * np.exp(-x * 30))) / SR; s += sum(np.sin(k * ph) / k ** (1.0 + .5 * np.exp(-3 * e[len(e) // 4]) / bright) * np.exp(-k * .10 / bright) for k in range(1, 15))
    return np.tanh(s * e * .5) * .55
def mput(sig, sec, g, w=.35):
    i = int(sec * SR); s = sig[:max(0, N - i)]; music[i:i + len(s)] += s * g; mwet[i:i + len(s)] += s * g * w
def hput(m, sec, d, g, pan=0): h = horn(m, d); put(music, h, sec, g, pan); put(mwet, h, sec, g * .6, pan)
exec(open(sys.argv[1].rsplit('/', 1)[0] + '/' + book['score']).read())
# ----- the room -----
def room(sec, dark):
    n = int(sec * SR); x = np.arange(n) / SR; o = np.zeros((n, 2))
    for c in (0, 1): o[:, c] = band(rng.standard_normal(n), 90, dark) * np.exp(-x * 6.2 / sec) * np.minimum(1, x * 60)
    return o / np.sqrt((o ** 2).sum(0))
def conv(x, h):
    n = len(x) + len(h); L = 1 << (n - 1).bit_length(); return np.stack([np.fft.irfft(np.fft.rfft(x[:, c], L) * np.fft.rfft(h[:, c], L), L)[:len(x)] for c in (0, 1)], 1)
mix = dry + conv(wet + dry * .16, room(3.2, 3200)) * .9 + (music + conv(mwet, room(4.2, 4200)) * .9)
fade = np.ones(N); k = int(1.6 * SR); e = int(TOTAL * SR); fade[e - k:e] = np.linspace(1, 0, k) ** 1.3; fade[e:] = 0; mix *= fade[:, None]
# loud, but never broken: a slow hand on the level, then a soft ceiling
lev = np.sqrt(np.maximum(1e-9, np.convolve((mix ** 2).mean(1)[::64], np.ones(400) / 400, 'same'))); lev = np.repeat(lev, 64)[:N]; lev = np.pad(lev, (0, N - len(lev)), 'edge'); mix *= ((.17 / np.maximum(lev, .035)) ** .45)[:, None]; mix = np.tanh(mix * 1.15) * .92
w = wave.open(sys.argv[2], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix[:e] * 32000).astype('<i2').tobytes()); w.close(); print(sys.argv[2], round(TOTAL, 2), 's, loudest', round(float(np.abs(mix).max()), 3))
