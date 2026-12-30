"""Writes vienna.json, the shot book of the film about the relief of Vienna: python3 trailer/vienna.py
   Places are [right, down] in tiles from the breach: the city lies at down > 0, the army at -30 to -62, the camp near -95, the two regiments at -176, the crest of the hill at -206.
   CUT, near the end, says on which beat of the song each shot begins; HEARD what is heard, and on which beat."""
import json,math,os,random
HERE=os.path.dirname(os.path.abspath(__file__))
import random
FZ=72
import json,math

import json
F=["swordsman","manatarms","swordsman","halberdier"];OF=["swordsman","manatarms","spearman","halberdier"]
base={"fov":28,"reach":17,"sun":-62,"up":13,"dof":[14,5,6],"vol":0.5,"dust":0.45,"shaft":0.25,"exposure":0.9,"grain":0.013,"bloom":0.8,"key":3,"fill":0.7,"back":0.3,"curve":0.68,"black":0.008,"sat":1.18} # the light and the lens every shot starts from
base.update(gain=1.14,sat=1.15,black=.012,soft=.42,sharp=.55,flare=1,bloom=1,shaft=.4)
B=-12 # the blue front
def grp(kind,files,ranks,r,d,turn,path=None,realm=None,gap=.86,row=.95,**k):
    g={"kind":kind,"files":files,"ranks":ranks,"gap":gap,"row":row,"loose":.12,"at":[r,d],"turn":turn,"path":path or [[0,r,d]],**k}
    if realm: g["realm"]=realm
    return g
def foot(r,d=B,**k): return grp(F,18,4,r,d,180,**k)
def pikes(d=B,**k): return grp("pikeman",12,6,19.4,d,180,realm="spain",gap=.66,row=.72,**k)
def guns(r,d=B,**k):
    return [grp("handgunner",6,1,r,d,180,realm="spain",gap=.8,**{**k,"kneel":k.get("kneel",99)}),grp("handgunner",6,1,r+.4,d+.62,180,realm="spain",gap=.8,**{x:y for x,y in k.items() if x!="kneel"})]
def archers(r,d=B+5.5,**k): return grp(["archer","longbow","yeoman"],16,3,r,d,180,gap=.95,row=1.0,**k)
def host(r,d,path=None,ranks=6,**k): return grp(OF,18,ranks,r,d,0,path,realm="france",**k)

FIELD=[34,FZ,-1.5708]; CAMP=-52

import json
W=1.5 # the wall
walls=lambda a=-5,b=5:[[-28,-16,1],[-13,a-1,1],[b+1,13,1],[16,28,1]]
towers=[["tower",-14.5,1.5],["tower",14.5,1.5]]
city=[["abbey",-1.5,12.5,"vale"],["house",-9.2,6.2],["house",-13,6.6],["house",-17,6.2],["house",9.2,6.0],["house",13,6.4],["house",17,6.2],["house",21,6.8],["house",-21,6.8],["house",-25,7],["keep",7.5,12.5,"vale"],["house",12.5,11],["house",16.5,11.5],["hall",22,14],["house",-7.5,10.8],["house",-11.5,11],["house",-15.5,11],["house",-20,12],["tower",-26,15],["house",4.5,17.5],["house",26.5,9],["house",-5.5,17.5],["house",-10,16],["house",0.5,20],["house",12,17],["house",-15,17]]
burning=[["house",8.5,16.5,{"life":.2}],["house",-12.5,17,{"life":.15}]]
def tents(fall=None):
    L=[]
    for i,(k,r,d) in enumerate([("house",-22,-37),("house",-16.5,-41),("house",-12,-36.5),("house",-7,-42),("barracks",0,-46),("house",6.5,-41.5),("house",11.5,-37),("house",16.5,-42),("house",22,-37.5),("house",-19,-46),("house",-11,-47.5),("house",9,-48),("house",18.5,-47),("house",26,-43),("house",-26,-42)]):
        L.append([k,r,d+CAMP,{"realm":"dune","tag":f"t{i}"}])
    return L
def G(kind,files,ranks,r,d,turn,realm,path=None,gap=.86,row=.95,**k):
    return {"kind":kind,"files":files,"ranks":ranks,"gap":gap,"row":row,"loose":k.pop("loose",.14),"at":[r,d],"turn":turn,"path":path or [[0,r,d]],"realm":realm,**k}
TK=["swordsman","manatarms","spearman","swordsman","raider"]
turk=lambda r,d,files=14,ranks=5,path=None,**k: G(TK,files,ranks,r,d,0,"dune",path,**{"hp":.35,**k})
jan=lambda r,d,files=12,ranks=2,path=None,**k: G("handgunner",files,ranks,r,d,0,"dune",path,**{"hp":.5,**k})
pike=lambda r,d,files,ranks=4,path=None,**k: G("pikeman",files,ranks,r,d,180,"spain",path,gap=.7,row=.74,**{"elite":2,**k})
def shotmen(r,d,files,wait,path=None,**k):
    q=[[p[0],p[1]+.4,p[2]+.62] for p in path] if path else None
    return [G("handgunner",files,1,r,d,180,"spain",path,gap=.82,kneel=99,wait=wait,elite=2,**k),G("handgunner",files,1,r+.4,d+.62,180,"spain",path=q,gap=.82,wait=wait+.45,elite=2,**k)]
foot=lambda r,d,files,ranks=3,path=None,**k: G(["swordsman","halberdier","rodelero"],files,ranks,r,d,180,"spain",path,**{"hp":.4,"elite":2,**k})
hus=lambda r,d,files,ranks,path=None,turn=0,**k: G("lancer",files,ranks,r,d,turn,"rome",path,gap=1.28,row=2.3,**{"loose":.3,"hp":9,**k})
king=lambda r,d,path=None,turn=0,**k: G("knight",1,1,r,d,turn,"rome",path,**{"hp":9,**k})
horn=lambda r,d,path=None,**k: G("hussar",1,1,r,d,0,"rome",path,**{"hp":9,**k})
go=lambda r,d,v,t0=0,T=30: ([[0,r,d]] if t0 else [])+[[t0,r,d],[t0+1.4,r,d+.5*v*1.4],[t0+1.4+T,r,d+.5*v*1.4+v*T]]
def shot(name,secs,men,eye,to,look=None,**k):
    f=k.pop("fort",None); city_=k.pop("city",True)
    S[name]={"secs":secs,"rules":1,"ages":1,"realm":"spain","pre":k.pop("pre",1.0),"land":"grand","field":FIELD,"raze":[-75,-235,75,40],"clear":[0,26,0,-225,62],"stumps":0,"anchor":[-28,24],"town":city if city_ else [],
      "walls":k.pop("walls",walls()),"fort":(towers+(burning if city_ else []) if f is None else f)+k.pop("tents",[]),"men":men,"eye":eye,"to":to,
      "look":{"sun":18,"up":10,"fov":36,"reach":28,"dof":[8,9,3],"exposure":.85,"vol":.25,"dust":.35,"haze":.7,**(look or {})},**k}

S={}
def ground(r,d): # how high the hill stands there
    st=lambda a,b,x:(lambda x:x*x*(3-2*x))(max(0,min(1,(x-a)/(b-a))))
    d0,h,d1,w=HILL; return h*st(d1,d0,d)*(1-.55*st(w*.45,w,abs(r)))*(1-.8*st(-d0+9,-d0+30,-d))
bomb=lambda r,d,n=1,gap=3.4,**k: {"kind":"bombard","files":n,"ranks":1,"gap":gap,"loose":0,"at":[r,d],"turn":0,"realm":"dune","storm":k.get("storm","wall")}
horn=lambda r,d,path=None,**k: G("hussar",1,1,-r,d,0,"rome",[[p[0],-p[1],*p[2:]] for p in path] if path else None,**{"hp":9,"top":10.5,"horn":[99,99],**k})
king=lambda r,d,path=None,turn=0,**k: G("gendarme",1,1,r,d,turn,"rome",path,**{"hp":9,"elite":2,"top":10.5,**k})
MIX=[["france","gendarme",.23],["rome","rider",.17]]
hus=lambda r,d,files,ranks,path=None,turn=0,**k: G("lancer",files,ranks,r,d,turn,"rome",path,gap=1.28,row=2.3,**{"loose":.3,"hp":9,"top":10.5,"mix":MIX,**k}) # the leader, an elite
B=lambda k:.23+.65220*k
HILL=[-206,12,-122,100]; mw=[["wall",r+.5,1.5,{"tag":"m"}] for r in range(-5,6)]; GAP=[[-28,-16,1],[-13,-6,1],[6,13,1],[16,28,1]]
toCity={"warm":.30,"haze":1.0,"exposure":.95,"sat":1.08,"key":2.6,"fill":.8}
def city_(name,secs,men,eye,to,look=None,blow=None,fallen=True,**k): # the wall as the mine left it, or whole
    c=k.pop("cues",[]); shot(name,secs,men,eye,to,look,fort=towers+burning+mw,walls=GAP,cues=([{"at":.1,"blow":"m","hush":1} if blow is None else {"at":blow,"blow":"m"}] if fallen else [])+c,hill=HILL,**k)
horde=[turk(r,d) for r,d in((-28,-38),(-9.5,-39),(9.5,-39),(28,-38),(-19,-49),(0,-50),(19,-49),(-34,-60),(34,-60))]+[jan(-19,-33),jan(19,-33),jan(0,-33)]
D0=-.6
# 1 the camp looks at the city; nobody looks back
LEAD=.75
loose=lambda *g:[{"at":round(t-LEAD,2),"loose":o} for o,t in g]
wallmen=lambda kind,n,r:{"kind":kind,"files":n,"ranks":1,"gap":1.2,"at":[r,1.5],"turn":180,"realm":"spain","post":"wall","hp":1}
guard=lambda n=9:[{**wallmen("handgunner",n,x),"gap":1.5} for x in(-21,-9.5,9.5,21)]
safe=lambda L:[{**g,"hp":9} if g.get("realm")=="dune" else g for g in L]
city_("siege",5.6,safe(horde)+[bomb(-22,-29.6,2),bomb(-5,-29,1),bomb(5,-29,1),bomb(22,-29.6,2),turk(-7,-76,4,9,[[0,-7,-76],[60,-7,-18]]),turk(9,-70,4,9,[[0,9,-70],[60,9,-12]])]+guard(),[-15,-117,8.2],[4,-20,1.5],{"sun":172,"up":9,"fov":27,"dof":[6,70,1.6],"reach":80,"haze":.07,"exposure":.98,"vol":.07,"dust":.2},fallen=False,tents=tents(),blaze=12,guns=75,battery=45,eye2=[-11.5,-108,8.6],to2=[4,-16,1.0],pre=4,cues=loose((13,5.17),(14,6.47),(12,7.78),(15,7.85)))
city_("guns",3.0,[bomb(-2.6,-30.4,1),bomb(1,-30.4,1),bomb(4.6,-30.4,1),jan(11.5,-29.5,8),turk(-13,-32.5,8,4)]+[jan(r+x,d,1,1,wait=99) for r in(-2.6,1,4.6) for x,d in((1.05,-30.1),(1.15,-31.5))]+guard(),[-5.6,-34.4,1.05],[.5,-28.4,1.35],{**toCity,"dof":[10,5.5,4],"fov":38,"exposure":.8,"warm":.42,"reach":45},fallen=False,pre=4,blaze=10,guns=75,battery=45,eye2=[-5.2,-33.7,1.15],cues=loose((0,4.23),(2,4.88),(1,6.19)))
city_("rampart",3.5,[wallmen(["handgunner"],12,1),*safe(horde),bomb(-5,-29.5,2),bomb(8,-29.5,2)],[-3.6,4.2,4.1],[2.6,-4.5,2.5],{"fov":40,"dof":[9,6,3],"exposure":.85,"reach":70,"haze":.4},fallen=False,guns=75,pre=2.4,cues=[{"at":3.05,"burst":[2.6,1.0,2.6,1.1]},{"at":4.36,"burst":[.2,.8,2.2,1.4]},{"at":5.66,"burst":[5.4,1.0,2.4,1.0]}],jolt=[.65,.7],eye2=[-3.3,3.9,4.0])
city_("wait",4.1,[jan(0,-35.2,22,1),jan(.3,-36.1,22,1),turk(0,-38.6,20,4),turk(17,-38,10,5)],[-9.2,-32.9,1.15],[-4.4,-36.2,1.15],{"fov":32,"dof":[13,4.6,6],"exposure":.95,"warm":.15,"fill":.8},fallen=False,pre=1,eye2=[-4.6,-32.9,1.15],to2=[.2,-36.2,1.15])
city_("mine",4.1,[turk(-12,-24.5,9,4,go(-12,-24.5,2.7,4.31)),turk(11.5,-25,9,4,go(11.5,-25,2.7,4.41)),jan(-1,-24.2,9,2,go(-1,-24.2,2.6,4.61)),turk(-1,-27.4,9,3,go(-1,-27.4,2.6,4.5))]+guard(),[4.2,-33.4,1.35],[-.8,1.0,2.9],{**toCity,"fov":27,"dof":[7,30,2],"exposure":.8,"warm":.42,"reach":50},fallen=False,cues=[{"at":2.96,"blow":"m"}],pre=1.0,jolt=[2.0,1.1],blaze=6,guns=75,eye2=[3.8,-32.6,1.3])
rp=lambda r,d,end,v=2.9,t=1.0:[[0,r,d],[t,r,d],[t+(end-d)/v,r*.5,end],[60,r*.5,end]]
city_("rush",2.8,[turk(0,-23,12,8,rp(0,-23,-1)),turk(-11.5,-23.5,9,7,rp(-11.5,-23.5,-3)),turk(11.5,-23.5,9,7,rp(11.5,-23.5,-3)),turk(-24,-26,10,7,rp(-24,-26,-5)),turk(24,-26,10,7,rp(24,-26,-5))],[-3.0,-31.6,2.6],[.2,-3,1.6],{**toCity,"fov":34,"dof":[8,12,2.4],"rush":1,"exposure":.8,"warm":.42,"reach":45},blow=.3,pre=1.6,eye2=[-2.4,-25.6,2.3],shake=.5)
st=lambda r,off=0:[[0,r,5.6+off],[2.6,r,5.6+off],[5.6,r,D0+off],[60,r,D0+off]]
city_("hold",4.8,[*shotmen(-3.45,3.4,4,99,path=st(-3.45)),pike(0,3.4,5,4,st(0,-.1)),*shotmen(3.3,3.4,4,99,path=st(3.3)),foot(0,9.5,10,3)],[2.4,-6.4,.95],[-.3,1.2,1.25],{**toCity,"fov":38,"dof":[11,6.5,4]},blow=.4,pre=2.3,eye2=[1.5,-5.0,1.05])
def guns2(r,f=4): return [G("handgunner",f,1,r,D0,180,"spain",gap=.82,kneel=99,wait=4.55,elite=2),G("handgunner",f,1,r+.4,D0+.62,180,"spain",gap=.82,wait=5.85,elite=2)]
city_("volley",3.4,[*guns2(-3.45),pike(0,D0-.1,5,4),*guns2(3.3),turk(0,-22,11,7,[[0,0,-22],[7.6,0,-1.8],[60,0,-1.8]],doom=[[5.1,5.35,.85,0],[5.2,5.5,.3,1],[6.4,6.65,.8,1],[6.45,6.8,.4]],hp=1),turk(11,-24,10,7,rp(11,-24,-7,2.7,.2))],[-5.2,-3.7,1.15],[3,-2.6,1.0],{"fov":42,"dof":[11,5,5],"exposure":.92,"warm":.15},pre=4.4,guns=14,eye2=[-4.9,-3.0,1.2])
back=lambda r,t,a=.9:[[0,r,D0],[60,r,D0]]
def blue(k,t=99,a=.9,f=(4,5,4),n=4,hp=.6,doom=None): # what is left of the line: never more than before
    x={"doom":doom} if doom else {}
    return [foot(-3.1,D0,f[0],n,back(-3.1,t,a),hp=hp*6,holds=1,**x),pike(0,D0,f[1],n,back(0,t,a),hp=hp*6,holds=1,**x),foot(3.1,D0,f[2],n,back(3.1,t,a),hp=hp*6,holds=1,**x)]
green=lambda t=99,a=.9,ranks=8,hp=.6:turk(0,-3,11,ranks,[[0,0,-3],[.6,0,D0-.86],[60,0,D0-.86]],hp=hp)
city_("press",2.8,blue(0)[:0]+blue(4)+[turk(0,-9,11,8,rp(0,-9,D0-.86,2.7,0),hp=.6),turk(9.8,-8,8,6)],[-6.6,-2.1,1.05],[.4,-1.0,.95],{"fov":34,"dof":[12,5.2,5],"dust":.7,"exposure":.9},clearlens=5.5,pre=2.6,eye2=[-6.0,-1.9,1.1])
city_("stand",4.7,blue(4,t=6.6,doom=[[5,9.5,.06]])+[green(6.6,ranks=9),turk(-9.5,-7,8,6),turk(9.5,-6,8,6),turk(0,-13,14,4)],[-6.6,2.3,4.4],[.4,-1.9,.3],{"fov":40,"dof":[9,7.6,4],"dust":.6,"exposure":.9},pre=5,eye2=[-6.2,2.0,4.0])
rows=[turk(r,d,14,5) for r,d in((-19,-10),(19,-10),(-12.8,-21),(0,-21),(12.8,-21),(-27,-34),(-9,-34),(9,-34),(27,-34))]
thin=lambda **k:blue(4,n=3,**k)
EY=dict(eye=[-.5,7.4,1.62],to=[0,-200,5.6]); EL={"fov":12.5,"dof":[3,110,1.2],"reach":70,"haze":.07,"exposure":.8,"vol":.05,"dust":.15}
# the slope: two regiments of foot hold it, a wide hole between them; one thin line of Ottoman horse along the whole front
FD=-176
def regiment(r,w=(99,99),d=FD,ranks=5,go=None): # go: [[second, how far they have come]]. They press forward with the pikes down
    p=lambda x,y:[[t,x,y+o] for t,o in go] if go else None; k=dict(kneel=99) if not go else {}
    L=[G("pikeman",11,ranks,r,d,0,"france",p(r,d),gap=.7,row=.74,hp=9,**({"level":1} if go else {}))]
    for x in(r-7.6,r+7.6): L+=[G("handgunner",9,1,x,d,0,"france",p(x,d),gap=.82,wait=w[0],hp=9,**k),G("handgunner",9,1,x+.4,d-.62,0,"france",p(x+.4,d-.62),gap=.82,wait=w[1],hp=9),G("handgunner",9,2,x,d-1.7,0,"france",p(x,d-1.7),gap=.82,wait=w[2] if len(w)>2 else 99,hp=9)]
    return L
foot2=lambda *w,**k: regiment(-24,*w,**k)+regiment(24,*w,**k)
def wings(t0=0,inner=9,die=None,near=-174.6,rear=-160.8,fell=0,last=None,n1=16,n2=4): # fell: this many of each wing, from the middle, lie already dead
    # # the Ottoman horse: two wings, three rows deep, nobody in the middle. The first row rides at the pikes, wheels away and comes again; two rows stand behind it. die: when the wing begins to fall, from the middle outwards
    q=random.Random(5); L=[]; D=lambda k:{"doom":[[.1,.9,1]]} if k<fell else {"doom":[[die,die+.5,1]]} if die else {}
    for side in(-1,1):
        for i in range(n1):
            x=side*(inner+i*2.1+q.uniform(-.5,.5)); f=q.uniform(0,1.5); w=side*q.choice((-1,1)); n=near+q.uniform(-.5,.5)
            f=q.uniform(0,3.6); P=[]; t=-f; far_=-162.5
            while t<21: P+=[[t,x,far_],[t+.25,x,far_],[t+1.95,x+w*.5,n],[t+2.2,x+w*1.2,n+.4],[t+3.55,x+w*1.6,far_+.4]]; t+=3.75; w=-w
            L.append(G(["rider"],1,1,round(x,2),-149,180,"dune",[[round(a-t0+4,2),round(b,2),round(c,2)] for a,b,c in P],loose=0,hp=.6,pokes=1,**D(i)))
        for c in range(n2):
            x=side*(inner+3.4+c*8.4); L.append(G(["lancer","outrider"],4,2,x,-160.5,180,"dune",[[0,x,rear],[2,x,rear-.6],[4,x,rear+.1],[6,x,rear-.5],[60,x,rear-.5]] if last is None else [[0,x,rear],[last,x,rear],[last+2.4,x,rear-5],[60,x,rear-5]],gap=2.1,row=2.6,loose=.7,hp=.3,**D(c*4+2)))
    return L
E=lambda r,d,h:[r,d,round(ground(r,d)+h,2)]
far=foot2(ranks=4)+wings(4)
few2=lambda L,n=2:[{**g,"ranks":n} if g["kind"]==TK else g for g in L]
city_("empty",3.4,thin()+[green(),*rows,*far],EY["eye"],EY["to"],EL,tents=tents(),pre=4,eye2=[-.5,7.0,1.62])
city_("relief",4.8,foot2((5.56,99),go=[[0,-1.4],[2.4,-1.4],[7.4,.9],[60,.9]])+wings(0)+[{**turk(r,d),"ranks":4} for r,d in((-19,-49),(0,-50),(19,-49),(-34,-60),(34,-60),(-9.5,-39),(9.5,-39))],E(-47,-196,10.5),E(8,-152,5.0),{**toCity,"up":15,"fov":36,"dof":[4,45,1.4],"reach":60,"haze":.2,"exposure":.95},tents=tents(),pre=3.4,guns=17,eye2=E(-42,-193,8.6),to2=E(9,-154,4.6),shake=.15)
city_("steady",4.1,regiment(17.5,(3.9,5.21,6.5),ranks=6)+wings(0,inner=6),E(1.6,-172.2,1.1),E(12,-174.6,1.05),{"up":15,"fov":40,"dof":[10,7,4],"exposure":.92,"warm":.2,"dust":.6},pre=3.7,guns=15,eye2=E(2.2,-171.8,1.15),to2=E(12,-174.2,1.05),shake=.3)
# step by step: the pikes push, the horsemen give ground and keep them slow
city_("push",4.1,regiment(17.5,(99,4.5),d=FD+.6,ranks=6,go=[[0,0],[1.5,0],[7.5,3.2],[60,3.2]])+wings(2.4,inner=6,near=-171.4),E(8.2,-180.6,2.5),E(19,-166,.9),{"up":15,"fov":40,"dof":[8,9,3.4],"reach":40,"exposure":.95,"dust":.5,"haze":.4},tents=tents(),pre=3.0,guns=15,clearlens=5,eye2=E(8.8,-178.8,2.4),to2=E(19.5,-164,.8),shake=.25)
city_("falter",3.4,thin(t=7.0,a=1.2,hp=.25,doom=[[4,9.5,.14]])+[green(7.0,1.2,ranks=9,hp=.9)],[-2.6,6.4,1.1],[.2,-.6,1.05],{"fov":36,"dof":[10,6.5,4],"exposure":.85,"dust":.6},pre=6.4,eye2=[-2.3,6.1,1.0])
WIDE=(-45.2,-33.9,-22.6,-11.3,0,11.3,22.6,33.9,45.2); R=-78; hill=dict(city=False,walls=[],fort=[])
up=lambda r,off=0:[[0,r,-96+off],[20,r,-96+off+2.3*20]]
up=lambda r,off=0:[[0,r,-207+off],[1.2,r,-207+off],[4.4,r,-200.5+off],[60,r,-200.5+off]]
lean=horde
city_("ridge",2.8,lean+far+[king(0,-204,up(0,3)),horn(1.75,-204.5,up(1.75,2.5))]+[hus(r,-207,8,2,up(r)) for r in WIDE],E(-3.0,-219,8.8),E(.6,-181,3.5),{**toCity,"fov":32,"dof":[6,40,1.6],"reach":60,"haze":.2,"exposure":1.12,"warm":.45},tents=tents(),pre=2.6,eye2=E(-2.4,-217,9.4),to2=E(.6,-179,3.5))
line3=lambda ranks,**k:[king(0,R+3.2,**k),horn(1.75,R+2.7,**k)]+[hus(r,R,8,ranks,**k) for r in(-11.3,0,11.3)]
shot("horn",2.8,[king(-.95,R+1.75),horn(1.0,R+4.15,horn=[1.75,9]),*line3(2)[2:]],[-4.7,R+5.3,1.5],[-.9,R+3.55,1.9],{"fov":30,"dof":[14,3.4,6],"exposure":.92,"up":9,"fill":1.0},**hill,eye2=[-4.25,R+5.35,1.55],to2=[-.95,R+3.75,1.95])
still=[king(0,-197.5),horn(1.75,-198)]+[hus(r,-200.5,8,2) for r in WIDE]
city_("full",1.4,blue(4,n=1,f=(3,4,3),a=.9,t=.1)+[green(.1),*rows[:6],turk(-9,-34,14,5,faces=[[4.3,180]]),turk(9,-34,14,5,faces=[[4.6,180]]),turk(27,-34,14,5)]+far+still,EY["eye"],EY["to"],EL,tents=tents(),pre=4,eye2=[-.5,7.25,1.62])
CH=[1.45,9]
def lp(r,o): return [[0,r,R+o],[1.2,r,R+o],[2.2,r,R+o+3.0],[3.1,r,R+o+9.4],[20,r,R+o+9.4+8.8*16.9]]
shot("lances",3.0,[king(0,R+3.2,lp(0,3.2)),horn(1.75,R+2.7,lp(1.75,2.7))]+[hus(r,R,8,3,lp(r,0)) for r in(-11.3,0,11.3)],[-6.9,R+6.4,1.0],[-1,R+1.6,1.8],{"fov":38,"dof":[10,7,4],"exposure":.85,"rush":1},**hill,eye2=[-7.4,R+9.6,.85],to2=[-1.4,R+5.2,1.7])
city_("turn",2.2,[turk(-6.2,-42,13,6,faces=[[.75,180]]),turk(6.2,-42,13,6,faces=[[.9,180]])],[-1.4,-51.4,1.35],[.5,-46.4,1.35],{**toCity,"reach":50,"fov":34,"dof":[11,5,4]},pre=.7,eye2=[-1.1,-50.9,1.35])
v=8.8; run=lambda r,d,v=v:[[0,r,d],[30,r,d+v*30]]
shot("gallop",4.1,[king(0,-61,run(0,-61)),horn(1.75,-61.6,run(1.75,-61.6)),hus(0,-64,8,4,run(0,-64)),hus(11.3,-64,8,4,run(11.3,-64))],[-7.4,-64+v+2.6,1.0],[-1.0,-64+v-.6,1.45],{"fov":36,"dof":[11,6.5,4],"rush":1,"exposure":.95},city=False,walls=[],fort=[],eye2=[-7.4,-64+v*5.1+2.6,1.0],to2=[-1.0,-64+v*5.1-.6,1.45],shake=.6)
wave=lambda d,ranks=4,**k:[hus(r,d,8,ranks+1,run(r,d),**k) for r in(-22.6,-11.3,0,11.3,22.6)]+[king(0,d+4.2,run(0,d+4.2),**k),horn(1.75,d+3.6,run(1.75,d+3.6),**k)]
import random
rg=random.Random(7); guards=[]
for i in range(46): # nobody stands in line here: they were cooking, sleeping, mending. Each sees it at his own moment and runs
    r0,d0=rg.uniform(-17,20),rg.uniform(-46,-27)+CAMP; t0=rg.uniform(.6,2.2)+max(0,(d0-CAMP+46))*.03; vv=rg.uniform(2.5,3.3)
    if abs(r0+9.2)<2.2 and -36+CAMP<d0<-29+CAMP: continue
    guards.append(G([TK[i%5]],1,1,r0,d0,rg.uniform(-120,120),"dune",[[0,r0,d0],[t0,r0,d0],[t0+30,r0+rg.uniform(-9,9)*3,d0+vv*30]],loose=0,hp=.35))
cw=-73+CAMP
pl=-158
# the skein: the king at the tip, the arms trailing back, through the hole between the regiments
def skein(d,n=3,v_=v,**k):
    L=[king(0,d+2.4,run(0,d+2.4,v_),**k)]
    f=[(17,2,0),(17,3,-9.5),(17,2,-19)][:n]
    return L+[G("lancer",a,b,0,d+o,0,"rome",run(0,d+o,v_),gap=1.36,row=2.5,loose=.2,hp=9,top=10.5,mix=MIX,skein=1.05,**k) for a,b,o in f]+[horn(2.3,d+.6,run(2.3,d+.6,v_),**k)]
nf=len(foot2()); hs=list(range(nf,nf+len(wings())))
def branch(d,out=((17,-166.5),(48,-162)),out2=((14,-169.5),(48,-165.5)),turn_at=-176,x1=6.5,xs=(3.6,4.6)): # behind the skein the banners part, one to the left and one to the right, and roll up both wings from their open side
    L=[]
    for s_ in(-1,1):
        for x0,back,o in((xs[0],0,out),(xs[1],-11,out2)):
            P=[[0,s_*x0,d+back]]; t=0
            for x,y in((x1,turn_at),*o): t+=math.dist((abs(P[-1][1]),P[-1][2]),(x,y))/v; P.append([round(t,2),s_*x,y])
            P.append([60,s_*o[-1][0],o[-1][1]]); L.append(G("lancer",4,5,s_*x0,d+back,0,"rome",P,gap=1.36,row=2.5,loose=.25,hp=9,top=10.5,mix=MIX,ram=hs,reach=1.7))
    return L
# and in the same moment the foot runs in from the front, pikes down
def storm(t0,ranks=5,a=2.0,v_=2.7,to=14):
    L=foot2(ranks=ranks,go=[[0,a],[t0,a],[t0+.5,a+.6],[t0+.5+(to-a-.6)/v_,to],[60,to]])
    return [{**g,"ram":hs,"reach":2.3 if g["kind"]=="pikeman" else 1.4} for g in L]
city_("gap",2.6,storm(1.7)+wings(5)+skein(-194,2)+branch(-211),E(-10,-155.5,8.4),E(1.2,-179,.4),{"up":15,"fov":42,"dof":[6,22,2.4],"reach":45,"exposure":.95,"rush":1,"haze":.45,"dust":.5},pre=1.5,eye2=E(-9,-155,7.2),to2=E(1.2,-174,.4),shake=.6)
city_("crush",2.6,storm(.1,a=2.4)+wings(5,inner=6,rear=-162)+skein(-179.4,2,ram=hs,reach=1.7)+branch(-189.5),E(-3.6,-150.5,4.2),E(6.5,-168,.6),{"up":15,"fov":42,"dof":[9,14,3],"reach":36,"exposure":.95,"rush":1,"dust":.9},pre=1.1,eye2=E(-3.0,-149.6,3.6),to2=E(8.5,-165,.5),shake=.75)
# from below, looking up: both wings at once. The hussars break out of the hole to either side, the foot comes on from the front, and nothing is left of the horsemen
city_("wings",2.8,storm(1.35,a=3.4,v_=3.1)+wings(5,near=-169.0,rear=-164.2,fell=5,last=1.5,n1=11,n2=3)+skein(-166.4,3,ram=hs,reach=1.7)+branch(-171,out=((22,-164.6),(52,-164)),out2=((17,-168),(52,-167)),turn_at=-167.5,x1=11,xs=(8,5.5)),E(-5,-134.5,11.5),E(0,-167,0),{"up":15,"fov":46,"dof":[3,32,1.4],"reach":50,"exposure":.88,"rush":1,"haze":.25,"vol":.12,"dust":.9},pre=1.4,eye2=E(-3.5,-137.5,10.2),to2=E(0,-166,0),shake=.45)
# and on down the hill: before them the empty slope, the camp, the army, the city, and nobody looks round
pl=-163.4
city_("plain",2.0,lean+foot2(d=-164)+skein(pl+4,1)+[hus(r,pl-9,8,3,run(r,pl-9)) for r in(-22.6,-11.3,0,11.3,22.6)],E(27,pl-21,9.5),E(-5,pl+27,4.0),{**toCity,"up":15,"fov":40,"dof":[3,50,1.2],"reach":60,"haze":.18,"rush":1,"exposure":1.04,"dust":.6},tents=tents(),pre=1.4,eye2=E(24,pl-12,8.8),to2=E(-6,pl+36,4.0),shake=.2)
city_("camp",3.2,guards+wave(cw,4,ram=list(range(len(guards))),reach=1.7),[-9.4,-33.4+CAMP,1.9],[-1.5,-43.5+CAMP,1.2],{"fov":42,"dof":[8,11,3],"rush":1,"exposure":1.05},fallen=False,tents=tents(),pre=2.3,eye2=[-9.0,-31.4+CAMP,1.9],to2=[0,-39+CAMP,1.0],shake=.4,cues=[{"at":round((t[2]-cw)/v+.15,2),"fall":t[3]["tag"]} for t in tents()])
shot("front",2.4,wave(-88.6,5),[2.6,-46.5,.6],[0,-60,1.6],{"fov":32,"dof":[7,14,3],"rush":1,"exposure":.8,"vol":.35,"reach":36},city=False,walls=[],fort=[],pre=2.5,to2=[0,-54,1.6])
sw=-80.5
city_("strike",3.5,[turk(-13,-39,14,6,faces=[[1,180]]),turk(0,-39,12,6,faces=[[1.2,180]]),turk(13,-39,14,6,faces=[[1.1,180]]),turk(-6.5,-31.5,14,4),turk(6.5,-31.5,14,4)]+wave(sw,4,ram=[0,1,2,3,4],reach=1.7),[-10.8,-35.2,2.0],[0,-43.5,1.0],{"fov":42,"dof":[9,10.5,4],"rush":1,"exposure":.92,"dust":.8},pre=2.9,eye2=[-9.8,-33.0,2.4],to2=[1,-38.5,.7],shake=.4)
few=lambda path=None,doom=None:[foot(-3.4,D0+1.2,4,1,[[p[0],-3.4,p[1]] for p in path] if path else None,hp=9),pike(0,D0+1.2,5,1,[[p[0],0,p[1]] for p in path] if path else None,hp=9),foot(3.4,D0+1.2,4,1,[[p[0],3.4,p[1]] for p in path] if path else None,hp=9)]
flee=lambda r,d,side,t=.0:turk(r,d,6,5,[[0,r,d],[6.6+t,r,d],[9.6+t,r+side*8.4,d+.8],[60,r+side*150,d+.8]])
city_("sweep",3.2,[turk(r,d,14,5,faces=[[5.4,180]],doom=[[.6,3,1]] if d<-18 else None) if d>-18 else turk(r,d,14,4,doom=[[.6,2.4,1]]) for r,d in((-19,-20),(-6.4,-21),(6.4,-21),(19,-20),(-15,-10.5),(0,-11.5),(15,-10.5))]+[flee(-3.2,-4.6,-1),flee(3.2,-4.6,1,.2)]+few()+wave(-80.5,5,ram=[0,1,2,3,4,5,6,7,8],reach=1.7),[7.4,3.3,3.7],[-3.5,-12,.9],{"fov":42,"dof":[5,13,2.4],"reach":45,"haze":.3,"rush":1,"vol":.10,"dust":.5,"exposure":1.12,"sat":1.12,"fill":1.0},tents=[],pre=5.6,eye2=[8.2,2.9,5.4],to2=[-3,-7.5,.3],ease=1,shake=.3)
hd=lambda r,d,stop:[[0,r,d],[(stop-d-4)/6.4,r,stop-4],[(stop-d-4)/6.4+1.5,r,stop],[60,r,stop]]
walk=[[0,D0+1.2],[1.6,D0+1.2],[2.8,D0+.3],[4.6,D0-1.6],[60,D0-1.6]]
out_=few(walk); out_[0]["cheer"]=[4.2,99]; out_[2]["cheer"]=[4.0,99]; out_[1]["cheer"]=[3.9,99]; out_[0]["kind"]=out_[2]["kind"]=["swordsman","rodelero"]
city_("out",3.8,out_+[turk(-6.2,-6.6,4,3,[[0,-6.2,-6.6,180],[1.0,-6.2,-6.6,180],[6,-19,-4,180],[60,-60,-4,180]]),turk(6.4,-7,4,3,[[0,6.4,-7,180],[1.2,6.4,-7,180],[6,19,-4,180],[60,60,-4,180]]),turk(0,-12,9,3,faces=[[.1,180]])]+[king(0,-27,hd(0,-27,-6.6),cheer=[5.0,99]),horn(1.75,-27.5,hd(1.75,-27.5,-7.2))]+[hus(r,-30,8,4,hd(r,-30,-10),ram=[3,4,5]) for r in(-11.3,0,11.3)],[-1.7,4.6,1.0],[.1,-6,1.9],{"fov":38,"dof":[8,8,3.5],"exposure":.82,"vol":.35,"dust":.8,"reach":34},pre=2.9,eye2=[-1.3,3.4,1.25],to2=[.1,-7,2.5])
# ----- the cut, on the beats of the song: [shot, first beat, seconds into the shot]
P=226/24 # seconds of quiet before the song begins
CUT=[("siege",None,0),("wait",-226+133,0),("guns",0,0),("rampart",4,0),("mine",9,0),("rush",14,0),("hold",18,0),("volley",24,0),("press",28,0),("empty",32,.1),("relief",37,0),("steady",44,0),("push",50,.125),("stand",56,0),("falter",63,0),("ridge",68,0),("horn",72,.13),("full",76,.04),("lances",78,.2),("gap",80,.125),("crush",83,.62),("wings",86,0),("plain",90,0),("camp",92,.85),("front",95,.4),("strike",97,.42),("sweep",101,.56),("out",105,0)]
F_=lambda b:0 if b is None else 226+b if b<0 else 226 if b==0 else 226+round(B(b)*24)
f=[F_(b) for _,b,_ in CUT]+[226+round(72.02*24)]
for (n,b,a),x,y in zip(CUT,f,f[1:]):
    L=(y-x)/24; S[n]["use"]=[round(a,3),round(a+L,4)]; assert S[n]["secs"]>=a+L-.001,(n,S[n]["secs"],a+L)
b0={n:x/24 for (n,_,_),x in zip(CUT,f)}
H=lambda n,b,*w:[n,round(P+B(b)-b0[n],3),*w] # on that beat
HEARD=[["siege",0,"wind",.10,9.6]]+[H("siege",b,"drum",g) for b,g in((-14,.10),(-12,.12),(-10,.14),(-8,.16))]+[H("wait",b,"drum",g) for b,g in((-6,.17),(-5,.18),(-4,.20),(-3,.22),(-2,.25),(-1.5,.2),(-1,.30),(-.5,.26))]+[H("siege",-12.8,"cannon",.10,.8,-.5),H("siege",-10.8,"cannon",.12,.8,.4),H("siege",-8.8,"cannon",.10,.8,-.2),
 *[H("guns",b,"drum",g) for b,g in((0,.26),(1,.22),(2,.20),(3,.17))],*[H("rampart",b,"drum",g) for b,g in((4,.13),(5,.10),(6,.07))],["siege",.6,"crackle",.05,4.8,16,.1],["guns",.1,"crackle",.07,2.7,14,.3],["rampart",.05,"crackle",.24,3.1,20,.2],["mine",.0,"crackle",.08,1.8,10,-.2],
 H("guns",0,"cannon",.46,1.2,.1),H("guns",1,"cannon",.34,1.0,-.3),H("guns",3,"cannon",.38,1.1,-.1),H("rampart",5,"cannon",.34,.9,.3),H("rampart",7,"cannon",.42,1.2,-.1),H("rampart",8.98,"cannon",.30,1.0,.3),H("mine",12,"cannon",.62,1.8,0),H("mine",12.12,"cannon",.45,2.4,.2),
 H("volley",25,"volley",.30,9),H("volley",27,"volley",.32,9),H("press",28.2,"fight",.13,2.4,14),H("relief",38,"horses",.16,3.6,20),H("relief",41,"volley",.24,18),H("steady",44,"horses",.26,3.7,26),H("steady",45,"volley",.36,18),H("steady",47,"volley",.34,18),H("steady",49,"volley",.36,20),H("push",50,"horses",.20,3.7,22),H("push",51,"fight",.12,3.0,12),H("push",53,"volley",.26,9),H("stand",56,"fight",.14,4.3,15),H("falter",63,"fight",.12,3.0,12),
 H("horn",74,"horn",.40,57,2.3,.15),H("horn",74,"horn",.22,45,2.3,.15),H("lances",78,"horses",.30,1.3,20),H("gap",80,"horses",.60,1.9,80),H("crush",83,"horses",.64,1.9,80),H("crush",84,"cannon",.40,1.5,0),H("crush",84,"fight",.18,1.2,18),H("wings",86,"horses",.60,2.5,80),H("wings",86,"fight",.20,2.5,20),H("wings",88,"cannon",.22,1.4,0),H("plain",90,"horses",.50,1.3,80),H("camp",92,"horses",.60,1.9,70),H("front",95,"horses",.70,1.3,80),H("strike",97,"horses",.54,2.6,60),H("strike",99,"cannon",.42,1.7,0),H("strike",99,"fight",.14,1.3,18),H("sweep",101,"horses",.40,2.6,50),H("sweep",101,"fight",.09,2.6,12),H("out",105,"horses",.30,2.0,24)]
out={"dress":"vienna.js","terrain":"terrain.png","before":round(P,4),"rise":5.45,"against":"dune","noflag":["france","rome"],"cut":[c[0] for c in CUT],"heard":HEARD,"look":base,"shots":{c[0]:S[c[0]] for c in CUT}}
S["siege"]["stills"]=[.3,5.2]; S["plain"]["stills"]=[.6]; S["wings"]["stills"]=[.3,1.6]; S["push"]["stills"]=[2.2]; S["gap"]["stills"]=[.7,1.8]; S["crush"]["stills"]=[.9,1.8]; S["relief"]["stills"]=[2.7]; S["ridge"]["stills"]=[1.4]; S["horn"]["stills"]=[.4,1.05,2.2]; S["lances"]["stills"]=[1.4]; S["steady"]["stills"]=[.6,1.9]; S["guns"]["stills"]=[.6]; S["press"]["stills"]=[1.8]; S["front"]["stills"]=[1.6]; S["mine"]["stills"]=[1.0]; S["out"]["stills"]=[1.6,3.4]
json.dump(out,open(os.path.join(HERE,'vienna.json'),'w'))
print(len(CUT),'shots',sum(S[c[0]]["use"][1]-S[c[0]]["use"][0] for c in CUT),'s; filmed',sum(S[c[0]]["secs"] for c in CUT))
