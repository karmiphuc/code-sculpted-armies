# python tools/troops/blind.py TAG   builds the numbered sheet from blind.mjs output
import sys,json
from PIL import Image,ImageDraw
t=sys.argv[1];K=json.load(open(f'out/troops/blind-{t}.json'));im=Image.open(f'shots/troops/{t}/blind.png').convert('RGB')
S=3;w,h=60,78;o=Image.new('RGB',(10*w*S//2+0,4*h*S//2+0),'black')
S=2;o=Image.new('RGB',(10*(w*S+4),4*(h*S+4)),'black');d=ImageDraw.Draw(o)
for i,k in enumerate(K):
    x,y=k['at'];c=im.crop((x-w//2,y-h+18,x+w//2,y+18)).resize((w*S,h*S),Image.LANCZOS);px,py=(i%10)*(w*S+4),(i//10)*(h*S+4);o.paste(c,(px,py));d.text((px+3,py+2),str(k['n']),fill='white')
o.save(f'shots/troops/{t}/blind-sheet.png')
