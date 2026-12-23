# Counts the pictures of dyeshare.mjs: python tools/town/dyeshare.py DIR
import sys,os,collections
from PIL import Image,ImageChops
d='out/town/'+sys.argv[1]; im=lambda f:Image.open(f).convert('RGB')
def tot(a,b,t):  # mask of pixels whose three channels differ by more than t together
    r,g,b=ImageChops.difference(a,b).split(); s=ImageChops.add(ImageChops.add(r,g),b); return s.point(lambda v:255 if v>t else 0)
E=im(d+'/empty.png'); T=collections.defaultdict(dict); n=lambda m:m.histogram()[255]
for f in sorted(os.listdir(d)):
    if not f.endswith('-0.png'): continue
    r,k,rot,_=f[:-4].split('-'); a=im(f'{d}/{f}'); b=im(f'{d}/{r}-{k}-{rot}-1.png')
    body=ImageChops.lighter(tot(a,E,26),tot(b,E,26)); dy=ImageChops.darker(tot(a,b,70),body); rest=ImageChops.subtract(body,dy)
    h=a.convert('L').histogram(rest); c=max(1,sum(h)); m=sum(i*v for i,v in enumerate(h))/c; sd=(sum((i-m)**2*v for i,v in enumerate(h))/c)**.5
    T[(k,int(rot))][r]=(100*n(dy)/max(1,n(body)),n(dy),m,sd)
R=['vale','fjord','dune','jade','japan','france','spain','rome']; avg=lambda q:sum(q)/len(q)
for rot in (0,2):
    print('rot',rot,'share of army colour in percent (dyed pixels)'); print(' '*10,*[x.rjust(12) for x in R])
    for (k,q),v in sorted(T.items()):
        if q==rot: print(k.ljust(10),*[(f'{v[r][0]:.1f} ({v[r][1]})').rjust(12) for r in R])
    print('mean'.ljust(10),*[f'{avg([v[r][0] for (k,q),v in T.items() if q==rot]):.1f}'.rjust(12) for r in R])
print('lightness of the undyed body, mean / spread'); print(' '*10,*[f'{avg([v[r][2] for v in T.values()]):.0f} / {avg([v[r][3] for v in T.values()]):.0f}'.rjust(12) for r in R])
