#!/usr/bin/env python3
"""Reads what `node trailer/shoot.mjs check TAG` wrote: does anybody slide, jump, shuffle or spin, and who stands inside whom? Draws the fight from above.
   python3 trailer/check.py out/trailer/TAG [SHOT ...]"""
import json, math, sys, pathlib
from PIL import Image, ImageDraw
d = pathlib.Path(sys.argv[1]); names = sys.argv[2:] or [p.stem for p in sorted(d.glob('*.json'))]
COL = ['#3a6ee0', '#e07020', '#7a3ab0', '#2a9a50', '#c03030', '#20a0b0', '#b0a020', '#905050', '#505090', '#e050a0', '#60c060', '#a0a0a0']
for name in names:
    L = json.load(open(d / f'{name}.json')); T = L['ticks']; stat = {}; prev = {}
    for i, row in enumerate(T):
        cells = {}
        for u in row:
            id, o, r, dd, a, act, sw, m, px, pz, x, z = u; s = stat.setdefault(o, dict(n=0, slide=0, tread=0, jump=0, flip=0, back=0, spin=0, side=0, inside=0, swing=0, way=0)); s['n'] += 1; s['way'] += m * 10
            if m > .03 and act != 'w': s['slide'] += 1
            if m < .006 and act == 'w': s['tread'] += 1
            cells.setdefault((int(x // .5), int(z // .5)), []).append(u)
            p = prev.get(id)
            if p:
                if math.hypot(px - p[10], pz - p[11]) > .02: s['jump'] += 1
                da = abs(math.atan2(math.sin(a - p[4]), math.cos(a - p[4])))
                if da > .55: s['spin'] += 1
                if (act == 'w') != (p[5] == 'w'): s['flip'] += 1
                if sw and not p[6]: s['swing'] += 1
                q = (p[10] - p[8], p[11] - p[9]); v = (x - px, z - pz); mm = math.hypot(*q) * math.hypot(*v)
                if m > .02 and p[7] > .02 and mm and (q[0] * v[0] + q[1] * v[1]) / mm < -.3: s['back'] += 1
            prev[id] = u
        if i % 5 == 0:
            for (cx, cz), l in cells.items():
                near = [w for ax in (-1, 0, 1) for az in (-1, 0, 1) for w in cells.get((cx + ax, cz + az), [])]
                for u in l:
                    big = L['mounted'].get(str(u[1]))
                    if any(w[0] != u[0] and math.hypot(w[10] - u[10], w[11] - u[11]) < (.5 if big else .3) for w in near): stat[u[1]]['inside'] += 5
    print('==', name, f'{len(T[0])} men, {len(T[-1])} left, {len(T) / 10:.1f} s of fight')
    for o, s in sorted(stat.items(), key=lambda k: int(k[0])):
        n = s['n']; f = lambda k: f"{100 * s[k] / n:5.1f}"; bad = [k for k in ('slide', 'tread', 'jump', 'back', 'spin', 'inside') if 100 * s[k] / n > 1] + (['flip'] if 100 * s['flip'] / n > 4 else [])
        a, b = sum(u[1] == o for u in T[0]), sum(u[1] == o for u in T[-1])
        print(f"{o:>3} {L['kinds'].get(str(o), '?'):12} {a:4}->{b:<4} speed {s['way'] / n:4.2f}  slide {f('slide')} tread {f('tread')} jump {f('jump')} back {f('back')} spin {f('spin')} startstop {f('flip')} inside {f('inside')}  blows/man/s {s['swing'] / n * 10:4.2f}  {'BAD: ' + ', '.join(bad) if bad else 'ok'}")
    pts = [u for row in T for u in row]; x0, x1 = min(u[2] for u in pts) - 3, max(u[2] for u in pts) + 3; y0, y1 = min(u[3] for u in pts) - 3, max(u[3] for u in pts) + 3
    for e, t in L['cams']: x0, x1, y0, y1 = min(x0, e[0] - 1), max(x1, e[0] + 1), min(y0, e[1] - 1), max(y1, e[1] + 1)
    k = min(620 / (x1 - x0), 520 / (y1 - y0)); w, h = int((x1 - x0) * k), int((y1 - y0) * k); im = Image.new('RGB', (w * 3 + 20, h), '#fff')
    for j, i in enumerate((0, len(T) // 2, len(T) - 1)):
        t = Image.new('RGB', (w, h), '#e9efe0'); g = ImageDraw.Draw(t); P = lambda r, dd: ((r - x0) * k, (dd - y0) * k)
        for u in T[i]:
            x, y = P(u[2], u[3]); q = k * (.45 if L['mounted'].get(str(u[1])) else .26); c = COL[u[1] % len(COL)]; g.ellipse((x - q, y - q, x + q, y + q), fill='#000' if u[6] else c); g.line((x, y, x + math.sin(u[4]) * q * 2.2, y + math.cos(u[4]) * q * 2.2), fill=c, width=1)
        e, to = L['cams'][j]; a = math.atan2(to[0] - e[0], to[1] - e[1]); f = math.atan(math.tan(math.radians(L['fov'] / 2)) * 2.353)
        for s in (-1, 1): x, y = P(e[0], e[1]); X, Y = P(e[0] + math.sin(a + s * f) * 14, e[1] + math.cos(a + s * f) * 14); g.line((x, y, X, Y), fill='#d00', width=2)
        im.paste(t, (j * (w + 10), 0))
    im.save(d / f'{name}.map.png')
