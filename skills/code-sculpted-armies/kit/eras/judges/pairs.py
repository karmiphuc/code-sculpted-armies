# python eras/judges/pairs.py OUT            joins the pictures of each pair;  python eras/judges/pairs.py OUT ANSWERS.json   marks the answers [{k, r: {pairs: [{pair, better}]}}]
import json, os, sys
from collections import Counter, defaultdict
out = sys.argv[1]; K = json.load(open(f'{out}/key.json'))
if len(sys.argv) < 3:
    from PIL import Image, ImageDraw, ImageFont
    f = ImageFont.load_default(30)
    for k in K:
        g = Image.open(f"{out}/raw/{k['scene']}-good.png").convert('RGB'); o = g if k['what'] == 'same' else Image.open(f"{out}/raw/{k['scene']}-{k['what']}.png").convert('RGB'); a, b = (g, o) if k['good'] != 'B' else (o, g)
        S = Image.new('RGB', (2020, 690), 'white'); S.paste(a, (0, 50)); S.paste(b, (1020, 50)); d = ImageDraw.Draw(S); d.text((10, 6), f"pair {k['pair']}   A", fill='black', font=f); d.text((1030, 6), 'B', fill='black', font=f); p = f"{out}/room/{k['pair']:02d}.png"; S.save(p); os.utime(p, (1766600000,) * 2)
else:
    raw = json.load(open(sys.argv[2], encoding='utf8')); raw = raw if isinstance(raw, list) else raw['result']; raw = json.loads(raw) if isinstance(raw, str) else raw; V = defaultdict(list)
    for j in raw:
        for a in j['r']['pairs']: V[a['pair']].append(a['better'])
    found, kinds, first, all_ = 0, defaultdict(lambda: [0, 0]), 0, 0
    for k in K:
        for v in V[k['pair']]: all_ += 1; first += v == 'A'
        if k['good']: ok = Counter(V[k['pair']]).most_common(1)[0][0] == k['good']; found += ok; kinds[k['what']][0] += ok; kinds[k['what']][1] += 1
    n = sum(b for a, b in kinds.values()); print(f'spoiled twins found {found} of {n} (at least 32 of 40)', {k: f'{a}/{b}' for k, (a, b) in kinds.items()}); print(f'first picture chosen in {100 * first / all_:.0f} % of {all_} answers (40 to 60)'); print('same pairs:', Counter(v for k in K if not k['good'] for v in V[k['pair']]))
