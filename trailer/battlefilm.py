"""Writes battle.json, the film as cameras inside the one battle of battle.js: python3 trailer/battlefilm.py
   Each line: the shot, the beat of the song on which it begins, the second of the battle at that moment. The battle never goes back.
   The mine goes off on beat 12. From the first picture to the clash in the breach film and battle run together, second for second; then the film
   skips ahead, and from the horn to the clash on the hill it runs with the battle again; down to the breach there are a few short leaps."""
import os,json
HERE=os.path.dirname(os.path.abspath(__file__)); src=open(os.path.join(HERE,'vienna.py')).read(); exec(compile(src[:src.index('# ----- the cut')].replace("__file__",repr(os.path.join(HERE,'vienna.py'))),'vienna.py','exec')); S.clear()
MINE=30
def cam(name,at,secs,eye,to,look=None,**k):
    pre=k.setdefault('pre',1.5); k.setdefault('tents',tents()); k['from']=at
    if at-pre>MINE: fall={}
    elif at+secs<MINE: fall={'fallen':False}
    else: fall={'blow':round(MINE-at+pre,2)}
    city_(name,secs,[],eye,to,look,**fall,**k)

base["sky"]=22.2 # this set of clouds stands well on every side; another had a wall of cloud with a dead straight edge
P=226/24; B=lambda k:.23+.65220*k # the song begins after P seconds; its beats
LIVE=lambda k:round(MINE-12*.6522+k*.6522,2) # the second of the battle on beat k while film and battle run together
F_=lambda b:0 if b is None else 226+b if isinstance(b,str) else 226 if b==0 else 226+round(B(b)*24)
SHOTS=[]
# at None: the shot goes on where the last one stopped, second for second
def go(name,beat,at,eye,to,look=None,into=0,**k): SHOTS.append((name,beat,at,eye,to,look,into,k))
HILLSIDE={"up":15,"reach":50,"exposure":.95,"dust":.6}
opening=round(LIVE(0)-P-.23,2)
# ----- the siege
go('siege',None,None,[-15,-117,8.2],[4,-20,1.5],{"sun":172,"up":9,"fov":27,"dof":[6,70,1.6],"reach":80,"haze":.07,"exposure":.98,"vol":.07,"dust":.2},eye2=[-11.5,-108,8.6],to2=[4,-16,1.0],blaze=12)
go('wait',-8.49,None,[-5.6,-31.9,1.25],[-1,-34.4,1.2],{"fov":32,"dof":[13,4.6,6],"exposure":.95,"warm":.15,"fill":.8},eye2=[-2.6,-31.9,1.25],to2=[2,-34.4,1.2])
go('guns',0,None,[-8.0,-32.2,1.4],[-6.0,-28.2,1.1],{**toCity,"dof":[9,3.6,5],"fov":42,"exposure":.8,"warm":.42,"reach":45},eye2=[-7.7,-31.6,1.5],blaze=10)
go('rampart',4,None,[-3.6,4.2,4.1],[2.6,-4.5,2.5],{"fov":40,"dof":[9,6,3],"exposure":.85,"reach":70,"haze":.4},eye2=[-3.3,3.9,4.0])
go('mine',9,None,[7.6,-31.6,2.3],[-.8,1.0,2.7],{**toCity,"fov":27,"dof":[7,30,2],"exposure":.8,"warm":.42,"reach":50},jolt=[round(3*.6522,2),1.1],eye2=[7.2,-30.9,2.2],blaze=10)
go('rush',14,None,[-3.0,-31.6,2.6],[.2,-3,1.6],{**toCity,"fov":34,"dof":[8,12,2.4],"rush":1,"exposure":.8,"warm":.42,"reach":45},eye2=[-2.4,-25.6,2.3],shake=.5,blaze=10)
go('hold',18,None,[2.6,-5.6,.95],[-.3,1.2,1.25],{**toCity,"fov":38,"dof":[11,6.5,4]},eye2=[1.9,-4.4,1.05],blaze=10)
go('volley',24,None,[-6.3,-4.4,2.2],[2.6,-2.3,.8],{"fov":42,"dof":[11,5,5],"exposure":.92,"warm":.15},eye2=[-6.0,-3.7,2.3],clearlens=6,blaze=10)
go('press',28,42.5,[7.0,-2.9,2.7],[.4,-.6,.8],{"fov":38,"dof":[10,6,5],"dust":.7,"exposure":.9},clearlens=5,eye2=[6.5,-2.4,2.5],blaze=10)
# ----- the hill
go('empty',32,50,EY["eye"],EY["to"],EL,eye2=[-.5,7.0,1.62],into=.1)
go('relief',37,56,E(-47,-196,10.5),E(8,-152,5.0),{**toCity,**HILLSIDE,"fov":36,"dof":[4,45,1.4],"reach":60,"haze":.2},eye2=E(-42,-193,8.6),to2=E(9,-154,4.6),shake=.15)
go('steady',44,62,E(10.6,-173.4,1.15),E(20,-172.2,.9),{**HILLSIDE,"fov":40,"dof":[10,7,4],"warm":.2},eye2=E(11.2,-172.9,1.2),to2=E(20.5,-171.6,.9),shake=.3)
go('push',50,68,E(14.5,-182.4,3.0),E(24,-166,.9),{**HILLSIDE,"fov":40,"dof":[8,9,3.4],"reach":40,"haze":.4},clearlens=5,eye2=E(15.1,-180.8,2.9),to2=E(24.5,-164,.8),shake=.25)
go('stand',56,74,[-6.6,2.3,4.2],[-.6,-.2,.5],{"fov":40,"dof":[9,7.6,4],"dust":.6,"exposure":.9},eye2=[-6.2,2.0,4.0])
go('falter',63,82,[-2.9,6.8,2.25],[.3,-1.2,.9],{"fov":36,"dof":[10,6.5,4],"exposure":.85,"dust":.6},eye2=[-2.6,6.3,2.15])
# ----- the hussars. The horn is blown on beat 74, at second 100 of the battle
HORN=lambda k:round(100+(k-74)*.6522,2)
up=lambda r,d,h,back=10.4: [r,round(d-back,2),round(ground(r,d)+h,2)] # they are still on the back of the hill: the same view as from the crest, only farther back
go('ridge',68,92.5,up(-3.0,-226,10.6),up(.6,-190,2.0),{**toCity,"fov":36,"dof":[6,40,1.6],"reach":60,"haze":.2,"exposure":1.12,"warm":.45},eye2=up(-2.4,-222,10.8),to2=up(.6,-186,2.2))
# from here on they never stand still: at a trot over the crest, the horn, and into the gallop. The camera rides beside them
go('horn',72,HORN(72),E(-5.2,-204.9,1.6),E(-1.2,-206.8,1.6),{"fov":30,"dof":[14,4.0,6],"exposure":.92,"up":9,"fill":1.0},eye2=E(-4.9,-198.6,1.65),to2=E(-1.3,-200.4,1.65),shake=.35)
go('full',76,HORN(76),EY["eye"],EY["to"],EL,eye2=[-.5,7.25,1.62])
go('lances',78,HORN(78),E(-8.2,-187.6,1.25),E(-1,-192.4,1.8),{"fov":40,"dof":[10,8,4],"exposure":.85},eye2=E(-7.8,-177.4,1.2),to2=E(-1.2,-180.4,1.7),shake=.5)
go('gap',80,103.9,E(-6.5,-157.5,5.4),E(.4,-179,.8),{**HILLSIDE,"fov":42,"dof":[6,22,2.4],"rush":1,"haze":.45},eye2=E(-6,-156.5,4.4),to2=E(.4,-168,1.0),shake=.6)
go('crush',83,105.9,E(4,-144,3.4),E(15,-160,.6),{**HILLSIDE,"fov":44,"dof":[8,15,3],"rush":1,"dust":.9},eye2=E(4.6,-142.4,3.0),to2=E(17,-156,.5),shake=.6)
go('wings',86,107.9,E(21,-113,8.5),E(43,-143,.5),{**HILLSIDE,"fov":44,"dof":[4,30,1.6],"exposure":.88,"rush":1,"haze":.25,"vol":.12,"dust":.9},eye2=E(23,-109,7.6),to2=E(48,-135,.5),shake=.4)
go('plain',90,110.5,E(27,-146,9.5),E(-5,-98,4.0),{**toCity,"up":15,"fov":40,"dof":[3,50,1.2],"reach":60,"haze":.18,"rush":1,"exposure":1.04,"dust":.6},eye2=E(24,-135,8.8),to2=E(-6,-88,4.0),shake=.2)
go('camp',92,112.4,[-9.4,-33.4+CAMP,1.9],[-1.5,-43.5+CAMP,1.2],{"fov":42,"dof":[8,11,3],"rush":1,"exposure":1.05},eye2=[-9.0,-31.4+CAMP,1.9],to2=[0,-39+CAMP,1.0],shake=.4)
go('front',95,114.4,[2.4,-64.8,.75],[0,-78,1.7],{"fov":34,"dof":[8,11,3],"rush":1,"exposure":.7,"vol":.16,"reach":36},to2=[0,-73,1.5],shake=.4)
go('strike',97,115.7,[-6,-49,2.2],[6,-66,.9],{"fov":46,"dof":[8,12,3],"rush":1,"exposure":1.0,"dust":.8},eye2=[-4.8,-46.5,2.6],to2=[5,-58,.8],shake=.35)
go('sweep',101,119.7,[7.4,3.3,3.7],[-3.5,-18,.9],{"fov":42,"dof":[5,16,2.4],"reach":45,"haze":.3,"rush":1,"vol":.10,"dust":.5,"exposure":1.12,"sat":1.12,"fill":1.0},eye2=[8.2,2.9,5.4],to2=[-3,-10,.3],ease=1,shake=.3)
go('out',105,128.6,[-1.7,4.6,1.0],[.1,-6,1.9],{"fov":38,"dof":[8,8,3.5],"exposure":.82,"vol":.35,"dust":.8,"reach":34},eye2=[-1.3,3.4,1.25],to2=[.1,-7,2.5])
# ----- the cut
f=[0 if b is None else 133 if n=='wait' else F_(b) for n,b,*_ in SHOTS]+[226+round(72.02*24)]; last=-1
for (n,b,at,eye,to,look,a,k),x,y in zip(SHOTS,f,f[1:]):
    if at is None: at=round(opening+x/24,3) # film and battle run together
    L=(y-x)/24; assert at>last-.12,(n,'goes back',at,last); last=at+a+L
    cam(n,at,math.ceil((a+L)*10+1)/10,eye,to,look,**k); S[n]["use"]=[a,round(a+L,4)]; S[n]["stills"]=[round(a+L*.25,2),round(a+L*.85,2)]
b0={s[0]:x/24 for s,x in zip(SHOTS,f)}
H=lambda n,b,*w:[n,round(P+B(b)-b0[n],3),*w] # heard on that beat
HEARD=[["siege",0,"wind",.10,9.6]]+[H("siege",b,"drum",g) for b,g in((-14,.10),(-12,.12),(-10,.14))]+[H("wait",b,"drum",g) for b,g in((-8,.16),(-6,.17),(-5,.18),(-4,.20),(-3,.22),(-2,.25),(-1.5,.2),(-1,.30),(-.5,.26))]+[H("siege",b,"cannon",g,.8,p) for b,g,p in((-14,.09,-.5),(-12,.10,.4),(-10,.12,-.2))]+[H("wait",b,"cannon",g,.9,p) for b,g,p in((-8,.14,.3),(-6,.16,-.4),(-4,.18,.3),(-2,.22,-.1))]
HEARD+=[H("guns",b,"drum",g) for b,g in((0,.26),(1,.22),(2,.20),(3,.17))]+[H("rampart",b,"drum",g) for b,g in((4,.13),(5,.10),(6,.07))]+[["siege",.6,"crackle",.05,4.8,16,.1],["guns",.1,"crackle",.07,2.5,14,.3],["rampart",.05,"crackle",.24,3.1,20,.2],["mine",.0,"crackle",.08,1.8,10,-.2]]
HEARD+=[H("guns",0,"cannon",.46,1.2,-.1),H("guns",2,"cannon",.38,1.1,.3),H("rampart",4.9,"cannon",.34,.9,.2),H("rampart",6.9,"cannon",.42,1.2,.3),H("rampart",8.8,"cannon",.34,1.0,0),H("mine",10,"cannon",.30,1.0,-.3),H("mine",12,"cannon",.62,1.8,0),H("mine",12.12,"cannon",.45,2.4,.2)]
HEARD+=[H("hold",20,"fight",.05,2.4,6),H("volley",25,"volley",.30,9),H("volley",27,"volley",.32,9),H("press",28.2,"fight",.13,2.4,14),H("relief",38,"horses",.16,3.6,20),H("relief",41,"volley",.24,18),H("steady",44,"horses",.26,3.7,26),H("steady",45,"volley",.36,18),H("steady",47,"volley",.34,18),H("steady",49,"volley",.36,20),H("push",50,"horses",.20,3.7,22),H("push",51,"fight",.12,3.0,12),H("push",53,"volley",.26,9),H("stand",56,"fight",.14,4.3,15),H("falter",63,"fight",.12,3.0,12)]
HEARD+=[H("horn",74,"horn",.40,57,2.3,.15),H("horn",74,"horn",.22,45,2.3,.15),H("ridge",68,"horses",.10,2.5,12),H("horn",72,"horses",.17,2.5,22),H("full",76,"horses",.24,1.2,40),H("lances",78,"horses",.42,1.3,60),H("gap",80,"horses",.60,1.9,80),H("crush",83,"horses",.64,1.9,80),H("crush",84,"cannon",.40,1.5,0),H("crush",84,"fight",.18,1.2,18),H("wings",86,"horses",.60,2.5,80),H("wings",86,"fight",.20,2.5,20),H("wings",88,"cannon",.22,1.4,0),H("plain",90,"horses",.50,1.3,80),H("camp",92,"horses",.60,1.9,70),H("front",95,"horses",.70,1.3,80),H("strike",97,"horses",.54,2.6,60),H("strike",99,"cannon",.42,1.7,0),H("strike",99,"fight",.14,1.3,18),H("sweep",101,"horses",.40,2.6,50),H("sweep",101,"fight",.09,2.6,12),H("out",105,"horses",.16,1.4,16)]
CUT=[s[0] for s in SHOTS]; print(len(CUT),'shots',round(f[-1]/24,1),'s; filmed',round(sum(S[n]["secs"] for n in CUT),1),'s')
# the stage of the page in which one watches and commands the battle (shoot.mjs page)
cam('battle',0,150,E(-3,-219,8.8),E(.6,-181,3.5),{**toCity,"up":14,"sun":18,"fov":44,"dof":[3,60,1.2],"reach":60,"haze":.25,"exposure":1.02},pre=0)
out={"dress":"vienna.js","terrain":"terrain.png","battle":1683,"before":round(P,4),"rise":5.45,"against":"dune","noflag":["france","rome"],"cut":CUT,"heard":HEARD,"look":base,"shots":S}
json.dump(out,open(os.path.join(HERE,'battle.json'),'w'),separators=(',',':'))
