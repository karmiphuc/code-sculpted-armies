"""Draws the last frame of the Vienna film: python3 trailer/endcard.py Cinzel.ttf   writes title-three.png (Cinzel by Natanael Gama, SIL Open Font License; the mark is that of three.js, from its repository, MIT)"""
import os,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
K=2; W,H=1920*K,816*K; HERE=os.path.dirname(os.path.abspath(__file__))
def font(size,weight): f=ImageFont.truetype(sys.argv[1],int(size*K)); f.set_variation_by_axes([weight]); return f
ink=Image.new('L',(W,H),0); g=ImageDraw.Draw(ink)
def text(y,s,size,weight,gap,level=255): # letters set one by one, with air between them
    f=font(size,weight); w=[f.getlength(c) for c in s]; x=(W-sum(w)-gap*K*(len(s)-1))/2
    for c,a in zip(s,w): g.text((x,y*K),c,font=f,fill=level,anchor='ls'); x+=a+gap*K
# the mark of three.js: one great triangle, cut into smaller ones
P=[[(63.02,200.61),(19.807,25.67),(193.037,75.544)],[(106.39,50.612),(127.981,138.108),(41.414,113.163)],[(84.91,125.03),(74.186,81.565),(117.194,93.911)],[(63.458,38.153),(74.182,81.618),(31.174,69.272)],[(149.47,62.93),(160.194,106.395),(117.186,94.049)],[(84.915,125.06),(95.639,168.525),(52.631,156.179)]]
S=.80*K; ox,oy=W/2-106.4*S,92*K
for p in P: q=[(ox+x*S,oy+y*S) for x,y in p]; g.line(q+[q[0],q[1]],fill=255,width=int(3.4*K),joint='curve')
text(342,'EMPOWERED BY',27,500,13,235); text(462,'THREE.JS',128,700,12)
g.line([(W/2-250*K,506*K),(W/2+250*K,506*K)],fill=170,width=K)
text(552,'WINGED HUSSARS  ·  VIENNA 1683',25,500,7,225)
text(764,'MUSIC: SABATON     TERRAIN: MAPZEN, DATA.GV.AT     GROUND SCANS: POLY HAVEN',13.5,600,2.6,215)
gold=Image.new('RGB',(1,H)); top,mid,low=(255,244,214),(240,196,112),(196,138,62)
for y in range(H): t=min(1,max(0,(y/K-90)/420)); a,b,u=((250,226,172),)*2+(0,) if y>485*K else (top,mid,t*2) if t<.5 else (mid,low,t*2-1); gold.putpixel((0,y),tuple(int(p+(q-p)*u) for p,q in zip(a,b)))
glow=ink.filter(ImageFilter.GaussianBlur(16*K)).point(lambda v:min(150,int(v*1.1))); shade=ink.filter(ImageFilter.GaussianBlur(5*K)).point(lambda v:min(190,int(v*1.6)))
im=Image.new('RGBA',(W,H),(0,0,0,0)); im.paste((22,12,4),(0,0),shade); halo=Image.new('RGBA',(W,H),(255,170,70,0)); halo.putalpha(glow.point(lambda v:v//3)); im=Image.alpha_composite(im,halo)
face=gold.resize((W,H)).convert('RGBA'); face.putalpha(ink); im=Image.alpha_composite(im,face).resize((1920,816),Image.LANCZOS); im.save(os.path.join(HERE,'title-three.png'),optimize=True); print(im.size)
