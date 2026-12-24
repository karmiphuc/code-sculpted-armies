# Lays the pictures of two runs of holds.mjs (tags before and after) into shots/holds/holds-before-after.jpg:  python tools/look/holds.py
from PIL import Image, ImageDraw, ImageFont
R='shots/holds/raw/'; F=lambda s,b=0: ImageFont.load_default(s)
W,H,T=480,360,50
# title, close picture, middle of the close cut, width of it, picture at 13, middle, width
M=[('Halberd, the blow as it lands','halberd4-close',(360,300),400,'halberd4-13',(235,195),230),
   ('Pikes on guard','pike-close',(400,320),560,'pike-13',(250,200),300),
   ('Spears on guard','spear-close',(390,320),500,'spear-13',(240,200),260),
   ('Halberdiers on the march','march-close',(350,300),440,'march-13',(230,190),260),
   ('Swordsmen without a shield, at rest','sword-close',(330,300),480,'sword-13',(225,195),250),
   ('Gunners, the first picture of the shot','gun-close',(380,300),420,'gun-13',(260,195),240),
   ('Crossbows, just after the shot','xbow-f2',(400,225),440,'xbow-13',(250,195),240),
   ('Longbows, the first picture of the shot','bow-close',(360,310),440,'bow-13',(240,190),240)]
gap=16; top=86
S=Image.new('RGB',(2*(2*W+4)+3*gap,top+4*(T+2*H+4+gap)),(28,30,28)); d=ImageDraw.Draw(S)
d.text((gap,14),'Hands, edges, muzzles',font=F(38,1),fill=(240,236,224)); d.text((gap+470,28),'above: before.  below: after.  left: from close.  right: as you play, zoomed in (span 13)',font=F(24),fill=(200,198,188))
def cut(name,c,w):
    i=Image.open(R+name+'.png').convert('RGB'); h=w*H/W; x=min(max(0,c[0]-w/2),i.width-w); y=min(max(0,c[1]-h/2),i.height-h); return i.crop((int(x),int(y),int(x+w),int(y+h))).resize((W,H),Image.LANCZOS)
for k,(t,a,ca,wa,b,cb,wb) in enumerate(M):
    x=gap+(k%2)*(2*W+4+gap); y=top+(k//2)*(T+2*H+4+gap)
    d.text((x+2,y+6),t,font=F(27,1),fill=(240,236,224))
    for j,tag in enumerate(('before','after')):
        Y=y+T+j*(H+4); S.paste(cut(f'{tag}-{a}',ca,wa),(x,Y)); S.paste(cut(f'{tag}-{b}',cb,wb),(x+W+4,Y))
        d.rounded_rectangle((x+8,Y+8,x+94,Y+42),6,fill=(28,30,28)); d.text((x+18,Y+9),tag,font=F(22),fill=(240,236,224))
S.save('shots/holds/holds-before-after.jpg',quality=88); import os; print(S.size,os.path.getsize('shots/holds/holds-before-after.jpg')//1024,'KB')
