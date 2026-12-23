# One labelled sheet per faction from the studio's line-ups, stacked: python tools/look/sheet.py OUT.jpg realm "Title=tag" "Title=tag" ...
import sys, json, os
from PIL import Image, ImageDraw, ImageFont
out, realm, rows = sys.argv[1], sys.argv[2], [a.split('=', 1) for a in sys.argv[3:]]
root = os.path.join(os.path.dirname(__file__), '..', '..', 'shots', 'look')
font = lambda n, b=False: ImageFont.load_default(n)
at = {t: json.load(open(f'{root}/{t}/line-{realm}.json', encoding='utf8')) for _, t in rows}
pts = [p for a in at.values() for p in a]
box = (max(0, int(min(p[1] for p in pts) - 150)), max(0, int(min(p[2] for p in pts) - 480)), min(3840, int(max(p[1] for p in pts) + 190)), min(2160, int(max(p[2] for p in pts) + 130)))
w, h = box[2] - box[0], box[3] - box[1]
sheet = Image.new('RGB', (w, (h + 90) * len(rows)), '#10191d')
d = ImageDraw.Draw(sheet)
for i, (title, tag) in enumerate(rows):
    y = i * (h + 90)
    sheet.paste(Image.open(f'{root}/{tag}/line-{realm}.png').convert('RGB').crop(box), (0, y + 90))
    d.text((36, y + 18), title, font=font(46, True), fill='#efd9a4')
    for name, x, z in at[tag]:
        f = font(24); tw = d.textlength(name, font=f)
        d.text((x - box[0] - tw / 2, y + 90 + z - box[1] + 22), name, font=f, fill='white', stroke_width=3, stroke_fill='#10191d')
sheet = sheet.resize((int(w * .72), int(sheet.height * .72)), Image.LANCZOS)
sheet.save(out, quality=88); print(out, sheet.size)
