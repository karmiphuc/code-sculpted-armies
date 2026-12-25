# Marks the role test: python eras/judges/grade.py ANSWERS.json SHOTS   answers: [{f, k, r: {sheets: [{sheet, answers: [{n, role}]}]}}], three judges to a form
# The majority of three counts (all three differ: wrong). Decoys are counted apart. sheet s1-3 = scenes 0-2, c1-3 = 3-5, g1-6 = 0-5
import json, math, sys
from collections import Counter, defaultdict
raw = json.load(open(sys.argv[1], encoding='utf8')); raw = raw if isinstance(raw, list) else raw['result']; raw = json.loads(raw) if isinstance(raw, str) else raw
name = {'crossbow': 'crossbowman', 'none': 'none of these'}
def scene(s): return int(s[1]) - 1 + (3 if s[0] == 'c' else 0)
def wilson(k, n, z=1.96): p = k / n; c = (p + z * z / 2 / n) / (1 + z * z / n); h = z * math.sqrt(p * (1 - p) / n + z * z / 4 / n / n) / (1 + z * z / n); return f'{100 * (c - h):.0f} to {100 * (c + h):.0f} %'
votes = defaultdict(dict)
for j in raw:
    for sh in j['r']['sheets']:
        for a in sh['answers']: votes[(j['f'], sh['sheet'].replace('.png', ''), a['n'])][j['k']] = a['role']
for form in ('colour', 'shape', 'grey'):
    ok, per, miss, solo, decoy, agree = 0, defaultdict(lambda: [0, 0]), Counter(), defaultdict(lambda: [0, 0]), [0, 0], defaultdict(list); n = 0
    for sh in sorted({k[1] for k in votes if k[0] == form}):
        for e in json.load(open(f'{sys.argv[2]}/{scene(sh)}.key.json')):
            v = votes[(form, sh, e['n'])]; true = name.get(e['role'], e['role']); top, c = Counter(v.values()).most_common(1)[0]; said = top if c > 1 else 'split'
            for a, b in ((1, 2), (1, 3), (2, 3)): a in v and b in v and agree[sh].append(v[a] == v[b])
            if true == 'none of these': decoy[0] += said == true; decoy[1] += 1; continue
            n += 1; ok += said == true; per[true][0] += said == true; per[true][1] += 1; said != true and miss.update([f'{true} taken for {said}'])
            for k, r in v.items(): solo[k][0] += r == true; solo[k][1] += 1
    print(f'{form}: {ok} of {n} = {100 * ok / n:.0f} % (range {wilson(ok, n)}), decoys {decoy[0]} of {decoy[1]}; single judges', ', '.join(f'{100 * a / b:.0f} %' for a, b in solo.values()), '; agreement by sheet', {s: f'{100 * sum(L) / len(L):.0f} %' for s, L in agree.items()})
    print('   ', {k: f'{a}/{b}' for k, (a, b) in per.items()}); print('   ', miss.most_common(6))
