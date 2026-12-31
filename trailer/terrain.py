"""Fetches the real land round Vienna and lays it into the places of the film: python3 trailer/terrain.py
   Source: Terrain Tiles on AWS (Mapzen, Tilezen). For Austria they hold the open elevation model of data.gv.at, elsewhere SRTM and others.
   The film's axis is the real one: the crest at down = -206 is the Kahlenberg, the city at 0 is St Stephen's. That makes a tile about 38 m.
   Writes terrain.png: metres above the sea as red * 256 + green, one dot every 2 tiles, right from -560 to 560, down from -620 to 620. Fetches four scans of real ground from Poly Haven (CC0) into out/trailer/scans.
   Only the heights are used, not today's roads or houses.
   Writes skyline.png: the hills and the Alps farther off, as a line round the horizon."""
import io,math,os,sys,urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); Z=12
CITY,HILL=(48.20849,16.37208),(48.27583,16.33694); STEP,R,D=2,560,620
rad=math.radians; kx=111320*math.cos(rad(48.24)); ky=111132 # metres for a degree, east and north
ax=np.array([(CITY[1]-HILL[1])*kx,(CITY[0]-HILL[0])*ky]); long=np.hypot(*ax); tile=long/206; down=ax/long
right=np.array([-down[1],down[0]]) # who looks down from the hill has the greater numbers on his left: there runs the Danube
r,d=np.meshgrid(np.arange(-R,R+1,STEP),np.arange(-D,D+1,STEP)); e=(r*right[0]+d*down[0])*tile; n=(r*right[1]+d*down[1])*tile
lon=CITY[1]+e/kx; lat=CITY[0]+n/ky; s=2**Z*256
px=(lon+180)/360*s; la=np.radians(lat); py=(1-np.log(np.tan(la)+1/np.cos(la))/math.pi)/2*s
x0,x1,y0,y1=int(px.min()//256),int(px.max()//256)+1,int(py.min()//256),int(py.max()//256)+1
def get(t):
    x,y=t; q=urllib.request.Request(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png')
    a=np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(q,timeout=40).read())).convert('RGB')).astype(float); return x,y,a[...,0]*256+a[...,1]+a[...,2]/256-32768
big=np.zeros(((y1-y0)*256,(x1-x0)*256)); todo=[(x,y) for x in range(x0,x1) for y in range(y0,y1)]
with ThreadPoolExecutor(8) as p:
    for x,y,a in p.map(get,todo): big[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a
u,v=px-x0*256-.5,py-y0*256-.5; i,j=np.clip(u.astype(int),0,big.shape[1]-2),np.clip(v.astype(int),0,big.shape[0]-2); f,g=u-i,v-j
h=(big[j,i]*(1-f)+big[j,i+1]*f)*(1-g)+(big[j+1,i]*(1-f)+big[j+1,i+1]*f)*g
m=np.clip(np.round(h),0,65535).astype(int); Image.fromarray(np.dstack([m>>8,m&255,np.zeros_like(m)]).astype('u1')).save(os.path.join(HERE,'terrain.png'),optimize=True)
# The skyline beyond: how high the land stands over the horizon in each direction, seen from the Kahlenberg, with the curve of the earth. Red: 20 to 45 km off, green: 45 to 110 km, where the Alps begin. 0 is half a degree below the horizon, 255 two degrees above
F=9; f2=2**F*256; memo={}
def far(x,y):
    k=(x,y)
    if k not in memo:
        q=f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{F}/{x}/{y}.png'; a=np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(q,timeout=40).read())).convert('RGB')).astype(float); memo[k]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    return memo[k]
def height(lon_,lat_):
    X=(lon_+180)/360*f2; l=np.radians(lat_); Y=(1-np.log(np.tan(l)+1/np.cos(l))/math.pi)/2*f2; o=np.zeros(X.shape); tx,ty=(X//256).astype(int),(Y//256).astype(int)
    for t in set(zip(tx.ravel().tolist(),ty.ravel().tolist())): w=(tx==t[0])&(ty==t[1]); o[w]=far(*t)[(Y[w]%256).astype(int),(X[w]%256).astype(int)]
    return o
turn=np.linspace(0,2*np.pi,2048,endpoint=False) # in the film: 0 is right, a quarter is down, towards the city
def line(a_,b_):
    m_=np.arange(a_,b_,150.)[:,None]; de,dn=np.cos(turn)*right[0]+np.sin(turn)*down[0],np.cos(turn)*right[1]+np.sin(turn)*down[1]
    hh=height(HILL[1]+m_*de/kx,HILL[0]+m_*dn/ky)-m_**2/(2*6371000*1.15)-484; return np.degrees(np.arctan2(hh,m_)).max(0)
sky=np.stack([line(20000,45000),line(45000,110000)],1); print('skyline, degrees: near',sky[:,0].min().round(2),sky[:,0].max().round(2),'far',sky[:,1].min().round(2),sky[:,1].max().round(2),'highest at',round(math.degrees(turn[sky[:,1].argmax()])))
Image.fromarray(np.dstack([np.clip((sky[None]+.5)/2.5*255,0,255),np.zeros((1,2048,1))]).astype('u1')).save(os.path.join(HERE,'skyline.png'),optimize=True)
# The ground: four scans of Poly Haven, all CC0. Not kept in the repository
S=os.path.join(HERE,'..','out','trailer','scans'); os.makedirs(S,exist_ok=True)
for name,scan in (('grass','leafy_grass'),('dry','withered_grass'),('soil','brown_mud_03'),('leaf','mud_forest')):
    if not os.path.exists(os.path.join(S,name+'.jpg')): open(os.path.join(S,name+'.jpg'),'wb').write(urllib.request.urlopen(urllib.request.Request(f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{scan}/{scan}_diff_1k.jpg',headers={'User-Agent':'film-land/1.0'}),timeout=60).read())
at=lambda R_,D_:h[(D_+D)//STEP,(R_+R)//STEP]
print(len(todo),'tiles,',round(tile,1),'m to a tile; city',round(at(0,0)),'m, crest',round(at(0,-206)),'m, lowest',round(h.min()),'highest',round(h.max()),'picture',m.shape)
if '--look' in sys.argv:
    gy,gx=np.gradient(h,STEP*tile); sh=np.clip(.55+(gx*.7+gy*.7)*1.6,0,1); k=np.clip((h-150)/450,0,1); Image.fromarray((np.dstack([sh*(.35+.6*k),sh*(.55+.2*k),sh*(.35+.1*k)])*255).astype('u1')).save(sys.argv[-1])
