#!/usr/bin/env python3
"""What is heard under the song: python3 trailer/sound.py BOOK.json SONG.mp3 OUT.wav
   The song runs from its first to its last sample, and swells in at the beginning if the book asks for it ("rise"); cannon, the mine, volleys, steel, hooves and the war horn are made here and laid under it.
   "heard" in the book: [shot, seconds into the shot as cut, what, how loud, ...]"""
import json, subprocess, sys, wave
import numpy as np
SR = 44100; rng = np.random.default_rng(1683); book = json.load(open(sys.argv[1])); at, t = {}, 0.0
for n in book['cut']: at[n] = t; u = book['shots'][n]['use']; t += u[1] - u[0]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[2], '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
song = np.frombuffer(raw, '<f4').reshape(-1, 2).astype(float); rise = int(book.get('rise', 0) * SR) # "rise": seconds in which the song swells from almost nothing to its full strength
if rise: x = np.arange(rise) / rise; song = song.copy(); song[:rise] *= (10 ** (-30 * (1 - x) ** 1.6 / 20))[:, None]
q = round(book.get('before', 0) * SR); song = np.concatenate([np.zeros((q, 2)), song]) # "before": seconds of quiet ahead of the song
N = len(song); fx = np.zeros((N, 2)); far = np.zeros((N, 2))
def put(sig, sec, g, pan=0.0, room=.3):
    i = int(sec * SR); sig = sig[max(0, -i):]; i = max(0, i); s = sig[:max(0, N - i)]; a = (pan + 1) * np.pi / 4
    for c, k in ((0, np.cos(a)), (1, np.sin(a))): fx[i:i + len(s), c] += s * g * k * 1.414; far[i:i + len(s), c] += s * g * room
def band(x, lo, hi):
    f = np.fft.rfftfreq(len(x), 1 / SR); g = 1 / (1 + (lo / np.maximum(f, 1e-3)) ** 5) / (1 + (f / hi) ** 5); return np.fft.irfft(np.fft.rfft(x) * g, len(x))
T = lambda s: np.arange(int(s * SR)) / SR; noise = lambda s: rng.standard_normal(int(s * SR))
def cannon(big=1.0):
    x = T(3.4); ph = 2 * np.pi * np.cumsum(36 * big ** -.3 * (1 + 3 * np.exp(-x * 15))) / SR; n = noise(3.4)
    return np.tanh(2.4 * (np.sin(ph) * np.exp(-x * 1.9) + band(n, 30, 900) * np.exp(-x * 4) * 1.7 + band(n, 700, 6500) * np.exp(-x * 28)))
def shot(): x = T(.4); n = noise(.4); return np.tanh(3 * (band(n, 500, 9000) * np.exp(-x * 45) + band(n, 90, 700) * np.exp(-x * 16) * .7))
def steel():
    f0, x = rng.uniform(1600, 3300), T(.5); return (sum(a * np.sin(2 * np.pi * f0 * m * x + rng.uniform(0, 6)) * np.exp(-x * (9 + 5 * m)) for m, a in ((1, 1), (1.47, .7), (2.09, .5), (2.56, .4), (3.39, .3))) * .3 + band(noise(.5), 2500, 9500) * np.exp(-x * 60) * .4) * np.minimum(1, x * 900)
STEEL = [steel() for _ in range(14)]; HOOF = [np.sin(2 * np.pi * f * T(.12) * (1 + .5 * np.exp(-T(.12) * 60))) * np.exp(-T(.12) * 34) + band(noise(.12), 250, 1800) * np.exp(-T(.12) * 60) * .3 for f in rng.uniform(55, 105, 12)]
def horn(m, sec): # an ox horn: rough, a little flat at first, it swells
    x = T(sec); f = 440 * 2 ** ((m - 69) / 12) * (1 - .05 * np.exp(-x * 11)) * (1 + .003 * np.sin(2 * np.pi * 5.1 * x)); e = np.minimum(1, x / .10) * np.minimum(1, (sec - x) / .28); ph = 2 * np.pi * np.cumsum(f) / SR
    s = sum(np.sin(k * ph + .3 * k) * k ** -.55 * np.exp(-k * (.24 - .13 * e)) for k in range(1, 22)); return np.tanh((s * .55 + band(noise(sec), 300, 1800) * .05) * e * 1.2)
def gallop(sec, dens):
    s = np.zeros(int(sec * SR) + SR)
    for _ in range(dens):
        k, per, g = rng.uniform(0, .5), rng.uniform(.41, .49), rng.uniform(.3, 1)
        while k < sec:
            for o in (0, .09, .19): h = HOOF[rng.integers(12)]; i = int((k + o) * SR); s[i:i + len(h)] += h * g
            k += per
    return s[:int(sec * SR)] / np.sqrt(dens)
def drum(): x = T(1.6); ph = 2 * np.pi * np.cumsum(58 * (1 + .9 * np.exp(-x * 26))) / SR; return np.tanh(1.8 * (np.sin(ph) * np.exp(-x * 5) + band(noise(1.6), 60, 500) * np.exp(-x * 30) * .8)) # a great kettledrum, far away
def wind(sec): x = T(sec); return band(noise(sec), 110, 520) * (.55 + .3 * np.sin(x * .9) + .15 * np.sin(x * 2.3 + 1)) * 1.2
def swell(s, a, b): n = len(s); x = np.arange(n) / SR; return s * np.minimum(1, x / a) * np.minimum(1, (n / SR - x) / b)
for n, sec, what, g, *more in book['heard']:
    w = at[n] + sec
    if what == 'cannon': put(cannon(*more[:1]), w, g, more[1] if len(more) > 1 else 0, .5)
    elif what == 'drum': put(drum(), w, g, 0, .8)
    elif what == 'wind': put(swell(wind(more[0]), 1.5, 1.0), w, g, -.2, .2), put(swell(wind(more[0]), 1.5, 1.0), w, g, .2, .2)
    elif what == 'crackle': # muskets, each man for himself: for so long, so many shots, from which side
        for _ in range(more[1]): put(shot(), w + rng.uniform(0, more[0]), g * rng.uniform(.25, 1), (more[2] if len(more) > 2 else 0) + rng.uniform(-.4, .4), .5)
    elif what == 'volley':
        for _ in range(more[0]): put(shot(), w + abs(rng.normal(0, .035)), g * rng.uniform(.4, 1), rng.uniform(-.7, .7))
    elif what == 'fight':
        for _ in range(int(more[0] * more[1])): put(STEEL[rng.integers(14)], w + rng.uniform(0, more[0]), g * rng.uniform(.2, 1), rng.uniform(-.8, .8))
    elif what == 'horses': put(swell(gallop(more[0], more[1]), .3, .25), w, g, 0, .15)
    elif what == 'horn': put(horn(more[0], more[1]), w, g, more[2] if len(more) > 2 else 0, .9)
m = int(2.6 * SR); x = np.arange(m) / SR; L = 1 << (N + m).bit_length(); wet = np.zeros((N, 2))
for c in (0, 1): h = band(rng.standard_normal(m), 90, 3400) * np.exp(-x * 2.6) * np.minimum(1, x * 60); h /= np.sqrt((h ** 2).sum()); wet[:, c] = np.fft.irfft(np.fft.rfft(far[:, c], L) * np.fft.rfft(h, L), L)[:N]
under = (fx + wet) * .62; duck = np.convolve(np.abs(under).max(1)[::256], np.ones(24) / 24, 'same'); duck = np.repeat(duck, 256)[:N]; duck = np.pad(duck, (0, N - len(duck)), 'edge') # the song gives way a little to the loudest blows
mix = song * (1 - .22 * np.clip(duck, 0, 1))[:, None] * .90 + under; peak = np.abs(mix); mix = np.where(peak > .82, np.sign(mix) * (.82 + .17 * np.tanh((peak - .82) / .17)), mix)
w = wave.open(sys.argv[3], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32700).astype('<i2').tobytes()); w.close()
rms = lambda a: 20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9); print(sys.argv[3], round(N / SR, 3), 's; film', round(t, 3), 's; song', round(rms(song), 1), 'dB, laid under it', round(rms(under), 1), 'dB, limited', round(float((peak > .82).mean() * 100), 2), '%')
