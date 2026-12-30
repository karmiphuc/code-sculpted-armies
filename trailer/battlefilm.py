"""Writes battle.json, the film as cameras inside the one battle of battle.js: python3 trailer/battlefilm.py
   from: the second of the battle at which a shot opens. It never goes back. The places are those of vienna.py."""
import os,json
HERE=os.path.dirname(os.path.abspath(__file__)); src=open(os.path.join(HERE,'vienna.py')).read(); exec(compile(src[:src.index('# ----- the cut')].replace("__file__",repr(os.path.join(HERE,'vienna.py'))),'vienna.py','exec')); S.clear()
MINE=30
def cam(name,at,secs,eye,to,look=None,**k):
    pre=k.setdefault('pre',1.5); k.setdefault('tents',tents()); k['from']=at
    if at-pre>MINE: fall={}
    elif at+secs<MINE: fall={'fallen':False}
    else: fall={'blow':round(MINE-at+pre,2)}
    city_(name,secs,[],eye,to,look,**fall,**k)
G2={"up":15,"reach":50,"exposure":.95,"dust":.6}
cam('t-relief',62,2,E(-47,-196,10.5),E(8,-152,5.0),{**toCity,**G2,"fov":36,"dof":[4,45,1.4],"haze":.2},eye2=E(-46,-195,10))
cam('t-panic',107.6,2,E(-10,-146,4.6),E(9,-168,.8),{**G2,"fov":44,"dof":[8,18,3]},eye2=E(-9.6,-145,4.4))
cam('t-flight',110.5,2,E(4,-134,1.7),E(26,-154,.9),{**G2,"fov":42,"dof":[9,12,3]},eye2=E(4.4,-133.6,1.7))
cam('t-camp',112.6,2,[-9.4,-33.4+CAMP,1.9],[-1.5,-43.5+CAMP,1.2],{"fov":46,"dof":[8,11,3],"exposure":1.05},eye2=[-9.2,-33+CAMP,1.9])
cam('t-foot',118.2,2,[-6,-49,2.2],[6,-66,.9],{"fov":46,"dof":[8,12,3],"exposure":1.0},eye2=[-5.8,-48.6,2.2])
cam('battle',0,150,E(-3,-219,8.8),E(.6,-181,3.5),{**toCity,"up":14,"sun":18,"fov":44,"dof":[3,60,1.2],"reach":60,"haze":.25,"exposure":1.02},pre=0)
out={"dress":"vienna.js","terrain":"terrain.png","battle":1683,"before":0,"against":"dune","noflag":["france","rome"],"look":base,"shots":S}
json.dump(out,open(os.path.join(HERE,'battle.json'),'w'),separators=(',',':')); print(len(S),'shots')
