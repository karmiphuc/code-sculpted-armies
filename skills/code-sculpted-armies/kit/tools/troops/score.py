# Scores a blind test: python tools/troops/score.py TAG "guess1 guess2 ..."   TAG as given to blind.mjs, one guess for each number on the sheet
import json,sys
if len(sys.argv)<3:sys.exit('python tools/troops/score.py TAG "guess1 guess2 ..."')
R=dict(l.split(':') for l in 'militia:foot swordsman:foot guard:foot pathfinder:foot champion:foot manatarms:foot huscarl:foot rodelero:foot legionary:foot spearman:spear pikeman:spear halberdier:spear billman:spear axeman:shock raider:shock mauler:shock vanguard:shock zweihander:shock berserker:shock ironmonk:shock samurai:shock slinger:bow archer:bow skirmisher:bow crossbow:bow longbow:bow pavise:bow falconer:bow yeoman:bow javelineer:bow arbalest:bow handgunner:bow repeater:bow yumi:bow scout:horse rider:horse outrider:horse lancer:horse knight:horse sunlance:horse hussar:horse horsebow:horse windbow:horse sergeant:horse gendarme:horse paladin:horse conquistador:horse cataphract:horse monk:support abbot:support herald:support villager:worker ram:siege ballista:siege mangonel:siege trebuchet:siege scorpion:siege onager:siege siegeTower:siege bombard:siege organCart:siege'.split())
K=json.load(open('out/troops/blind-%s.json'%sys.argv[1]));G=sys.argv[2].split();a=b=0
for k,g in zip(K,G):
    a+=k['kind']==g;b+=R[k['kind']]==R[g]
    if k['kind']!=g:print(k['n'],k['realm'],'was',k['kind'],'guessed',g)
print('kind',a,'role',b,'of',len(K))
