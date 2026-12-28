# The score of Vienna, 1683: what is heard, scene by scene. Read by sound.py
S_, E_ = (lambda n: at[n]), (lambda n: at[n] + shots[n]['secs']); has = lambda n: n in at
Dm, Bb, Gm, A_, F_, C_, D_ = [38, 45, 50, 53, 57], [34, 46, 50, 53, 58], [31, 43, 50, 55, 58], [33, 45, 49, 52, 57], [29, 41, 48, 53, 57], [36, 43, 48, 52, 55], [38, 45, 50, 54, 57]
def bed(sec, dur, g, lo, hi, pan=0): x = band(noise(dur), lo, hi) * env(int(dur * SR), min(.8, dur / 3), min(.8, dur / 3)); put(dry, x, sec, g, pan)
def fight(a, b, g, dens):
    d = b - a; c = crowd(d) * env(int(d * SR), .25, .3); put(dry, c, a, g * .30, -.2); put(wet, c, a, g * .30, .3)
    for _ in range(int(d * dens)):
        s = rng.uniform(a, b - .1); p = rng.uniform(-.8, .8); q = g * rng.uniform(.15, 1) ** 1.6; put(dry, steel() if rng.random() < .62 else thud(), s, q * .42, p); put(wet, steel(), s, q * .10, p)
def boom(sec, g=1, big=1.0, pan=0): c = cannon(big); put(dry, c, sec, g * .8, pan); put(wet, c, sec, g * .55, -pan)
def volley(sec, n, spread, g=1):
    for _ in range(n): p = rng.uniform(-.7, .7); s = shot(); u = sec + abs(rng.normal(0, spread)); put(dry, s, u, g * rng.uniform(.4, 1) * .75, p); put(wet, s, u, g * .28, -p)
def horses(a, b, dens, g, rise=.4, fall=.4): d = b - a; k = gallop(d + .5, dens)[:int(d * SR)] * env(int(d * SR), rise, fall); put(dry, k, a, g, -.25); put(dry, np.roll(k, 900), a, g, .25); put(wet, k, a, g * .3)
def hit(sec, g=1, big=1.0): x = drum(46, big); put(music, x, sec, g); put(mwet, x, sec, g * .6)
# ---- the wind, and the siege
bed(0, TOTAL, .05, 120, 700)
a0, a1 = 0, S_('c2'); seq = [Dm, Dm, Bb, Gm, A_]; step = (S_('hold') - 0) / 5
for i, ch in enumerate(seq): mput(strings(ch[:3], step + .9, 420), i * step, .50)
for n in ('siege',):
    for k, s in enumerate(np.arange(.9, shots[n]['secs'], 1.05)): boom(S_(n) + s, .34 + .10 * (k % 2), .8, rng.uniform(-.6, .6))
    put(dry, crowd(shots[n]['secs']) * env(int(shots[n]['secs'] * SR), 1, .5), S_(n), .07)
for s in book.get('booms', []): boom(S_(s[0]) + s[1], s[2], s[3])
b = S_('siege') + .2
while b < S_('hold') - .3: hit(b, .55); hit(b + .42, .28, .7); b += 2.05
# the breach: the drums quicken, the strings climb
h0, h1 = S_('hold'), S_('c2'); L = [Dm, Dm, Bb, Bb, Gm, Gm, A_, A_]; st = (h1 - h0) / len(L)
for i, ch in enumerate(L):
    mput(strings(ch, st + .7, 700 + 160 * i, .25), h0 + i * st, .50 + .05 * i)
    if i >= 3: mput(choir([m + 12 for m in ch[1:4]], st + .6, .4), h0 + i * st, .16 + .05 * i)
b, k = h0 + .1, 0
while b < h1 - 1.4:
    f = (b - h0) / (h1 - h0); beat = .52 - .14 * f; hit(b, (.62 if k % 4 == 0 else .34) * (.8 + .5 * f), 1 if k % 4 == 0 else .6)
    if f > .25 and k % 2: put(music, snare(), b + beat / 2, .16 + .2 * f)
    b += beat; k += 1
if has('rush'): bed(S_('rush'), shots['rush']['secs'] + .3, .25, 30, 220); put(dry, crowd(shots['rush']['secs']) * np.linspace(.15, 1, int(shots['rush']['secs'] * SR)), S_('rush'), .34)
if has('volley'):
    for v in book.get('volleys', [[.95, 8], [1.45, 8]]): volley(S_('volley') + v[0], v[1] * 2, .05, 1)
    put(dry, crowd(shots['volley']['secs']), S_('volley'), .22)
for n, g, q in (('press', .9, 15), ('stand', 1.0, 17), ('all', .5, 14), ('falter', .75, 10)):
    if has(n): fight(S_(n), E_(n), g, q)
if has('all'):
    for s in np.arange(.8, shots['all']['secs'], 1.6): boom(S_('all') + s, .3, .8, rng.uniform(-.5, .5))
# ---- silence, wind, and one horn from the hills
r = S_('ridge'); bed(S_('c2') - .3, shots['c2']['secs'] + shots['ridge']['secs'], .16, 200, 1300)
hput(50, 1.5, r + .5, .50) if False else None
for m, d, s, g in ((50, 1.1, .5, .42), (57, 1.9, 1.5, .52), (50, .5, 3.3, .42), (57, .5, 3.75, .48), (62, 2.3, 4.2, .62)): put(music, horn(m, d), r + s, g); put(mwet, horn(m, d), r + s, g * 1.1)
mput(strings(Dm[:3], shots['ridge']['secs'] + 1, 380, 2.5), r, .40)
k = S_('king'); mput(choir([50, 57, 62, 65], shots['king']['secs'] + .8, 1.5), k, .42); mput(strings(Bb, shots['king']['secs'] + .6, 700, 1.2), k, .5)
l = S_('lances'); dl = shots['lances']['secs']; mput(strings(A_, dl + .2, 1300, dl * .8, .15), l, .7); mput(choir([57, 61, 64, 69], dl + .1, dl * .8, .15), l, .5)
s = 0
while s < dl - .1: f = s / dl; put(music, drum(52, .5), l + s, .10 + .50 * f * f); s += .26 - .14 * f
horses(l + dl * .45, l + dl + .1, 26, .5, 1.2, .1); put(wet, sum(np.pad(steel(), (0, SR * 2))[:SR * 2] for _ in range(6)), l + dl * .55, .10)
# ---- the charge: six beats to the bar, horns over everything
c0 = E_('lances'); c1 = S_('after'); bar = 1.44; bars = max(1, round((c1 - c0) / bar)); bar = (c1 - c0) / bars; six = bar / 6
prog = [Dm, Bb, F_, C_, Dm, Bb, Gm, A_]; tune = [[(0, 62, 3), (3, 69, 3)], [(0, 65, 2), (2, 67, 1), (3, 70, 3)], [(0, 69, 3), (3, 65, 2), (5, 67, 1)], [(0, 67, 4), (4, 64, 2)], [(0, 62, 3), (3, 74, 3)], [(0, 74, 2), (2, 72, 1), (3, 70, 3)], [(0, 70, 2), (2, 69, 1), (3, 67, 3)], [(0, 69, 6)]]
for i in range(bars):
    b = c0 + i * bar; ch = prog[i % 8]; q = min(1, .75 + .06 * i)
    mput(strings(ch, bar + .35, 1900, .06, .3), b, .52 * q); mput(choir([m + 12 for m in ch[1:4]], bar + .3, .12, .3), b, .40 * q)
    for j in range(6): # the strings gallop
        s_ = strings([ch[1] + 12, ch[2] + 12] if j % 3 else [ch[0] + 12, ch[1] + 12], six * .95, 2600, .01, .06); mput(s_, b + j * six, .50 * q * (1 if j % 3 == 0 else .62), .15)
        hit(b + j * six, (.95 if j == 0 else .62 if j == 3 else .22) * q, 1.1 if j == 0 else .6)
        if j in (2, 5): put(music, snare(), b + j * six, .22 * q)
    for o, m, d in tune[i % 8]: hput(m, d * six * 1.02, b + o * six, .62 * q, -.15); hput(m - 12, d * six * 1.02, b + o * six, .34 * q, .2)
for n, dens, g in (('turn', 10, .25), ('gallop', 60, .9), ('front', 90, 1.1), ('camp', 80, 1.0), ('strike', 70, .85), ('sweep', 70, .7)):
    if has(n): horses(S_(n) - .1, E_(n) + .1, dens, g, .12 if n != 'front' else 1.2, .12)
hit(c0, 1.2, 1.4)
for n, a, g, q in (('camp', 1.2, .5, 9), ('strike', .9, 1.0, 20), ('sweep', .4, .8, 18)):
    if has(n): fight(S_(n) + a, E_(n), g, q)
if has('strike'): boom(S_('strike') + 1.6, .55, 1.3)
# ---- the evening after: the same horn, in the major
e = S_('after'); d = shots['after']['secs']; hit(e, 1.3, 1.6); mput(strings(D_, d * .62, 1500, .1, 1.6), e, .8); mput(choir([50, 57, 62, 66, 69], d * .62, .2, 1.8), e, .62)
for m, dd, s, g in ((62, 1.0, .3, .5), (69, 1.8, 1.2, .55), (74, 3.2, 2.9, .6)): put(music, horn(m, dd), e + s, g); put(mwet, horn(m, dd), e + s, g * 1.1)
mput(strings(D_, d * .5, 700, 1.5, 2.2), e + d * .5, .55); hit(e + d * .52, 1.0, 1.7); bed(e, d, .14, 200, 1300)
