# Cuts the sheets for the judges: python eras/judges/sheets.py SHOTS OUT. Shape from scenes 0-2, colour from 3-5, small grey from all six.
from PIL import Image, ImageDraw, ImageFont
import json, os, sys
src, out = sys.argv[1:3]; f = ImageFont.load_default(18); COL, H = 11, 48
def sheet(tiles, p):
    w, h = tiles[0].size; S = Image.new('RGB', (COL * (w + 6), 4 * (h + 26)), 'white'); d = ImageDraw.Draw(S)
    for i, t in enumerate(tiles):
        x, y = i % COL * (w + 6), i // COL * (h + 26); S.paste(t, (x, y + 22)); d.text((x + 3, y), str(i + 1), fill='black', font=f)
    os.makedirs(os.path.dirname(p), exist_ok=True); S.save(p); os.utime(p, (1766600000,) * 2)
for n in range(6):
    K = json.load(open(f'{src}/{n}.key.json')); P = Image.open(f'{src}/{n}.png').convert('RGB'); M = Image.open(f'{src}/{n}.mask.png').convert('RGB'); T = dict(shape=[], grey=[], colour=[])
    for k in K:
        x, y = k['at']; b = (x - H, y - H - 16, x + H, y + H - 16); m = M.crop(b); q = Image.new('L', m.size, 255); q.putdata([0 if r > 150 and v > 150 and g < 110 else 255 for r, g, v in m.getdata()])
        T['shape'].append(q.resize((192, 192), Image.NEAREST).convert('RGB')); T['colour'].append(P.crop(b).resize((192, 192), Image.BICUBIC)); T['grey'].append(P.crop(b).convert('L').resize((H, H), Image.BOX).resize((192, 192), Image.NEAREST).convert('RGB'))
    n < 3 and sheet(T['shape'], f'{out}/s{n + 1}.png'); n > 2 and sheet(T['colour'], f'{out}/c{n - 2}.png'); sheet(T['grey'], f'{out}/g{n + 1}.png')
