  var Eb = "cv-grand-war-1-", j0 = (i) => {
    try {
      return JSON.parse(localStorage.getItem(Eb + i));
    } catch {
      return null;
    }
  }, Tb = (i, e) => {
    try {
      return localStorage.setItem(Eb + i, JSON.stringify(e)), true;
    } catch {
      return frRetry(i, e);
    }
  }, Q0 = [0.5, 1, 2, 4], kb = 1e7, Cb = 500 / te.villager.pop;
function BA(i){let w=roadW;try{roadUse(roadWidth(i?.state?.options));return roadValidate(i)}finally{roadUse(w)}}function roadValidate(i){
    if (!i || i?.state?.schema !== 2) throw Error("Unknown save format");
    let e = JSON.stringify(i);
    if (e.length > kb || /[<>&"']/.test(e.replace(/"/g, "")) || /\\["\\]|__proto__/.test(e)) throw Error("Invalid save data");
    let { state: t, view: n } = i, s = t.options.height ?? 128;
    if (!Array.isArray(t.teams) || t.teams.length < 2 || t.teams.length > 8 || t.teams.length !== t.options.players || !Number.isInteger(t.options.alliances) || t.options.alliances < 2 || t.options.alliances > t.teams.length || !Array.isArray(t.sidePlans) || t.sidePlans.length !== t.options.alliances || !t.sidePlans.every((l) => l && Number.isInteger(l.target) && Number.isFinite(l.expires)) || !Array.isArray(t.fallen) || t.fallen.length > Xu || !Array.isArray(t.options.realms) || t.options.realms.length !== t.teams.length || (t.options.worldSize!=null&&(!!t.options.road||!Object.hasOwn(worldSizes,t.options.worldSize)||s!==worldHeight(t.options))||(t.options.crossings&&!t.options.road||t.options.road?!roadMapValid(t.options):t.options.worldSize==null&&![128,256].includes(s))) || t.explored.length !== roadW * s || t.visible.length !== roadW * s || !Object.hasOwn(Wn, t.options.map) || !Object.hasOwn(Ua, t.options.mode) || !Number.isSafeInteger(t.ticks) || !Number.isFinite(n.x + n.z + n.span + n.angle + n.pitch) || n.span < 5 || n.span > 1200) throw Error("Invalid map");
    if (!Array.isArray(t.entities) || t.entities.length > (t.options.crossings||t.options.worldSize?22000:1e4) || !Array.isArray(t.projectiles) || t.projectiles.length > 3e3 || !t.projectiles.every((l) => l && Number.isFinite(l.tx + l.tz + l.x + l.z + l.left + l.duration + l.damage) && l.duration > 0 && l.left > 0 && (l.block == null || [0.25, 0.5].includes(l.block) && Number.isFinite(l.unblocked)) && (l.padding == null || Number.isFinite(l.padding + l.power))) || !Array.isArray(t.logs) || t.winner !== null && (!Number.isInteger(t.winner) || t.winner < 0 || t.winner >= t.options.alliances) || !Number.isSafeInteger(t.id) || !Object.values(i.groups || {}).every(Array.isArray)) throw Error("Incomplete save");
    let r = new Map(t.entities.map((l) => [l.id, l])), o = (l) => Number.isFinite(l.x + l.z) && gi(l.x, l.z, s), a = (l) => Number.isInteger(l) && l >= 0 && l < t.teams.length, f = (l) => typeof l == "string" && rdSquadKey(t.options,l), c = (l) => Number.isInteger(l) && l >= 0 && l <= 3;
    if (t.bands !== void 0) {
      let l = (p) => Number.isSafeInteger(p) && p > 0 && p < t.id, h = (p) => p && (p.ranks == null || Number.isInteger(p.ranks) && p.ranks > 0 && p.ranks <= Cb) && o(p.point) && Object.hasOwn(ts, p.shape) && ["move", "guard", "march", "attack"].includes(p.order);
      if (!Number.isSafeInteger(t.nextBand) || t.nextBand < 0 || !Array.isArray(t.bands) || t.bands.length > 1024) throw Error("Invalid orders");
      for (let p of t.bands) if (!h(p) || !a(p.team) || !Number.isSafeInteger(p.id) || p.id > t.nextBand || !Number.isFinite(p.turn + p.rotation + p.yaw + p.travel + p.total + p.length) || p.scouting != null && ![-1, 0, 1].includes(p.scouting) || p.screen != null && (p.tactic !== "flank" || p.order !== "move" || !Number.isSafeInteger(p.screen) || p.screen <= 0 || p.screen > t.nextBand) || p.travel < 0 || !Array.isArray(p.slots) || p.slots.length > Cb || !p.slots.every((A) => l(A.id) && o(A) && Number.isFinite(A.side + A.depth) && Object.hasOwn(te, A.kind)) || !Array.isArray(p.path) || !p.path.every((A) => o(A) && Number.isFinite(A.fx + A.fz + A.start + A.end)) || !Array.isArray(p.gates) || !p.gates.every((A) => Number.isFinite(A.entry + A.exit + A.begin + A.end + A.duration) && p.slots.every((m) => Number.isFinite(A.files[m.id][0] + A.files[m.id][1]))) || !Array.isArray(p.queue) || p.queue.length > 12 || !p.queue.every((A) => h(A) && (A.angle == null || Number.isFinite(A.angle)) && (A.order !== "attack" || l(A.target)))) throw Error("Invalid formation");
    }
    if (r.size !== t.entities.length) throw Error("Duplicate object");
    if (!Array.isArray(t.ruins) || t.ruins.length > bc || !t.ruins.every((l) => o(l) && a(l.team) && Me[l.kind]?.size === l.size && Number.isFinite(l.at) && l.at <= t.ticks * Wt && l.at >= t.ticks * Wt - xc)) throw Error("Invalid ruins");
    let d = /* @__PURE__ */ new Set();
    for (let l of t.fallen) {
      if (!o(l) || !(a(l.team)||t.camps&&l.team===watchSide&&l.kind==="spearman") || !Number.isSafeInteger(l.id) || l.id <= 0 || l.id >= t.id || r.has(l.id) || d.has(l.id) || !c(l.variant) || !Object.hasOwn(te, l.kind) || !Number.isFinite(l.angle + l.at + l.above) || l.above < 0 || l.above > 6 || l.at < 0 || l.at > t.ticks * Wt || t.ticks * Wt - l.at > gc || !Ti[l.age]) throw Error("Invalid battlefield remains");
      d.add(l.id);
    }
    for (let l of t.entities) {
      if (!Number.isSafeInteger(l.id) || l.id <= 0 || l.id >= t.id || !o(l)) throw Error("Invalid map object");
      if (l.type === "node") {
        if (!ai.includes(l.kind) || l.size !== 1 || !(l.amount > 0)) throw Error("Invalid deposit");
        continue;
      }
      if (!(a(l.team)||t.camps&&[watchSide,vacantSide].includes(l.team)) || t.teams[l.team]?.out || !(l.hp > 0 && l.hp <= l.max + 1e-3)) throw Error("Invalid owner or health");
      if (l.type === "unit") {
        if (!Object.hasOwn(te, l.kind) || !c(l.variant) || l.battery != null && (l.kind !== "trebuchet" || ![-1, 0, 1].includes(l.battery)) || l.depart != null && (l.kind !== "trebuchet" || !o(l.depart)) || l.setup != null && (l.kind !== "trebuchet" || !Number.isFinite(l.setup) || l.setup < 0 || l.setup > 1) || l.setting != null && (l.kind !== "trebuchet" || ![-1, 0, 1].includes(l.setting)) || l.climb && (l.post || !Jt(l.kind) || !Qo(r.get(l.climb.fort)) || !r.get(l.climb.fort)?.invaders?.includes(l.id) || !o(l.climb.from) || !o(l.climb.edge) || !o(l.climb.lip) || l.climb.prev != null && (!Number.isFinite(l.climb.prev) || l.climb.prev < 0 || l.climb.prev > 1) || l.climb.wait != null && typeof l.climb.wait != "boolean" || l.climb.entry != null && typeof l.climb.entry != "boolean" || typeof l.climb.out != "boolean" || !Number.isFinite(l.climb.rise) || l.climb.rise < 0 || l.climb.rise > 1) || l.blessedUntil != null && (!Number.isFinite(l.blessedUntil) || l.blessedUntil > t.ticks * Wt + 8.001) || l.blessReady != null && (l.kind !== "abbot" || !Number.isFinite(l.blessReady) || l.blessReady > t.ticks * Wt + 12.001) || l.survey && (l.kind !== "villager" || l.team || l.order !== "build" || !o(l.survey) || l.survey.path && (!Array.isArray(l.survey.path) || !l.survey.path.every(o))) || l.destination && !o(l.destination) || l.attackPlan && !["flank", "breach"].includes(l.attackPlan) || l.pursuit && !o(l.pursuit) || l.escort && (l.tactic !== "escort" || !l.guard || !Number.isSafeInteger(l.escort.id) || !Number.isFinite(l.escort.dx + l.escort.dz)) || l.resumeUntil != null && !Number.isFinite(l.resumeUntil) || l.swing && (!Number.isFinite(l.swing.at) || l.swing.at > t.ticks * Wt || l.swing.at < 0 || !Number.isSafeInteger(l.swing.to) || l.swing.to < 0 || l.swing.to >= t.id || typeof l.swing.spent != "boolean" || typeof l.swing.mobile != "boolean" || ![0.2, 0.3, 0.4, 0.5, 0.6].includes(l.swing.delay)) || l.barrage && (!o(l.barrage) || !te[l.kind]?.splash || te[l.kind].range <= 2) || l.order === "bombard" && !l.barrage || l.approach && (!o(l.approach) || !Number.isFinite(l.approach.tx + l.approach.tz)) || l.detour && (!l.detour.length || !l.detour.every(o)) || l.facing != null && !Number.isFinite(l.facing) || l.shape && !Object.hasOwn(ts, l.shape) || l.evade && (!o(l.evade) || !Number.isFinite(l.evade.start + l.evade.until)) || l.squad && !f(l.squad) || l.momentum && !Number.isFinite(l.momentum + l.runAngle) || l.steady && !Number.isFinite(l.front) || !Array.isArray(l.list) || !l.list.every((h) => Number.isSafeInteger(h) || l.kind === "villager" && !l.team && h && o(h) && Number.isInteger(h.x) && Number.isInteger(h.z) && !h.path && !h.until) || l.route && !l.route.every(o) || l.post && (!r.get(l.post)?.seats?.includes(l.id) || !Gs(l.kind, r.get(l.post))) || l.door && (!Number.isSafeInteger(l.door) || l.door < 1 || l.door >= t.id) || l.gallery && (!l.post || !Array.isArray(l.gallery.path) || l.gallery.path[0] !== l.post || l.gallery.path.length < 2 || l.gallery.path.length > eu + 1 || !l.gallery.path.every((h) => Number.isSafeInteger(h) && h > 0 && h < t.id && (!r.has(h) || r.get(h).team === l.team && Me[r.get(h).kind]?.seats)) || !Number.isInteger(l.gallery.at) || l.gallery.at < 0 || l.gallery.at >= l.gallery.path.length || typeof l.gallery.out != "boolean" || !Number.isFinite(l.gallery.y) || l.gallery.y < 0 || l.gallery.y > 5)) throw Error("Invalid unit");
      } else if (l.type === "building" && Object.hasOwn(Me, l.kind)) {
        let h = Me[l.kind];
        if(svTrains(l.kind)&&(typeof l.done!=="boolean"||l.done!==(l.progress===1)))throw Error("Invalid training site")
        if (l.size !== h.size || l.postMode && (!h.seats || !Ga.includes(l.postMode)) || l.upgrade && (!l.done || hn[l.upgrade]?.site !== l.kind) || l.install && (!l.done || l.upgrade || hn[l.install.key]?.site !== l.kind || !Number.isFinite(l.install.left) || l.install.left <= 0 || l.install.left > hn[l.install.key].time) || l.ladders != null && (!Qo(l) || !Array.isArray(l.ladders) || l.ladders.length > rd(l) || l.ladders.some((p) => !p?.from || !p.edge || !p.lip || !o(p.from) || !o(p.edge) || !o(p.lip))) || l.invaders && (!Qo(l) || !Array.isArray(l.invaders) || l.invaders.length > Oa(l) || new Set(l.invaders).size !== l.invaders.length || l.invaders.some((p) => r.get(p)?.climb?.fort !== l.id)) || l.aim != null && !Number.isFinite(l.aim) || l.emplacementCD != null && !Number.isFinite(l.emplacementCD) || l.site != null && (!Number.isInteger(l.site) || l.site >= 0 || t.sites?.[-1 - l.site]?.fort !== l.id) || !Array.isArray(l.seats) || l.seats.length > Ha(l) || new Set(l.seats).size !== l.seats.length || fr(l) > 0 && (l.seats.filter((p) => Mn(r.get(p)?.kind)).length > (h.engines || 0) || l.seats.filter((p) => Jt(r.get(p)?.kind)).length > fr(l) || l.seats.filter((p) => zs(r.get(p)?.kind)).length > h.seats - (h.engines || 0)) || l.seats.some((p) => r.get(p)?.post !== l.id || r.get(p)?.team !== l.team) || !Array.isArray(l.queue) || l.queue.some((p) => (l.outpost==null&&te[p.kind]?.site !== l.kind) || p.squad && !f(p.squad))) throw Error("Invalid building");
      } else throw Error("Unknown object");
    }
    if(t.entities.some(b=>b.keepStonePaid!=null&&(b.type!=='building'||b.kind!=='keep'||b.keepStonePaid!==250||b.lcCost||b.site!=null||b.outpost!=null)))throw Error('Invalid citadel payment');
    if(t.entities.some(b=>b.satellite!=null&&(b.satellite!==true||b.type!=="building"||b.kind!=="hall"||b.site!=null||b.outpost!=null)))throw Error("Invalid satellite")
    if(t.entities.some(b=>b.satGuard!=null&&(b.satGuard!==true||b.type!=="building"||b.kind!=="tower"||!t.options.worldSize)))throw Error("Invalid satellite defense")
    sbValidate(t,r);rdCheck(t);opValidate(t);lcCheckSave(t);rxValidate(t);beaconCheck(t,r);let u = mo({ ...t.options, height: s });
    if (t.sites != null) {
      let l = u.map((p) => p.home), h = sc(l, Xo(t.options.map, l, s), t.options.war);
      if (!Array.isArray(t.sites) || t.sites.length !== 0 && t.sites.length !== h.length) throw Error("Invalid towns");
      for (let [p, A] of t.sites.entries()) {
        let m = h[p], x = r.get(A.fort);
        if (!Number.isFinite(A.progress) || A.progress < 0 || A.progress >= 1 || !Number.isFinite(A.rebuild) || A.rebuild < 0 || A.rebuild > t.ticks * Wt + Za + 0.01 || A.rebuild && A.progress || A.guarded != null && typeof A.guarded != "boolean" || typeof A.contested != "boolean" || A.claimant !== -1 && !a(A.claimant) || !A.progress != (A.claimant === -1) || (A.owner === -1 ? A.fort !== 0 : !a(A.owner) || !x?.done || x.team !== A.owner || x.site !== m.id || x.x !== m.x || x.z !== m.z || x.kind !== m.kind || A.progress && u[A.owner].alliance === u[A.claimant].alliance || A.rebuild)) throw Error("Invalid town state");
      }
    }
    for (let l of t.teams) {
      if (!a(l.id) || t.teams[l.id] !== l || l.alliance !== u[l.id].alliance || l.faction !== u[l.id].faction || l.home.x !== u[l.id].home.x || l.home.z !== u[l.id].home.z || l.home.sign !== u[l.id].home.sign || !l.loadouts || l.posts != null && !Ga.includes(l.posts) || l.squadTargets && !Object.entries(l.squadTargets).every(([h, p]) => Object.hasOwn(Is, h) && Number.isInteger(p) && p >= 0 && p <= rdMax(t.options,h)) || l.squads && !Object.entries(l.squads).every(([h, p]) => f(h) && Number.isInteger(p?.leg) && (!p.point || o(p.point))) || l.returnIdle != null && typeof l.returnIdle != "boolean" || !Object.hasOwn(_l, l.style) || !Object.hasOwn(Ht, l.faction) || !Ti[l.age] || !l.tech.every((h) => Object.hasOwn(Pi, h)) || ![...l.tech, l.study?.key, ...l.backlog.map((h) => h.key)].every((h) => !Pi[h]?.requires || l.age === 4 && es(l.faction, h) && l.tech.includes(Pi[h].requires)) || ![l.study, ...l.backlog].every((h) => !h || Object.hasOwn(Pi, h.key) || ["2", "3", "4"].includes(h.key)) || !ai.every((h) => Number.isFinite(l.res[h]) && l.res[h] >= 0) || l.rations != null && (!Number.isFinite(l.rations) || !Number.isInteger(2 * l.rations) || l.rations < 0 || l.rations >= 60) || !l.ledger || !l.totals || !l.report || !Object.keys(qn).every((h) => typeof l.orders[h] == "boolean" && Object.hasOwn(qn[h].modes, l.policy[h]))) throw Error("Invalid realm");
      if(!l.out){
        const halls=t.entities.filter(b=>b.team===l.id&&b.kind==="hall")
        const home=halls.filter(b=>!b.satellite),sat=halls.filter(b=>b.satellite)
        if(home.length>1||sat.length>1||l.hall!==(home[0]?.id??0)||
           sat.some(b=>!t.options.worldSize||l.age<2||b.original||$(b,l.home)<28**2||$(b,l.home)>55**2)||
           halls.some(b=>typeof b.done!=="boolean"||b.done!==(b.progress===1))||
           (!halls.some(b=>b.done)&&!svAlive(l,t.entities,t.entities)&&!wrCourtSaved(t,l.id)))throw Error("Invalid surviving faction")
      }
    }
    return i;
  }
  function lcInstall(app){
 const css=document.createElement('style')
 css.textContent=`
 body:has(#lcOpen:not([hidden])) #news{margin-top:39px}
 #lcOpen,#lcCard button{font:600 13px Inter,system-ui;cursor:pointer;color:#f7ebc9;border:1px solid #ac9056;border-radius:6px;background:#1c2d34;padding:9px 14px}
 #lcOpen{position:fixed;top:91px;left:50%;transform:translateX(-50%);z-index:7;box-shadow:0 3px 10px #0b141b77;letter-spacing:.25px}
 #lcCard{width:min(690px,94vw);padding:0;max-height:93vh;background:#14232b;color:#f8efd7;border:1px solid #d6b577;border-radius:13px;box-shadow:0 10px 80px #000b;font:14px/1.45 Inter,system-ui}
 #lcCard::backdrop{background:#05131899}#lcCard .lcHeader{isolation:isolate;position:relative;overflow:hidden;padding:22px;background:#14232b}
 #lcCard .ageArt{position:absolute;right:0;top:-50%;width:62%;height:200%;z-index:-2}
 #lcCard .lcHeader:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#14232b 37%,transparent 100%),linear-gradient(0deg,#14232b,transparent 65%);z-index:-1}
 #lcCard h2{font:700 27px Cinzel,Georgia;margin:3px 0}#lcCard small{color:#f0cd8b;text-transform:uppercase;letter-spacing:1.5px;font-weight:700}
 #lcCard .lcBody{padding:0 22px 19px}#lcOptions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:12px;margin:8px 0 13px}
 #lcOptions button{white-space:normal;height:auto;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:9px;text-align:left;font-size:14px;font-weight:450;line-height:1.43;background:#ecdfc5;color:#17272f;padding:16px;border:2px solid transparent}
 #lcOptions button[aria-pressed=true]{border-color:#f5c464;background:#fff3d7;box-shadow:0 0 0 2px #f5c464}
 #lcOptions button>*{white-space:normal;max-width:100%;overflow-wrap:anywhere}#lcOptions b{font:750 19px Cinzel,Georgia}#lcOptions small{color:#83511c;font-size:10px}
 #lcCard button:hover,#lcOpen:hover{filter:brightness(1.1)}#lcCard button:focus-visible{outline:3px solid #59d9ec;outline-offset:3px}
 #lcCard .lcRow{display:flex;gap:8px;justify-content:space-between;align-items:center;flex-wrap:wrap}
 #lcCard #lcConfirm{color:#202123;background:#ebc379}#lcCard #lcConfirm:disabled{opacity:.48;cursor:default}
 #lcCard .lcText{color:#cfdbda;font-size:13px}#lcCard #lcError{color:#ffd186;min-height:24px;margin:10px 0}#lcOpen[hidden]{display:none!important}
 #lcAges{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px}
 #lcAges button{font-size:12px;padding:7px 11px;min-height:0;height:auto;font-weight:500;border-color:#647479}
 #lcAges button[aria-current=true]{border-color:#e6bc6f;color:#f8d491;background:#31434a}
 #lcAges button:disabled{opacity:.5;cursor:default}
 #lcOptions button{justify-content:flex-start}
 #lcCard #lcError:empty{display:none}#lcDetail{margin-bottom:15px}
 #lcOptions .lcThumb{width:56px;height:51px;object-fit:contain;margin:-4px 0}
 @media(max-height:640px){#lcOptions .lcThumb{display:none}}
 @media(max-width:880px){#lcOpen{top:68px;font-size:11px;padding:6px 8px}}
 `
 document.head.append(css)
 const button=app.lcButton=document.createElement('button'),dlg=app.lcDialog=document.createElement('dialog')
 button.id='lcOpen';button.hidden=true;button.title='Landmarks · Alt+L';dlg.id='lcCard';dlg.setAttribute('aria-labelledby','lcTitle')
 document.body.append(button,dlg)
 button.onclick=()=>lcShow(app,lcNext(app.game))
 window.addEventListener('keydown',ev=>{
  if(dlg.open){
   if(ev.key==='Escape'){ev.preventDefault();dlg.querySelector('#lcLater').click()}
   ev.stopImmediatePropagation()
  }else if(ev.altKey&&ev.code==='KeyL'&&!button.hidden){ev.preventDefault();ev.stopImmediatePropagation();button.click()}
 },true)
}
function lcNext(g){
 const t=g.me
 for(let age=2;age<=t.age;age++)if(!lcSite(g,t,age)?.done)return age
 return Math.min(t.age+1,4)
}
function lcPanel(app){
 const g=app.game,t=g.me,button=app.lcButton
 if(!button)return
 const hide=!t.lc||t.out||g.trial||g.winner!==null||app.hud.modal||app.hide
 button.hidden=!!hide||app.lcDialog.open
 if(hide||app.lcDialog.open)return
 const age=lcNext(g),b=lcSite(g,t,age)
 const title=b?(b.done?'Landmarks · Imperial':Me[b.kind].name+' · '+Math.floor(b.progress*100)+'%'):(age<=t.age?'Rebuild landmark':'Landmarks · '+Ti[age].replace(' Age',''))
 if(button.textContent!==title)button.textContent=title
 if(g.lcPrompt){
  const requested=g.lcPrompt
  delete g.lcPrompt
  if(t.orders.research&&requested===t.age+1&&!t.lc.wait&&!lcIssue(g,t,requested))lcShow(app,requested,true)
 }
}
function lcShow(app,age,auto=false){
 const g=app.game,t=g.me,dlg=app.lcDialog
 if(!t.lc||dlg.open||t.out||app.hud.modal||g.winner!==null)return
 const prior=t.lc.picks[age-2],b=lcSite(g,t,age),locked=prior>=0
 const cost=Object.entries(lcPrice(t,age)).filter(([,n])=>n).map(([k,n])=>n+' '+k).join(' · ')
 const workers=auto?[]:app.villagers.slice()
 const issue=b?'':lcIssue(g,t,age)
 const title=b?(b.done?'Your landmarks':'Under construction'):locked?'Rebuild your landmark':'Choose your landmark'
 dlg.innerHTML=`<div class="lcHeader"><div class="ageArt age${age}"></div><small>${Ht[t.faction].name} · ${Ti[age]}</small><h2 id="lcTitle">${title}</h2><div>${b?(b.done?'Active while standing':Math.floor(b.progress*100)+'% built'):cost}</div></div><div class="lcBody"><div id="lcAges" aria-label="Landmark ages"></div><div id="lcOptions"></div><div class="lcText" id="lcDetail"></div><div id="lcError" role="status"></div><div class="lcRow"><button id="lcLater">${b?'Close':'Decide later'}</button><button id="lcConfirm" disabled>Choose a building</button></div></div>`
 const el=s=>dlg.querySelector('#lc'+s),ok=el('Confirm')
 for(let a=2;a<=4;a++){
  const tab=document.createElement('button'),site=lcSite(g,t,a)
  tab.textContent=Ti[a].replace(' Age','')+' · '+(site?(site.done?'Active':'Building'):a<=t.age?'Lost':a===t.age+1?'Next':'Locked')
  tab.disabled=a>t.age+1
  tab.setAttribute('aria-current',String(a===age))
  tab.onclick=()=>{if(a!==age){dlg.close();lcShow(app,a,auto)}}
  el('Ages').append(tab)
 }
 let choice=prior
 const pick=k=>{
  choice=k
  for(const card of el('Options').children)card.setAttribute('aria-pressed',String(+card.dataset.choice===k))
  ok.textContent=(locked?'Rebuild ':'Build ')+lcCatalog[t.faction][k][0]
  ok.disabled=!!issue
 }
 const list=locked?[prior]:[2*(age-2),2*(age-2)+1]
 for(const k of list){
  const [name,role,text]=lcCatalog[t.faction][k],card=document.createElement('button'),site=lcSite(g,t,lcAge(k))
  card.dataset.choice=k
  card.innerHTML='<small>'+(b?(site?.done?'Active':site?'Building':'Lost'):role)+'</small><b>'+name+'</b><span>'+text+'</span>'
  const thumb=document.createElement('img')
  thumb.alt='';thumb.className='lcThumb';thumb.draggable=false
  thumb.src=app.view.portraits.image(lcKey(k,t),t,0)
  card.prepend(thumb)
  if(b){card.onclick=()=>{dlg.close();if(site){app.select([site],true)}else lcShow(app,lcAge(k))}}
  else card.onclick=()=>pick(k)
  el('Options').append(card)
 }
 el('Detail').textContent=b?'Select the building to locate it. A lost landmark can be rebuilt in its original age tab.':(workers.length?'Use your selected villagers':'Assign up to two available builders')+' at an open site near the Hall. '+(locked?'The original choice is permanent.':'Confirming locks this choice for the match.')+(age>t.age?' Construction advances the age.':'')+' Benefits stop if the landmark falls.'
 el('Error').textContent=issue
 if(b)ok.hidden=true
 else if(locked)pick(prior)
 el('Later').onclick=()=>{
  if((auto&&t.age<4&&!lcSite(g,t,t.age+1))||(!b&&age>t.age&&!issue)){t.lc.wait=true;t.bank=Se();delete g.lcPrompt}
  dlg.close()
 }
 ok.onclick=()=>{
  if(choice<0||app.game!==g)return
  const why=lcPlace(g,t,choice,workers)
  if(why){el('Error').textContent=why;return}
  dlg.close()
  delete g.lcPrompt
  const site=lcSite(g,t,age)
  app.hud.open('');app.select([site],true)
  app.hud.notice(lcCatalog[t.faction][choice][0]+' started.','Hammer')
 }
 app.keys.clear()
 dlg.showModal()
 el('Later').focus()
}

function lcTree(id,age){
 const pair=lcCatalog[id].slice(2*age-4,2*age-2)
 return '<section class="treeTech"><b>Choose one landmark</b>'+pair.map(([name,,text])=>'<p><strong>'+name+'</strong> · '+text+'</p>').join('')+'</section>'
}
function lcAgeText(g,t,age){
 const k=t.lc.picks[age-2]
 if(k<0)return 'Build '+lcCatalog[t.faction][2*age-4][0]+' or '+lcCatalog[t.faction][2*age-3][0]+'.'
 const b=lcSite(g,t,age)
 return lcCatalog[t.faction][k][0]+' · '+(!b?'Rebuild':b.done?'Active':Math.floor(b.progress*100)+'% built')
}
function rdPolicy(g){
 return '<label class="doctrine">Frontier<select id="rdMode">'+sr({manual:'Manual',support:'Support',auto:'Auto'},g.me.roadAI.mode)+'</select></label>'
}
function rdModels(v,g){rdCartView(v,g)}
function rdMini(g,n,r){
 n.save()
 for(const s of g.camps){
  const seen=rdVision(g,g.me,s)
  n.beginPath();n.arc(s.x*r,s.z*r,11,0,Math.PI*2);n.fillStyle=seen&&s.owner>=0?Ui[s.owner]:'#241f1b';n.fill()
  n.strokeStyle=seen&&s.contested?'#ff8372':'#ffdb85';n.lineWidth=2;n.stroke()
  n.fillStyle='#fff7cf';n.font='bold 15px system-ui';n.textAlign='center';n.fillText(['M','P','G' ][rdKind(s)],s.x*r,s.z*r+5)
 }
 n.restore()
}
function rdSummary(g,s,live){
 const r=g.me.roadAI.seen[s.k]
 if(!live&&s.owner===0)return 'Held · Send a scout'
 if(!live)return r?'Seen '+Math.floor(g.time-r.time)+'s ago · '+(r.owner===0?'Yours':r.owner<0?'Neutral':g.friendly(0,r.owner)?'Ally':'Rival'):'Scout this road'
 if(!s.fort)return 'Rebuilding · '+Math.ceil(Math.max(0,s.reopen-g.time))+'s';if(s.guard){const n=g.units.filter(u=>u.sentry===s.k&&u.hp>0).length;if(n)return n===1?'1 guard':n+' guards'}
 if(s.claim>=0)return (g.hostile(0,s.claim)?'Rival ':s.claim?'Ally ':'Claiming ')+s.seconds+'/10s'+(s.paused?' · interrupted':'')
 if(s.contested)return 'Contested'
 if(s.owner<0)return 'Hold for 10s'
 if(s.owner)return (g.friendly(0,s.owner)?'Allied':'Rival')+' · '+$t(g.teams[s.owner])
 if(!rdKind(s)&&!s.ore)return "Depleted";if(!rdKind(s))return s.ore+' gold · '+opMiners(g,g.get(s.fort)).length+'/4 working'
 if(rdKind(s)===2)return rdServiceStatus(g,s)
 return g.get(s.fort)?.queue.length?'Training · '+g.get(s.fort).queue.length:'Hire troops'
}
function rdPanel(app){
 const g=app.game,b=app.rdOpen
 if(!b)return
 b.hidden=!!(!g.camps||g.me.out||g.winner!==null||app.hud.modal||app.hide||app.lcDialog?.open||app.rdDialog.open)
 if(b.hidden)return
 let msg='Frontier'
 if(g.camps.some(s=>s.owner===0&&s.contested&&rdVision(g,g.me,s)))msg+=' · Raided'
 
 b.textContent=msg
}
function rdInstall(app){
 const style=document.createElement('style')
 style.textContent=`
 .chartGrid.crossMap{display:flex;gap:15px;align-items:center;justify-content:flex-start}
 .chartGrid.crossMap .mapTile{flex:0 0 48%;background:transparent;border:none;padding:0}
 .chartGrid.crossMap .mapTile img{display:block;width:100%;height:auto;max-height:174px;object-fit:contain;aspect-ratio:1}
 .chartGrid.crossMap .mapTile span{display:none}
 .crossKey{display:grid;gap:8px;color:#f2e7cf;font:600 12px/1.4 system-ui}
 .crossKey span{display:flex;align-items:center;gap:8px}
 .crossKey span::before{display:block;content:"";height:9px;width:9px;border-radius:50%;background:var(--dot);box-shadow:0 0 0 2px #101b21}
 .crossKey span:last-child:before{transform:rotate(45deg);border-radius:0}
 #rdOpen,#rdCard button,#rdCard select{background:#23373d;color:#ffebbe;border:1px solid #aa925d;border-radius:6px;padding:7px 10px;font:600 13px system-ui;cursor:pointer}
 #rdOpen{position:fixed;top:91px;left:calc(50% + 110px);height:36px;z-index:7}
 #rdCard{width:min(760px,94vw);max-height:88vh;overflow:auto;background:#13242a;color:#f9edcc;border:1px solid #c9a462;border-radius:13px;font:14px/1.45 system-ui;padding:20px}
 #rdCard::backdrop{background:#051318aa}#rdCard h2,#rdCard h3{font-family:Georgia,serif;color:#ffdd98;margin:0}
 #rdCard section{border-top:1px solid #786648;padding:12px 0}#rdCard p{margin:5px 0 10px;color:#c9d4cd}
 #rdCard header,#rdCard .rbtn{display:flex;gap:7px;flex-wrap:wrap;align-items:center}#rdCard header{justify-content:space-between}
 #rdCard button:hover,#rdCard button.active{background:#526147}#rdCard button:disabled{opacity:.6;cursor:default}
 #rdCard output{color:#ffe599}#rdCard small{display:block;color:#abd9d6}
 #rdAtlas{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:7px;margin:12px 0;background:linear-gradient(177deg,#223938 36%,#324f52 43%,#324f52 56%,#223938 63%);padding:10px;border:1px solid #496163;border-radius:10px}
 #rdAtlas button{grid-column:span 2;min-width:0;display:flex;flex-direction:column;gap:2px;align-items:center;justify-content:center;border-color:#637471;padding:8px 2px;background:#14272b;font-size:12px;line-height:1.3}
 #rdAtlas button strong,#rdAtlas button small{max-width:100%;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
 #rdAtlas button span{font-size:10px;letter-spacing:1.3px;text-transform:uppercase;color:#dbbb7c}
 #rdAtlas button[aria-pressed=true]{border-color:#ffe3a2;background:#424732;box-shadow:inset 0 0 0 1px #d8b377}
 #rdAtlas button.bank{grid-column:span 5}
 #rdAtlas button.mine span{color:#ffcf6f}#rdAtlas button.guild span{color:#91dacc}
 #rdAtlas button small{font-size:11px;color:#c1ccc5}
 @media(max-width:980px){#rdOpen{top:130px;left:50%;transform:translateX(-50%);font-size:11px}}
 `
 const b=app.rdOpen=document.createElement('button'),d=app.rdDialog=document.createElement('dialog')
 b.id='rdOpen';b.hidden=true;d.id='rdCard';d.setAttribute('aria-label','Frontier')
 document.head.append(style);document.body.append(b,d)
 b.onclick=()=>{
  const g=app.game
  app.rdFocus=g.camps.find(s=>s.owner===0&&rdKind(s)===2&&!s.service)?.k??(g.me.roadAI.mark>=0?g.me.roadAI.mark:g.camps.slice().sort((a,b)=>$(a,app.view.view)-$(b,app.view.view))[0].k)
  rdShow(app);d.showModal()
 }
 window.addEventListener('keydown',e=>{if(d.open){if(e.key==='Escape')d.close();e.stopImmediatePropagation()}},true)
 d.onchange=e=>{if(e.target.id==='rdDlgMode'){app.game.me.roadAI.mode=e.target.value;rdShow(app)}}
 d.onclick=e=>{
  const btn=e.target.closest('button');if(!btn)return
  const g=app.game,t=g.me,a=t.roadAI,k=+btn.closest('section')?.dataset.k,s=g.camps[k],act=btn.dataset.rd,j=Number(btn.dataset.j)
  let msg=''
  if(act==='focus'){app.rdFocus=j;rdShow(app);return}
  if(act==='close')return d.close()
  if(act==='view'){app.view.focus(s);if(g.get(s.fort)&&rdVision(g,t,s))app.select([g.get(s.fort)]);return d.close()}
  if(act==='mark'){a.mark=a.mark===k?-1:k;a.skip=a.skip.filter(x=>x!==k)}
  if(act==='ignore'){a.skip=a.skip.includes(k)?a.skip.filter(x=>x!==k):[...a.skip,k];if(a.mark===k)a.mark=-1}
  if(act==='take'){
   for(const u of rdDuty(g,t,k))u.rd.auto=false
   if(!a.skip.includes(k))a.skip.push(k)
   if(a.mark===k)a.mark=-1
  }
  if(act==='send'){
   const troops=app.selected.map(id=>g.get(id)).filter(u=>u&&u.team===0&&ms(u))
   if(troops.length&&g.formation(troops,{x:s.x,z:s.z+3},'march',true)){d.close();return}
   msg=troops.length?'No open approach':'Select field troops first'
  }
  if(act==='staff')msg=rdStaff(g,t,s,false,app.selected)
  if(act==='evac'){
   for(const u of rdDuty(g,t,k))if(u.kind==='villager')rdRelease(g,u,true)
   if(!a.skip.includes(k))a.skip.push(k)
   if(a.mark===k)a.mark=-1
   msg='Miners recalled. Mark the site to resume assistance.'
  }
  if(act==='cancel'&&s.jobs[j]?.team===0)rdCancel(g,s,j)
  rdShow(app,msg)
 }
}
function rdShow(app,msg=''){
 const g=app.game,t=g.me,a=t.roadAI,d=app.rdDialog
 const btn=(act,text,on=false,j=0,off=false)=>`<button data-rd="${act}" data-j="${j}" class="${on?'active':''}" ${off?'disabled':''}>${text}</button>`
 d.innerHTML=`<header><h2>${roadTitle(g.options)}</h2>${rdPolicy(g).replace('rdMode','rdDlgMode')}${btn('close','Back to battle')}</header>
 <p>Send troops inside the ring. Defeat the guard, then hold for 10 seconds. A rival interrupts work. ${g.options.crossings?"Allies can defend a post together. Its owner controls production.":"Without a Hall, protect your villagers and training buildings."}</p>
 <p>${a.mode==='manual'?'Manual orders only.':a.mode==='support'?'Support helps marked or held sites.':'Auto considers one expedition at a time.'} ${t.orders.army&&t.policy.army==='campaign'?'Campaign active.':'Enable Campaign for expeditions.'} ${t.orders.economy?'':'Economy off.'} <small id="rdNote"></small></p>`+
 (g.options.crossings?rdAtlas(g,app.rdFocus):'')+
 g.camps.filter(s=>!g.options.crossings||app.rdFocus===s.k).map(s=>{
  const k=s.k,live=rdVision(g,t,s),mine=rdKind(s)===0,owned=s.owner===0,seen=a.seen[k]
  let detail=mine?'Right-click this mine with up to four villagers. Each posted miner earns 6 gold every 5s.':rdKind(s)===1?'Select the camp to train Pikemen or Riders from Feudal Age.':'Hold the guild for automatic trade and improved siege movement.'
  if(mine&&owned)detail+=' '+rdDuty(g,t,s.k).filter(u=>u.kind==='villager').length+' assigned.'
  const controls=btn('view','Select post')+btn('send','Send selection')+btn('mark',a.mark===k?'Marked':'Mark',a.mark===k)+btn('ignore',a.skip.includes(k)?'Ignored':'Ignore',a.skip.includes(k))+btn('take','Take command')
  let extras=''
  if(owned&&mine)extras=btn('staff','Assign selected')+btn('evac','Evacuate')
  if(rdKind(s)===1)extras=s.jobs.map((q,j)=>q?.team===0?btn('cancel','Cancel earlier contract',false,j):'').join('')
  if(owned&&rdKind(s)===2)extras=live?rdGuildButtons(g,s,btn):'<small>Station troops here to direct the guild.</small>'
  return `<section data-k="${k}"><header><h3>${rdName(s)}</h3><strong>${rdSummary(g,s,live)}</strong></header><p>${detail}</p><div class="rbtn">${controls}${extras}</div></section>`
 }).join('')+'<output></output>'
 d.querySelector('output').textContent=msg;d.querySelector('#rdNote').textContent=a.note
}
function rdAtlas(g,current){
 return '<nav id="rdAtlas" aria-label="River and banks">'+[5,6,0,1,2,3,4,7,8].map(k=>{
  const s=g.camps[k],kind=rdKind(s),live=rdVision(g,g.me,s),r=g.me.roadAI.seen[k]
  const state=live?rdSummary(g,s,true):s.owner===0?'Held':r?'Seen '+Math.floor(g.time-r.time)+'s ago':'Unscouted'
  const title=['Mine','Hiring post','Guild'][kind]
  return `<button class="${['mine','bank','guild'][kind]}" data-rd="focus" data-j="${k}" aria-pressed="${current===k}"><span>${title}</span><strong>${g.me.roadAI.mark===k?'★ ':''}${rdName(s)}</strong><small>${state}</small></button>`
 }).join('')+'</nav>'
}

var LA = class {
    constructor() {
      this.audio = new B0();
      let e = j0("settings");
      this.master = e?.master ?? 0.65, this.music = e?.music ?? 0.51, this.muted = e?.muted ?? false, this.game = frOpening() || new Bs({ players: 4, alliances: 2 }), this.listenCombat(), this.view = new k0(Bt("world"), Bt("markers"), this.game), e && (this.view.quality = e.quality ?? 1, this.view.resize()), this.audio.setVolume(this.muted ? 0 : this.master, this.music), this.selected = [this.game.me.hall], this.tactics = false, this.shape = "block", this.groups = {}, this.speed = 1, this.paused = false, this.keys = /* @__PURE__ */ new Set(), this.cursor = null, this.hover = null, this.rotate = 0, this.mode = "", this.building = "", this.acc = 0, this.last = 0, this.lastHUD = 0, this.autosaveAt = 45, this.ended = false, this.finalMotion = 0, this.hide = false, this.hud = new X0(this), this.listen();
      let t = this.game.frScene ? null : j0("auto");
      if(!t)this.game.frScene?frTitle(this):this.armourStudy();
      if (t) try {
        this.loadGame(BA(t)), this.hud.notice("Autosave restored. Resume or choose a new skirmish.", "History");
      } catch {
        this.hud.notice("Could not open the autosave. A new match is ready.", "TriangleAlert", true);
      }
      this.hud.update(), this.view.draw(this.game.time, 1, 0, this), Bt("veil").hidden = true, requestAnimationFrame((n) => this.loop(n));
    }
    get frozen() {
      return !!this.rdDialog?.open||!!this.lcDialog?.open || this.paused || !!this.hud.modal && !this.game.frScene || this.game.winner !== null || document.hidden;
    }
    get chosen() {
      return this.selected.map((e) => this.game.get(e)).filter((e) => e && e.team === 0);
    }
    get troops() {
      return this.chosen.filter((e) => e.type === "unit"&&!wrCart(e.kind));
    }
    get companyUnits() {
      return this.company ? this.company.map((e) => this.game.get(e)).filter((e) => e?.hp > 0 && e.team === 0 && !e.gallery) : this.troops.filter((e) => e.kind !== "villager" && !e.gallery);
    }
    get villagers() {
      return this.troops.filter((e) => e.kind === "villager");
    }
    get players() {
      return this.game.folk[0];
    }
    soundSettings() {
      this.audio.setVolume(this.muted ? 0 : this.master, this.music), Tb("settings", { master: this.master, music: this.music, muted: this.muted, quality: this.view.quality });
    }
    saveData() {
      return { saved: Date.now(), state: this.game.pack(), groups: this.groups, view: this.view.view, speed: this.speed };
    }
    saveInfo(e) {
      let t = j0(e);
      if (!t) return "";
      try {
        let n = t.state.teams[0];
        return Ht[n.faction].short + " / " + Ti[n.age] + " / " + Go(t.state.ticks * Wt) + " / " + new Date(t.saved).toLocaleDateString();
      } catch {
        return "";
      }
    }
    saveGame(e) {
      if (this.game.trial) return false;
      let t = Tb(e, this.saveData());
      return e === "manual" ? t ? (["new", "kingsford", "goldmere"].includes(this.hud.modal) || this.hud.dialog(""), this.hud.notice("Game saved in this browser.", "Save")) : (this.exportGame(), this.hud.notice("Local storage unavailable. Save exported instead.", "Download", true)) : !t && !this.storageError && (this.storageError = true, this.hud.notice("Autosave unavailable. Use Export save in the menu.", "TriangleAlert", true)), t;
    }
    exportGame() {
      let e = URL.createObjectURL(new Blob([JSON.stringify(this.saveData())], { type: "application/json" })), t = document.createElement("a");
      t.href = e, t.download = "Crownvale-II-" + this.game.me.faction + "-" + Math.floor(this.game.time) + "s.json", t.click(), setTimeout(() => URL.revokeObjectURL(e), 1e3);
    }
    armourStudy(){
      const sample=Ab(),g=sample.game,fort=g.sites.find(q=>q.name==="Goldmere")
      const line=(side,kind,n,dx,dz,angle,gap)=>{
        const squad=zm(g,side,fort.x+dx,fort.z+dz,"line",angle,[[kind,n]])
        for(let j=0;j<n;j++){
          const u=squad[j],step=(j-(n-1)/2)*gap
          u.x=u.px=fort.x+dx+step*Math.cos(angle)
          u.z=u.pz=fort.z+dz-step*Math.sin(angle)
          u.angle=u.front=angle
        }
        return squad
      }
      const clash=(left,right)=>{
        for(const [a,b] of [[left,right],[right,left]])a.forEach((u,j)=>g.command(u,"attack",b[j%b.length],true))
      }
      const legion=line(6,"legionary",4,.46,3.64,.13,.92)
      const fleur=line(2,"knight",3,-3.88,4.23,.24,1.25)
      const riders=line(6,"cataphract",3,4.14,3.96,.18,1.26)
      const left=line(7,"paladin",3,-4.91,7.13,2.74,1.27)
      const centre=line(1,"huscarl",4,.17,6.37,3.1,.91)
      const right=line(1,"knight",3,4.86,7.34,3.36,1.29)
      const jade=line(3,"guard",2,-1.86,7.73,2.85,.94)
      const sun=line(5,"vanguard",2,1.87,7.94,3.15,.97)
      const sam=line(4,"samurai",3,-2.85,9.23,.1,.91)
      const cav=line(0,"knight",4,.97,9.55,.18,1.24)
      clash(legion,centre)
      clash(fleur,left)
      clash(riders,right)
      clash(jade,sam)
      sun.forEach((u,j)=>g.command(u,"attack",cav[j],true))
      g.refresh();g.sight()
      const view={x:fort.x,z:fort.z+5.8,pitch:.765,span:21.4,angle:.53}
      this.loadGame({groups:{...sample.groups,8:cav.map(u=>u.id)},speed:1,view},g)
      this.selected=[]
      this.hud.notice("Goldmere  /  8 selects Vale knights. Space starts the clash.","Flag")
    }
    async importGame(e) {
      try {
        if (e.size > kb) throw Error("Too large");
        let t = JSON.parse(await e.text());
        if (t?.state?.schema === 1) {
          this.hud.dialog(""), this.hud.notice("This save belongs to Crownvale I. Open it in the original game.", "TriangleAlert", true);
          return;
        }
        let n = BA(t);
        this.loadGame(n), this.hud.notice("Imported save. Press Space to resume.", "Upload");
      } catch {
        this.hud.dialog(""), this.hud.notice("Unable to read this Crownvale II save.", "TriangleAlert", true);
      }
    }
    loadGame(e, t = null) {
      let n = t || Bs.load(e.state);gwRun("leaving",this);
roadUse(roadWidth(n.options));      this.game = n, this.listenCombat(), this.view.game !== n && this.view.reset(n), this.groups = e?.groups || {}, this.company = null, this.tactics = false, this.shape = "block", this.speed = Q0.includes(e?.speed) ? e.speed : 1, this.paused = !!e, e && (Object.assign(this.view.view, e.view), this.view.syncCamera()), this.selected = n.get(n.me.hall) ? [n.me.hall] : [], this.drag = null, this.box = null, this.hover = null, this.mode = "", this.building = "", this.preview = null, this.cursor = null, this.acc = 0, this.last = 0, this.ended = false, this.finalMotion = 0, this.keys.clear(), this.autosaveAt = n.time + 45, this.hud.reset(), gwRun("loaded", this, e), this.hud.update(), this.view.draw(this.game.time, 1, 0, this);
    }
    enterFord() {
      this.game.trial || (this.stowed = { game: this.game, view: { ...this.view.view }, groups: this.groups, speed: this.speed, selected: this.selected, company: this.company, tactics: this.tactics, shape: this.shape, acc: this.acc });
      let { game: e, groups: t } = xb();
      this.loadGame({ view: Om, groups: t, speed: 1 }, e), this.autosaveAt = 1 / 0, this.keygroup(1, false), this.audio.play("horn");
    }
    leaveFord() {
      let e = this.stowed;
      e && (this.stowed = null, this.loadGame(e, e.game), this.acc = e.acc, this.selected = e.selected, this.company = e.company, this.tactics = e.tactics, this.shape = e.shape, this.hud.update(), this.hud.notice("Skirmish restored. Press Space to resume.", "History"));
    }
    warn(e) {
      this.hud.notice(e, "TriangleAlert", true), this.audio.play("error");
    }
    cancel(e = true) {
      this.audio.field?.stopRide(this.audio.ctx), this.mode = "", this.building = "", this.preview = null, this.chain = false, this.drag = null, this.box = null, this.view.canvas.style.cursor = "default", e && this.hud.open(""), this.hud.message();
    }
    select(e, t = false, n = false, s = null) {
      let r = n ? this.selected.map((d) => this.game.get(d)).filter((d) => d?.team === 0 && d.type === "unit") : [], o = e.filter(Boolean);
      if (o.length === 0 && t) {
        this.warn("No matching units available.");
        return;
      }
      if(o.length>1&&o.some(q=>!wrCart(q.kind)))o=o.filter(q=>!wrCart(q.kind));let f = r.length && o.every((d) => d.team === 0 && d.type === "unit") ? r.map((d) => d.id) : [];
      for (let d of o) {
        let u = f.indexOf(d.id);
        u < 0 ? f.push(d.id) : o.length === 1 && n && f.splice(u, 1);
      }
      this.selected = f, this.audio.field?.stopRide(this.audio.ctx), this.company = s, this.tactics = !!s;
      let c = this.troops;
      c.length && Object.hasOwn(ts, c[0].shape) && c.every((d) => d.shape === c[0].shape) && (this.shape = c[0].shape), (this.hud.panel === "train" || this.hud.panel === "trade") && this.hud.open(""), t && o[0] && this.view.focus(o[0]), this.selected.length && this.audio.play("select"), this.hud.selection();
    }
    keygroup(e, t) {
      if (t) this.groups[e] = this.troops.map((n) => n.id), this.hud.notice(this.groups[e].length ? "Group " + e + " assigned to " + this.groups[e].length + " units." : "Group " + e + " cleared.", "Users");
      else {
        let n = (this.groups[e] || []).map((s) => this.game.get(s)).filter(Boolean);
        if (!n.length) return this.warn("Select units and press Ctrl + " + e + " to assign this group.");
        this.select(n, this.groupKey === e && performance.now() - this.groupTime < 410), this.groupKey = e, this.groupTime = performance.now();
      }
    }
    shapeOrder(e) {
      let t = this.game, n = this.troops.filter((o) => !o.post && o.kind !== "villager");
      if (!Object.hasOwn(ts, e) || n.length < 2) return;
      if (this.shape = e, this.drag && (this.drag.rows = void 0), this.drag?.aim || this.mode || this.building) {
        this.drag?.aim && this.previewRanks(this.drag.aim);
        return;
      }
      let s = this.audio.field?.watchOrder(this, n), r = go(t, n);
      if (e === "turtle") {
        let o = Mi(n);
        n.every((a) => $(o, a) < 24 ** 2) ? t.formation(n, o, "move", true, { shape: e, angle: r?.yaw ?? n[0].angle }) : this.hud.notice("Turtle ready. Right-drag to place the ring.", "Shield");
      } else if (r?.order === "attack" && t.get(r.target)) t.attackGroup(n, t.get(r.target), e);
      else if (r?.manual && r.order !== "attack") t.formation(n, r.point, r.order, true, { shape: e, angle: r.yaw, queue: r.queue.slice() });
      else {
        let o = Mi(n);
        if (n.every((a) => $(o, a) < 196) && !n.some((a) => a.order === "attack" || a.focus)) {
          let a = 0, f = 0;
          for (let c of n) a += Math.sin(c.steady ? c.front : c.angle), f += Math.cos(c.steady ? c.front : c.angle);
          t.formation(n, o, "move", true, { shape: e, angle: Math.atan2(a, f) });
        } else this.hud.notice(ts[e].name + " ready. Right-drag to deploy.", "Flag");
      }
      s?.();
    }
    previewRanks(e) {
      let t = this.drag, n = this.troops;
      if (!t || !n.length) return;
      t.aim = e;
      let s = Math.atan2(e.x - t.from.x, e.z - t.from.z), r = this.game, o = this.mode === "march" ? "march" : "move", a = du(n, t.from, this.shape, s, t.rows), c = a.slots.every((d) => gi(d.x, d.z, r.height) && r.visible[Le(d.x, d.z)]) ? Nr(r.nav, n, t.from, o, this.shape, s, r.units, t.rows) : a;
      t.ranks = { ...c, point: t.from, order: o, aim: e };
    }
    postBox(e, t) {
      let n = this.view, s = t.clientX, r = t.clientY, o = this.mode === "restore" || t.shiftKey ? "inherit" : "off", a = this.game.towns[0].filter((f) => {
        if (!Me[f.kind].seats || f.hp <= 0) return false;
        let c = n.screen(f);
        return (c.x - e.x) * (c.x - s) <= 0 && (c.y - e.y) * (c.y - r) <= 0;
      });
      return { x: e.x, y: e.y, w: s - e.x, h: r - e.y, posts: a, mode: o };
    }
    issue(e, t = null, n = "", s = false, r = {}) {
      if (gwAsk("order", this, e, t, { order: n, fromMap: s, ...r })) return;
      let o = this.game, a = n || this.mode, f = this.chosen, c = f[0], d = this.troops;
      if(a==="cvClaim"||a==="cvMarch"){const k=a==="cvClaim"?"claim":"march",issue=cvFlagPlace(o,k,e,t);if(issue)return this.warn(issue);this.cancel();this.hud.notice(cvFlagDefs[k].label+" flag set.","Flag");this.hud.update();return;}
      if (a === "forward") {
        let l = Du(o, e);
        if (l) return this.warn(l);
        this.cancel(), this.view.ping(e), this.hud.notice("Forward base marked" + (o.me.orders.army ? "" : " \xB7 Enable Military to deploy"), "Flag");
        return;
      }
      if (!c || wrCart(c.kind) || o.winner !== null || a === "exclude" || a === "restore") return;
      if (t?.climb && !(o.hostile(0, t.team) && d.length && (a === "focus" || d.every((l) => o.stats(l).range > 2))) && (t = o.get(t.climb.fort)), !gi(e.x, e.z, o.height) && !t) return this.warn("Choose a point on the map.");
      if(t?.post&&o.get(t.post)?.outpost!=null&&(!a||a==="post"||a==="gather"))t=o.get(t.post);if (t && t.team !== 0 && !o.seen(t) && (t = null), t?.type === "site") {
        let l = t, h = o.get(l.fort);
        e = Hs(l);
        let p = h && o.hostile(0, h.team) && o.seen(h);
        !h && !a && d.length && !d.some(ms) && this.hud.notice("Bring infantry, archers or cavalry to claim a town.", "Flag"), !h && !a && d.some(ms) && this.hud.notice("Marching to " + l.name + ". Hold the town until the banner turns.", "Flag");
        let A = !s && !a && h?.team === 0 && d.some((m) => Gs(m.kind, h));
        t = p || A || a === "post" || a === "repair" ? h : null, t || (s = true);
      }
      if(t?.post&&sbHost(o,t))t=sbHost(o,t);
      if(sbCarrier(t)&&t.team===0&&(!a||a==="post")){
        let sent=0;
        for(const unit of [...d].sort((x,y)=>$(x,t)-$(y,t)||x.id-y.id))if(o.command(unit,"post",t,true))sent++;
        if(!sent)return this.warn("Select eligible foot troops with room and a route to the engine.");
        this.cancel();this.hud.notice(sent+" ordered aboard.","Castle");this.hud.update();
        return;
      }
      let u = this.audio.field?.watchOrder(this, d);
      if(t?.outpost!=null&&!a&&t.team===vacantSide&&d.some(ms)){
        if(!o.formation(d.filter(ms),Hs(t),"march",true))return this.warn("No route to this post")
        this.hud.notice("Defeat the guards and hold the banner for 10s.","Flag")
      }else if(t?.minePost&&t.team===0&&this.villagers.length&&(!a||a==="gather"||a==="post")){
        this.hud.notice(opStaff(o,o.me,o.camps[t.outpost],false,this.selected),"Pickaxe")
      }else if (a === "bless") {
        let l = o.bless(d, t);
        if (l) return this.warn(l);
        this.hud.notice("Blessed \xB7 +10% attack for 8 seconds", "Crown");
      } else if (c.type === "building") {
        if (a !== "rally" && !(c.outpost!=null&&rdKind(o.camps[c.outpost])===1)&& !Object.values(te).some((l) => l.site === c.kind)) return;
        c.rally = { x: t?.x ?? e.x, z: t?.z ?? e.z, id: t?.id || 0 }, this.hud.notice("Rally point set.", "Flag");
      } else if (Object.hasOwn(As, a)) {
        let l = t?.post ? o.get(t.post) : t, h = l && o.hostile(0, l.team) ? l : null;
        if (a === "focus" && !h) return this.warn("Select a visible rival for focused fire.");
        let p = pg(o, d, a, e, h);
        if (!p) return this.warn(a === "breach" ? "Choose a reachable enemy or use an area-damage engine to hit open ground." : a === "flank" ? "No clear route for the riders." : "No shooter can reach this target.");
        this.hud.notice((a === "flank" ? "Flanking maneuver" : a === "focus" ? "Focused fire" : h ? "Siege line" : d.some((A) => A.barrage) ? "Sustained area fire" : "Siege line") + " \xB7 " + p + (p === 1 ? " unit" : " units"), "Flag");
      } else if (a === "post" || !a && t?.team === 0 && Me[t.kind]?.seats && t.done && d.some((l) => Gs(l.kind, t))) {
        if (!t || t.team !== 0 || !t.done || !Me[t.kind]?.seats) return this.warn("Choose a completed friendly wall, gate, keep or tower.");
        if (Me[t.kind].line && !Yn(o, t)) return this.warn(uo);
        let l = o.postArchers(t, d);
        if ((Me[t.kind].line || t.kind === "gate") && l < d.length) for (let h of Wa(o, t)) {
          if (!(Me[t.kind].line && Me[h.kind].line && !h.postMode && (o.me.posts || "auto") === "auto") && !Dr(o.me, h)) continue;
          let A = d.filter((m) => !m.post && m.order !== "post" && Gs(m.kind, h));
          if (!A.length) break;
          l += o.postArchers(h, A);
        }
        if(!l&&t.minePost)return this.warn("Post villagers or melee guards here.");if (l === 0) return this.warn(t.kind === "keep" ? "No reachable post. Citadels hold six archers, six melee guards and two compact engines." : t.kind === "tower" ? "No reachable post. Guard Towers hold four archers and four melee guards." : "No open position or reachable foot archer.");
        this.hud.notice(l + " ordered to the ramparts.", "Shield");
      } else if (a === "gather" || !a && this.villagers.length && o.validResource(o.me, t)) {
        if (!o.validResource(o.me, t)) return this.warn("Select wood, food, gold, stone or a working farm.");
        let l = 0;
        for (let h of this.villagers) t.kind === "farm" && o.workers[0].filter((p) => p.order === "gather" && p.target === t.id && p !== h).length >= lcFarm(o.me) || o.command(h, "gather", t) && l++;
        if (!l) return this.warn("Farm fully staffed.");
      } else if (a === "repair" || !a && this.villagers.length && t?.team === 0 && t.type === "building" && (!t.done || t.hp < t.max)) {
        if (!t || t.team !== 0 || t.type !== "building" || t.done && t.hp >= t.max) return this.warn("Choose a friendly construction site or damaged building.");
        for (let l of this.villagers) o.command(l, t.done ? "repair" : "build", t);
      } else if (!a && o.hostile(0, t?.team) || a === "attack") {
        if (!o.hostile(0, t?.team)) return this.warn("Choose a visible enemy.");
        let l = t.post ? o.get(t.post) : t, h = r.append && hu(o, d, l, "attack", { shape: this.shape });
        if (h === null) return this.warn("That route already ends in an attack or has 12 waypoints.");
        if (!h) if (l.site && !a && d.some(ms)) {
          let p = d.filter((m) => ms(m) && Jt(m.kind)), A = d.filter((m) => !p.includes(m) && !m.post && m.kind !== "villager");
          p.length && o.attackGroup(p, l, this.shape), A.length && o.formation(A, Hs(o.get(l.site)), "march", true, { shape: this.shape }), this.hud.notice(p.length && l.seats.length ? "Storming the deck. Hold the circle to claim the fort." : "Hold the town circle. Infantry can storm an occupied deck.", "Flag");
        } else {
          if (!o.attackGroup(d, l, this.shape)) return this.warn("Beyond garrison range. Move your archers to leave their posts.");
          Qo(l) && !l.site && d.some((A) => !A.post && Jt(A.kind)) && this.hud.notice("Storming the roof. Hold it to silence the fort while your army tears it down.", "Flag");
        }
      } else {
        let l = a === "march" || s && !a && d.some((p) => p.kind !== "villager") ? "march" : "move", h = o.formation(d, e, l, true, { shape: this.shape, ...r });
        if (!h && d.some((p) => p.post && !sbHost(o,p) && !Yn(o, o.get(p.post)))) return this.warn(uo);
        if (!h) return this.warn(r.append ? "Route full or already ends in an attack." : "No room to deploy. Check the nearest gate.");
      }
      if (u?.(), !Object.hasOwn(As, a)) for (let l of d) l.attackPlan && (l.attackPlan = "");
      this.mode = "", this.view.canvas.style.cursor = "default", this.view.ping(t || e, o.hostile(0, t?.team) ? "#ff9679" : "#ffe6a0"), this.audio.play("order"), this.hud.message(), this.hud.selection();
    }
    placePreview(e, t) {
      let n = this.building;
      if (!n) return;
      let s = this.game, r = s.me, o = Me[n], a = this.view.at(e, t), f = { x: tn(a.x, o.size), z: tn(a.z, o.size), rot: this.rotate }, c = this.drag?.type === "site" ? this.drag.start : null, d = (o.line || n === "gate") && c && (c.x !== f.x || c.z !== f.z) ? UA(c.x, c.z, f.x, f.z) : [f], u = "";
      for (let h of d) if (u = s.placeIssue(r, n, h.x, h.z)) break;
      let l = lcCosts(s,r,n,d.length).total;
      !u && ai.some((h) => l[h] > r.res[h]) && (u = s.shortfall(r, l)), this.preview = { kind: n, points: d, issue: u, unknown: n === "lookout" && s.unknownSite(f.x, f.z) }, this.hud.message();
    }
    commitPlace(e) {
      let t = this.preview;
      if (!t) return;
      let n = t.issue || this.game.build(this.game.me, t.kind, t.points, this.villagers, false, e || this.chain);
      if (n) return this.warn(n);
      this.audio.play("build"), e ? (this.chain = true, this.preview = null) : this.cancel(false), this.hud.update();
    }
    act(e, t = {}) {
      if (gwHooks.act) { const q = e.split(":"); if (gwAsk("act", this, q[0], q[1], q[2], t)) return this.hud.update(); }
      let [n, s, r] = e.split(":"), o = this.game, a = o.me, f = this.hud, c = this.view, d = o.get(this.selected[0]), u = this.troops, l = o.armies[0].filter((h) => !h.post && !h.climb);
      if(n==="cvFlag"){if(o.trial||a.out||o.winner!==null||!Object.hasOwn(cvFlagDefs,s))return this.warn("Start a skirmish to use flags.");if(r==="clear"){cvFlagClear(o,s);this.cancel();f.update();return}this.cancel();this.mode=s==="claim"?"cvClaim":"cvMarch";f.notice(s==="claim"?"Click a neutral or rival town on the map.":"Click a point on land. Nearby squads will attack-move there.","Flag");f.update();return;}
      if (!(["posts", "localPosts", "postArea", "battery", "install", "cancelInstall", "rebuild"].includes(n) && (o.trial || a.out || o.winner !== null))) {
        if (o.trial && ["squads", "quota", "squad", "returnIdle", "drawer", "study", "place", "train", "demolish", "raze", "store", "load", "save", "export", "import", "start", "kingsford", "startKingsford", "goldmere", "startGoldmere", "armourStudy", "producer", "new", "toggle", "idle", "kits"].includes(n)) {
          f.dialog("ford");
          return;
        }
        if ((o.winner !== null || a.out) && ["train", "study", "trade", "place", "toggle", "quota", "returnIdle", "order", "assault", "shape", "tactics", "objective", "send", "join", "helpBuild", "demolish", "assignNearest"].includes(n)) {
          o.winner !== null ? f.dialog("end") : this.warn("Your realm has fallen. You can still watch the match.");
          return;
        }
        switch (["group", "pause", "sound"].includes(n) || this.audio.play("click", 0, 0.49), n) {
          case "pause":
            o.winner === null ? this.paused = !this.paused : f.dialog("end");
            break;
          case "speed":
            this.speed = Q0[(Q0.indexOf(this.speed) + 1) % Q0.length];
            break;
          case "sound":
            this.muted = !this.muted, !this.muted && !this.master && (this.master = 0.65), this.soundSettings();
            break;
          case "full":
            document.fullscreenElement ? document.exitFullscreen().catch(() => this.warn("Exit full screen with Esc.")) : document.documentElement.requestFullscreen?.().catch(() => this.warn("Full screen unavailable."));
            break;
          case "armourStudy":
            this.armourStudy();
            break;
          case "startGoldmere":
          case "startKingsford": {
            let h = n === "startGoldmere", p = h ? Ab() : mb();
            this.loadGame(p, p.game), this.select(p.groups[1].map((A) => p.game.get(A))), f.notice(h ? "Goldmere \xB7 Right-click the red Citadel to storm it." : "Kingsford \xB7 Your line is braced. Press Space to begin.", "Flag");
            break;
          }
          case "enterFord":
            this.enterFord();
            break;
          case "leaveFord":
            this.leaveFord();
            break;
          case "ford":
            this.cancel(false), f.dialog("ford");
            break;
          case "menu":
          case "kingsford":
          case "goldmere":
          case "guide":
          case "audioCredits":
          case "new":
          case "loads":
            this.cancel(false), f.dialog(o.trial && n === "menu" ? "ford" : n);
            break;
          case "close":
            f.dialog("");
            break;
          case "save":
            this.saveGame("manual");
            break;
          case "load": {
            let h = j0(s);
            if (h) try {
              this.loadGame(BA(h)), f.notice("Save loaded. Press Space to resume.", "History");
            } catch {
              f.dialog(""), this.warn("Could not read this save.");
            }
            break;
          }
          case "export":
            this.exportGame();
            break;
          case "import":
            Bt("savefile").click();
            break;
          case "layout": {
            let [h, p] = s.split("x").map(Number);
roadLayout(f.newOpts,h);            Object.assign(f.newOpts, { players: h, alliances: p, realms: void 0 }), f.dialog("new", true);
            break;
          }
          case "chooseMap":
            f.newOpts.map = s, f.dialog("new", true);
            break;
          case "realm": {
            let h = f.newOpts.faction;
            f.newOpts.enemy === s && (f.newOpts.enemy = h), f.newOpts.faction = s, f.newOpts.realms && (f.newOpts.realms = f.newOpts.realms.map((p, A) => A === 0 ? s : A === 1 ? f.newOpts.enemy : p === s ? h : p === h ? s : p)), f.dialog("new", true);
            break;
          }
          case "start": {
            let h = new Bs({ ...f.newOpts, height: void 0, seed: 31415 });
            this.loadGame(null, h), this.audio.play("horn"), this.saveGame("auto"), f.notice(Ht[h.me.faction].name + " \xB7 " + (h.options.road?roadTitle(h.options):Wn[h.options.map].name), "Crown");
            break;
          }
          case "alarm": {
            let h = o.get(a.siegeThreat) || o.get(a.threat);
            h && o.seen(h) ? c.focus(h) : this.warn("The patrol has lost sight of this group.");
            break;
          }
          case "squads":
            this.cancel(false), f.open(f.panel === "army" && f.tab === "Squads" ? "" : "army", "Squads");
            break;
          case "quota": {
            if (!Object.hasOwn(Is, s)) break;
            a.squadTargets ??= {}, r === "auto" ? delete a.squadTargets[s] : a.squadTargets[s] = Ie(Uu(o, a)[s] + (r === "more" ? 1 : -1),0,rdMax(o.options,s)), f.lastDrawer = null;
            break;
          }
          case "squad": {
            let h = tl(o, a).byId.get(s);
            if (!h?.members.length) return this.warn("This squad is still forming.");
            this.select(h.members), c.focus(Mi(h.members)), f.lastDrawer = null;
            break;
          }
          case "returnIdle":
            a.returnIdle = a.returnIdle === false, this.audio.play("toggle");
            break;
          case "drawer":
            if (f.modal && f.dialog(""), this.cancel(false), f.open(f.panel === s ? "" : s), r && f.panel === "assist") {
              let h = Bt("policy-" + r);
              h?.closest(".policy")?.scrollIntoView({ block: "nearest" }), h?.closest(".policy")?.animate([{ borderColor: "#e1c47e" }, { borderColor: "#8fa29440" }], { duration: 1300 });
            }
            break;
          case "tab":
            f.open(f.panel, s);
            break;
          case "cancel":
            this.cancel();
            break;
          case "collapse":
            f.compact = !f.compact;
            break;
          case "forward":
            s === "clear" ? (Du(o, null), f.notice("Forward rally cleared. Buildings remain.", "Flag"), f.lastDrawer = null) : (this.cancel(), this.mode = "forward", c.canvas.style.cursor = "crosshair");
            break;
          case "autoGoal":
            (s === "farmTarget" || s === "minVillagers") && delete a[s], f.lastDrawer = null;
            break;
          case "toggle": {
            let h = a.orders[s] = !a.orders[s];
            s === "research" && h && (a.avoid = []), h || (a.report[s] = "Manual control"), f.notice(qn[s].name + (h ? " assistance on." : " handed to you."), qn[s].icon), this.audio.play("toggle");
            break;
          }
          case "home":
            if (this.cancel(), o.trial) {
              Object.assign(c.view, Om), c.syncCamera();
              let h = o.get(o.trial.tower);
              h && this.select([h]);
              break;
            }
            a.out ? c.focus(o.partners()[0]?.home || a.home) : o.get(a.hall)?this.select([o.get(a.hall)], true):this.act("place:hall");
            break;
          case "objective": {
            let h = Number(s);
            if (!o.setObjective(h)) return this.warn("That target has fallen.");
            f.notice(h === -1 ? "Automatic targeting restored." : "New target \xB7 " + $t(o.teams[h]), "Flag"), f.lastDrawer = null;
            break;
          }
          case "send": {
            if (!o.requestHelp(s)) return this.warn("No allies are available for that order.");
            f.lastDrawer = null, f.notice(s === "attack" ? "Requested a joint assault." : "Called for reinforcements.", "Flag");
            break;
          }
          case "join": {
            let h = u.filter((A) => A.kind !== "villager" && !A.post), p = this.audio.field?.watchOrder(this, h);
            if (!h.length || !o.assault(a, h, true)) return this.warn("Select field troops first.");
            f.open(""), this.audio.play("horn"), p?.(), f.notice("Your company is advancing on " + $t(o.targetFor()) + ".", "Flag");
            break;
          }
          case "posts":
          case "localPosts": {
            let h = n === "localPosts";
            if (h && (d?.team !== 0 || !Me[d.kind]?.seats)) return;
            tu(o, a, s, h ? [d] : null), f.notice(s === "inherit" ? Me[d.kind].line ? "Wall guards reset to Off." : "Following the realm policy." : s === "off" ? "Automatic guards withdrawn. Direct orders remain." : s === "one" ? "One automatic guard per tower or Citadel." : h ? "Automatic posting enabled here." : "Automatic posting enabled. Walls remain opt-in.", "Shield");
            break;
          }
          case "postArea":
            this.cancel(), this.mode = s === "inherit" ? "restore" : "exclude", c.canvas.style.cursor = "crosshair", f.message();
            break;
          case "battery": {
            let h = s === "open", p = jf(o, u, h);
            if (!p) return this.warn("Select a trebuchet first.");
            this.cancel(), f.notice((h ? "Deploying" : "Packing") + " \xB7 " + p + " trebuchet" + (p === 1 ? "" : "s"), "Truck");
            break;
          }
          case "install":
          case "cancelInstall": {
            if (d?.team !== 0 || d.type !== "building") return;
            if (n === "cancelInstall") o.cancelInstall(d), f.notice("Work canceled. Supplies returned.", "Undo2");
            else {
              let h = o.install(d, s);
              if (h) return this.warn(h);
            }
            break;
          }
          case "rebuild": {
            let h = o.get(Number(s)), p = o.repairTown(h);
            if (p) return this.warn(p);
            c.ping(h, "#88ffce");
            break;
          }
          case "towns":
            o.sites.length && (this.cancel(false), f.open("battle", "Towns"));
            break;
          case "town":
          case "sendTown": {
            let h = o.get(Number(s));
            if (h?.type !== "site") break;
            if (n === "sendTown") {
              if (!this.troops.length) return this.warn("Select a force first.");
              this.issue(Hs(h), h, "", true);
            }
            c.focus(h), c.ping(h, "#ffd991");
            break;
          }
          case "locate":
          case "enemy": {
            let h = n === "enemy" ? o.targetFor() : o.teams[Number(s)];
            if (!h) break;
            c.focus(h.home), c.ping(h.home, o.hostile(0, h.id) ? "#ff856b" : "#87edda");
            break;
          }
          case "focus":
            c.focus(d || a.home);
            break;
          case "north":
            tmReset(c);
            break;
          case "zoomIn":
            c.zoom(-0.24);
            break;
          case "zoomOut":
            c.zoom(0.24);
            break;
          case "visit": {
            let h = o.logs[Number(s)];
            h && Number.isFinite(h.x) && Number.isFinite(h.z) && (c.focus(h), c.ping(h));
            break;
          }
          case "resource":
            this.select(o.workers[0].filter((h) => h.order === "gather" && h.resource === s), true);
            break;
          case "idle":
            this.select(o.workers[0].filter((h) => h.order === "idle"), true);
            break;
          case "villagers":
            this.select(o.workers[0], true);
            break;
          case "selectArmy":
            this.select(l, true);
            break;
          case "alltype":
            this.select(o.armies[0].filter((h) => h.kind === s), true);
            break;
          case "tactics":
            this.cancel(), this.tactics = !this.tactics;
            break;
          case "wing": {
            let h = this.companyUnits, p = h.filter((b) => Hi(b) === s);
            if (!p.length) return this.warn("No troops of that role in this selection.");
            let A = new Set(u.map((b) => Hi(b))), m = A.size === 1 && A.has(s);
            A.has(s) ? A.delete(s) : A.add(s);
            let x = m ? h : t.shiftKey ? h.filter((b) => A.has(Hi(b))) : p;
            this.cancel(false), this.select(x, false, false, h.map((b) => b.id));
            break;
          }
          case "shape":
            for (let h of u) h.attackPlan && (h.attackPlan = "");
            Object.hasOwn(As, this.mode) && this.cancel(), this.shapeOrder(s || qa[(qa.indexOf(this.shape) + 1) % qa.length]);
            break;
          case "subgroup":
            this.select(u.filter((h) => h.kind === s));
            break;
          case "pick":
            this.select([o.get(Number(s))]);if(wrCart(o.get(Number(s))?.kind))this.view.focus(o.get(Number(s)));
            break;
          case "group":
          case "store":
            this.keygroup(s, n === "store");
            break;
          case "kits":
            f.modal !== "kits" && (f.compare = 0), f.kitKind = s || (d?.type === "unit" && d.team === 0 ? d.kind : "militia"), f.dialog("kits");
            break;
          case "compare":
            f.compare = f.compare ? 0 : Object.keys(Ht).indexOf(a.faction) >= 4 ? 2 : 1, f.dialog("kits");
            break;
          case "nextRealms":
            f.compare = f.compare === 1 ? 2 : 1, f.dialog("kits");
            break;
          case "pose":
            c.kits.play(s);
            for (let h of document.querySelectorAll(".kitControls button")) h.classList.toggle("on", h.dataset.act === e);
            break;
          case "producer": {
            f.modal && f.dialog("");
            let h = te[s], p = o.towns[0].find((A) => A.kind === h.site && A.done);
            p ? (this.select([p], true), f.open("train")) : (f.open("build", Me[h.site].group), f.notice("Build a " + Me[h.site].name + " first.", "Hammer"));
            break;
          }
          case "study": {
            if(a.lc&&GA[s]&&+s===a.age+1){lcShow(this,+s);break}let h = o.study(a, s);
            h ? this.warn(h) : f.notice(o.studyDef(a, s).name + " ordered.", "BookOpen");
            break;
          }
          case "cancelStudy":
            o.cancelStudy(a, s);
            break;
          case "opLook":this.rdFocus=d?.outpost??this.selected.map(x=>o.get(x))[0]?.outpost??0;rdShow(this);this.rdDialog.showModal();break;
          case "opWorker":{
            if(!d?.minePost||d.team!==0)break
            const s=o.camps[d.outpost],pool=o.workers[0].filter(u=>!u.post&&!u.manual&&!u.rd&&!u.load&&!Mo(o,u)&&["idle","gather"].includes(u.order)).sort((u,v)=>$(u,d)-$(v,d))
            f.notice(opStaff(o,a,s,false,pool.slice(0,1).map(u=>u.id)),"Pickaxe");break
          }
          case "cancelTrain":
            d?.type === "building" && !d.team && o.cancelTrain(d, Number(s));
            break;
          case "train": {
            let h = s === "villager" && !d?.satellite ? o.get(a.hall) : d;
            if (!h || !h.done || h.team !== 0 || h.type !== "building") return;
            for (let p = 0; p < (t.shiftKey ? 5 : 1); p++) {
              let A = o.train(h, s);
              if (A) {
                this.warn(A);
                break;
              }
            }
            break;
          }
          case "trade": {
            let h = o.trade(a, f.sell, f.buy);
            h ? this.warn(h) : f.notice("Trade completed.", "Coins");
            break;
          }
          case "order": {
            let h = ac(u), p = this.mode === "flank" || this.mode === "breach";
            if ((s === "flank" || s === "breach") && (this.mode === s || !this.mode && h === s)) {
              for (let m of u) m.attackPlan && (m.attackPlan = "");
              this.cancel(), f.notice("Standard attack move restored.", "Swords");
              break;
            }
            let A = s === "march" ? p ? this.mode : h || s : s;
            if (Object.hasOwn(As, s) && !u.some((m) => Ya(m, s))) return this.warn(s === "flank" ? "Select cavalry to flank." : s === "focus" ? "Select archers, mounted shooters or a stone crew." : "Select a siege engine.");
            this.cancel(), this.mode = A, c.canvas.style.cursor = "crosshair";
            break;
          }
          case "clearRally":
            d?.type === "building" && !d.team && (d.rally = null);
            break;
          case "place": {
            let h = Me[s];
            if (h.age > a.age) return this.warn("Requires " + Ti[h.age]);
            if (!this.villagers.length && !o.workers[0].some((p) => !p.manual && !["build", "repair"].includes(p.order))) return this.warn("Select a villager to build.");
            this.cancel(), this.building = s, this.rotate = 0, c.canvas.style.cursor = "crosshair", this.placePreview(this.cursor?.x ?? innerWidth / 2, this.cursor?.y ?? innerHeight / 2);
            break;
          }
          case "landmarks":lcShow(this,lcAge(Me[d.kind].lcIndex));break;case "demolish":
            d?.team === 0 && d.type === "building" && d.kind !== "hall" && !d.site && d.outpost==null && f.dialog("remove");
            break;
          case "raze":
            d?.team === 0 && d.type === "building" && d.outpost==null && (o.raze(d), this.selected = []), f.dialog("");
            break;
          case "assignNearest":
          case "helpBuild": {
            let h = rn(o.workers[0], d, (p) => !p.manual && !["build", "repair"].includes(p.order));
            if (!h) return this.warn("No free villager. Select a worker and right-click here to reassign.");
            if (n === "assignNearest" && d.kind === "farm" && d.done && o.workers[0].filter((p) => p.target === d.id).length >= lcFarm(o.me)) return this.warn("Farm fully staffed.");
            o.command(h, n === "assignNearest" ? "gather" : d.done ? "repair" : "build", d), f.notice("Villager assigned.", "UserRound");
            break;
          }
          case "hold":
            this.audio.field?.stopRide(this.audio.ctx), this.mode && this.cancel();
            for (let h of u) o.command(h, "hold");
            this.audio.play("order");
            break;
          case "releaseAll":
          case "release":
            this.audio.field?.stopRide(this.audio.ctx);
            for (let h of n === "releaseAll" ? o.folk[0].filter((p) => p.manual) : u) o.command(h, "release");
            f.notice("Manual orders cleared. Active assistants can assign these units.", "Undo2");
            break;
          case "locateArchers":
            this.select(l.filter((h) => zs(h.kind)), true);
            break;
          case "fillStones":
          case "fillEngines":
          case "fill": {
            if (d?.team !== 0 || !Yn(o, d)) return this.warn(uo);
            let h = e === "fillStones" ? Jt : e === "fillEngines" ? Mn : zs, p = d.kind === "gate" ? [d, ...Wa(o, d)] : [d], A = 0;
            for (let m of p) (m === d || Dr(a, m)) && (A += o.postArchers(m, l.filter((x) => h(x.kind) && (o.trial || !x.manual) && x.order !== "post" && !x.mission)));
            A ? f.notice(A + " ordered to guard.", "Shield") : this.warn("No free crew or open seats. Select eligible troops and right-click here to override.");
            break;
          }
          case "dismount":
            this.audio.field?.stopRide(this.audio.ctx);
            for (let h of u) h.post && !o.unpost(o.get(h.post), h) && this.warn(uo);
            break;
          case "sbUnload":
            if(sbCarrier(d)&&d.team===0){
              let count=0;for(const id of [...(d.seats||[])])count+=Number(sbOut(o,o.get(id),d));
              count?f.notice(count+" disembarked.","MoveRight"):this.warn(d.seats?.length?"No safe space to disembark.":"No crew aboard.");
            }
            break;
          case "unpost":
            if (d.kind === "gate") for (let h of Wa(o, d)) o.unpost(h);
            !o.unpost(d) && d.seats.length && this.warn(uo);
            break;
          case "assault": {
            let h = l.filter((A) => !A.manual && A.order !== "post");
            if (!h.length) return this.warn("Release field troops to your Steward first, or send a selection from the council.");
            let p = this.audio.field?.watchOrder(this, h);
            if (!o.assault(a, h)) return;
            this.select(h), p?.(), f.open(""), this.audio.play("horn"), f.notice("Field army marching on " + $t(o.targetFor()) + ".", "Swords");
            break;
          }
        }
        f.update();
      }
    }
    listen() {
      let e = this.view, t = e.canvas, n = Bt("minimap"), s = this.hud, r = (c) => ({ x: c.clientX, y: c.clientY }), o = (c) => e.at(c.clientX, c.clientY);
      Bt("selection").addEventListener("wheel", (c) => {
        let d = c.target.closest(".roster");
        d && d.scrollWidth > d.clientWidth && (d.scrollLeft += c.deltaY || c.deltaX, c.preventDefault());
      }, { passive: false });
      let a = () => this.audio.unlock();
      window.addEventListener("pointerdown", a, { capture: true }), window.addEventListener("keydown", (c) => {
        c.repeat || a();
      }), window.addEventListener("resize", () => {
        e.resize(), s.hideTip(), s.update();
      }), window.addEventListener("blur", () => {
        this.audio.field?.stopRide(this.audio.ctx), this.keys.clear(), this.drag = null, this.box = null;
      }), window.addEventListener("pagehide", () => {
        this.game.time > 2 && this.game.winner === null && this.saveGame("auto");
      }), document.addEventListener("visibilitychange", () => {
        document.hidden && this.audio.field?.quiet(this.audio.ctx), document.hidden && this.game.time > 2 && this.game.winner === null && (this.saveGame("auto"), this.audio.update({ time: this.game.time, age: this.game.me.age, faction: this.game.me.faction, battle: false, paused: true })), this.last = 0;
      }), Bt("modal").addEventListener("click", (c) => {
        c.target === Bt("modal") && s.dialog("");
      }), t.addEventListener("contextmenu", (c) => c.preventDefault()), n.addEventListener("contextmenu", (c) => c.preventDefault());
      let f = (c) => {
        let d = n.getBoundingClientRect(), u = { x: Ie((c.clientX - d.x) / d.width * roadW, 0, roadW - 0.05), z: Ie((c.clientY - d.y) / d.height * this.game.height, 0, this.game.height - 0.05) };
        if (c.button === 2 || this.mode) {
          let l = rn(this.game.sites, u, (h) => $(h, u) < 27.040000000000003);
          this.issue(u, l, "", true, { append: c.shiftKey });
        } else e.focus(u, c.type === "pointermove");
      };
      n.addEventListener("pointerdown", (c) => {
        c.preventDefault(), n.setPointerCapture(c.pointerId), f(c);
      }), n.addEventListener("pointermove", (c) => {
        n.hasPointerCapture(c.pointerId) && c.buttons === 1 && !this.mode && f(c);
      }), t.addEventListener("wheel", (c) => {
        c.preventDefault();
        let d = this.drag;
        if (d?.ranks && d.ranks.slots.length > 1) {
          let u = c.deltaMode ? c.deltaY * 32 : c.deltaY;
          d.wheel = (d.wheel || 0) + u, Math.abs(d.wheel) >= 42 && (d.rows = Ie(d.ranks.ranks + Math.sign(d.wheel), this.shape === "wedge" ? 2 : 1, d.ranks.slots.length), d.wheel = 0, this.previewRanks(d.aim));
          return;
        }
        e.zoom(Ie(c.deltaY * (c.ctrlKey ? 9e-3 : c.deltaMode ? 0.025 : 11e-4), -0.25, 0.25), c.clientX, c.clientY), this.building && this.placePreview(c.clientX, c.clientY), this.drag?.aim && this.previewRanks(o(c));
      }, { passive: false }), t.addEventListener("pointerleave", () => {
        this.hover = null, this.drag || (this.cursor = null), s.hideTip();
      }), t.addEventListener("pointerdown", (c) => {
        if (c.preventDefault(), s.hideTip(), s.modal) return;
        if (this.cursor = r(c), this.hover = null, c.button === 2) {
          if (this.building || this.mode) {
            this.cancel();
            return;
          }
          let u = e.pick(c.clientX, c.clientY, true, true);
          t.setPointerCapture(c.pointerId), this.drag = { type: "direct", x: c.clientX, y: c.clientY, from: o(c), target: u?.id, shift: c.shiftKey };
          return;
        }
        t.setPointerCapture(c.pointerId);
        let d = c.button === 1 ? "pan" : c.altKey ? "orbit" : this.building ? "site" : this.mode ? "order" : "select";
        if (this.drag = { type: d, x: c.clientX, y: c.clientY, from: o(c), touch: c.pointerType === "touch", at: performance.now() }, d === "site") {
          let u = Me[this.building];
          this.drag.start = { x: tn(this.drag.from.x, u.size), z: tn(this.drag.from.z, u.size) }, this.placePreview(c.clientX, c.clientY);
        }
      }), t.addEventListener("pointermove", (c) => {
        let d = this.drag, u = this.cursor;
        if (this.cursor = r(c), d && (d.type === "pan" || d.type === "orbit")) {
          if (!u) return;
          let l = c.clientX - u.x, h = c.clientY - u.y;
          d.type === "orbit" ? tmOrbit(e, -l * 7e-3, h * 5e-3) : e.pan(-l, -h);
          return;
        }
        this.building ? this.placePreview(c.clientX, c.clientY) : d?.type === "order" && (this.mode === "exclude" || this.mode === "restore") ? this.box = this.postBox(d, c) : d?.type === "direct" || d?.type === "order" && ["march", "move"].includes(this.mode) ? Math.hypot(c.clientX - d.x, c.clientY - d.y) > 7 ? this.previewRanks(o(c)) : (d.ranks = null, d.aim = null) : d?.type === "select" && Math.hypot(c.clientX - d.x, c.clientY - d.y) > 5 ? d.touch && u ? (e.pan(u.x - c.clientX, u.y - c.clientY), d.type = "pan") : this.box = { x: d.x, y: d.y, w: c.clientX - d.x, h: c.clientY - d.y } : d || (this.pendingHover = true);
      }), t.addEventListener("pointerup", (c) => {
        let d = this.drag;
        if (!d || c.button === 2 != (d.type === "direct")) return;
        t.hasPointerCapture(c.pointerId) && t.releasePointerCapture(c.pointerId);
        let u = o(c), l = this.game;
        if (d.type === "order" && (this.mode === "exclude" || this.mode === "restore")) {
          let A = this.postBox(d, c);
          if (Math.hypot(A.w, A.h) < 6) {
            let x = e.pick(c.clientX, c.clientY, true);
            A.posts = x?.team === 0 && x.type === "building" && Me[x.kind].seats ? [x] : [];
          }
          let m = tu(l, l.me, A.mode, A.posts);
          this.cancel(), m ? s.notice((A.mode === "off" ? "Automatic guards excluded" : "Guard defaults restored") + " \xB7 " + m + " defenses", "Shield") : this.warn("No friendly walls, gates, Guard Towers or Citadels inside."), s.update();
          return;
        }
        if (d.type === "site" && this.building) {
          this.placePreview(c.clientX, c.clientY), this.drag = null, this.commitPlace(c.shiftKey);
          return;
        }
        let h = (d.type === "direct" || d.type === "order" && ["move", "march"].includes(this.mode)) && this.troops.length && Math.hypot(c.clientX - d.x, c.clientY - d.y) > 7;
        if (this.drag = null, h) {
          let A = Math.atan2(u.x - d.from.x, u.z - d.from.z);
          this.issue(d.from, null, this.mode === "march" ? "march" : "move", false, { angle: A, ranks: d.rows, append: d.shift || c.shiftKey });
          return;
        }
        if (d.type === "direct") {
          this.issue(d.from, l.get(d.target), "", false, { append: d.shift || c.shiftKey });
          return;
        }
        if (d.type === "pan" || d.type === "orbit") return;
        if (this.box) {
          let A = this.players.filter((m) => {
            let x = e.screen(m);
            return !m.post && (x.x - d.x) * (x.x - c.clientX) <= 0 && (x.y - d.y) * (x.y - c.clientY) <= 0;
          });
          A = tmBox(this, A, d.x, d.y, c.clientX, c.clientY), this.box = null, A.length ? this.select(A, false, c.shiftKey) : c.shiftKey || this.select([]);
          return;
        }
        let p = e.pick(c.clientX, c.clientY, this.mode === "post" || this.mode === "repair");
        if (this.mode || d.type === "order" || d.touch && this.troops.length && (!p || p.team !== 0 || performance.now() - d.at > 430)) {
          this.issue(u, p, "", false, { append: c.shiftKey });
          return;
        }
        if (tmClick(this, c)) return;
        if (p && p.team === 0 && p.type === "unit" && this.clickKind === p.kind && performance.now() - this.clickAt < 315) {
          let A = this.players.filter((m) => {
            if (m.kind !== p.kind || m.post !== p.post) return false;
            let x = e.screen(m);
            return x.x >= 0 && x.x < innerWidth && x.y >= 0 && x.y < innerHeight;
          });
          this.select(A);
        } else p ? this.select([p], false, c.shiftKey) : (this.select([]), s.panel && this.cancel());
        this.clickKind = p?.kind, this.clickAt = performance.now();
      }), t.addEventListener("pointercancel", () => {
        this.drag = null, this.box = null;
      }), window.addEventListener("keydown", (c) => {
        let d = c.code;
        if (c.target.matches("input,select") && d !== "Escape") return;
        if (d === "Escape") {
          if (c.preventDefault(), this.hide) {
            this.hide = false, Bt("hud").classList.remove("hide");
            return;
          }
          s.modal ? s.dialog("") : this.mode || this.building || s.panel || this.drag ? this.cancel() : this.act("menu");
          return;
        }
        if (s.modal || c.metaKey || c.ctrlKey && !d.startsWith("Digit")) return;
        if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "KeyQ", "KeyE"].includes(d)) {
          c.preventDefault(), this.keys.add(d);
          return;
        }
        if (c.repeat) return;
        if (d === "F8") {
          c.preventDefault(), this.hide = !this.hide, Bt("hud").classList.toggle("hide", this.hide), s.hideTip();
          return;
        }
        if (d === "KeyR" && this.building) {
          this.rotate = (this.rotate + 1) % 4, this.cursor && this.placePreview(this.cursor.x, this.cursor.y);
          return;
        }
        if (c.altKey && /^Digit[1-5]$/.test(d) && this.troops.length) {
          c.preventDefault(), this.act("wing:" + ["foot", "bows", "horse", "engines", "support"][Number(d.slice(-1)) - 1], c);
          return;
        }
        if (/^Digit[1-9]$/.test(d)) {
          c.preventDefault(), this.keygroup(d.slice(-1), c.ctrlKey && (!this.game.trial || Number(d.slice(-1)) > 3));
          return;
        }
        if (gwAsk("key", this, d, c)) { c.preventDefault(); return; }
        let u = { KeyH: "home", Space: "pause", Tab: "speed", KeyB: "drawer:build", KeyT: "drawer:tech", KeyF: "drawer:army", KeyC: "drawer:battle", KeyI: "kits", KeyJ: "selectArmy", KeyP: "squads", KeyX: "order:march", KeyU: "release", KeyG: "hold", KeyZ: "shape", KeyL: "tactics", KeyV: "train:villager", Period: "idle", Slash: "guide", Equal: "zoomIn", Minus: "zoomOut" };
        ["KeyX", "KeyG", "KeyU", "KeyZ", "KeyL"].includes(d) && !this.troops.length || u[d] && (c.preventDefault(), this.hide && ["KeyB", "KeyT", "KeyF", "KeyC", "KeyI", "KeyX", "KeyP", "Slash"].includes(d) && (this.hide = false, Bt("hud").classList.remove("hide")), this.act(u[d], c));
      }), window.addEventListener("keyup", (c) => this.keys.delete(c.code));
    }
    moveCamera(e) {
      tmFrame(this, e);
    }
    listenCombat() {
      this.audio.field?.quiet(this.audio.ctx);
      let e = this.combatEvents = [];
      wg(this.game, (t) => e.push(t));
    }
    processEvents() {
      let e = this.game;
      for (let t of e.events) {
        if (gwAsk("news", this, t)) continue;
        let n = t.x != null ? this.view.project(t) : null;
        if (t.team === 0 && t.name === "age" ? this.hud.ageArrival() : t.text && t.team === 0 && this.hud.notice(t.text, { age: "Crown", alarm: "Swords", tech: "BookOpen", complete: "Hammer", error: "TriangleAlert" }[t.name] || "Check", t.name === "alarm" || t.name === "error"), t.team && t.x != null && !e.seen(t) || (this.view.effect(t), Mg.has(t.name)) || ["heal", "deposit", "rustle", "blast"].includes(t.name)) continue;
        let s = ["age", "victory", "defeat", "alarm", "tech", "complete"].includes(t.name), r = n ? Ie((n.x / innerWidth - 0.5) * 1.9, -1, 1) : 0, o = n && n.x > 0 && n.x < innerWidth && n.y > 0 && n.y < innerHeight, a = s ? 1 : o ? ["stone", "wood"].includes(t.name) ? 0.32 : 0.64 : 0, f = t.name === "fall" ? te[t.kind].role === "Siege" ? "wreck" : te[t.kind].mounted ? "dismount" : "fall" : t.name === "hit" && t.kind === "block" ? "block" : t.name;
        a && this.audio.play(f, r, a);
      }
      Cg(e, this.combatEvents, (t) => this.view.project(t), innerWidth, innerHeight, this.audio), e.events.length = 0, this.selected = this.selected.filter((t) => {
        let n = e.get(t);
        return n && e.seen(n);
      }), e.winner !== null && !this.ended && this.finalMotion >= 1.85 && (this.ended = true, this.hide = false, Bt("hud").classList.remove("hide"), this.hud.dialog("end"));
    }
    loop(e) {if(roadW!==roadWidth(this.game.options))roadUse(roadWidth(this.game.options));
      let t = this.last ? Ie((e - this.last) * 1e-3, 0, 0.25) : 0;
      this.last = e, this.moveCamera(t);
      rdPanel(this);lcPanel(this);gwRun("frame",this,t);let n = this.game, s = this.frozen ? 0 : t * this.speed;
      this.acc += s;
      let r = false;
      for (; this.acc >= Wt; ) this.acc -= Wt, n.step(), r = true;
      if (n.winner !== null && (this.finalMotion = Math.min(2, this.finalMotion + t)), (r || n.events.length || this.combatEvents?.length || n.winner !== null && !this.ended) && this.processEvents(), n.time >= this.autosaveAt && n.winner === null && (this.saveGame("auto"), this.autosaveAt = n.time + 45), this.pendingHover && this.cursor && !this.drag && !this.building) {
        this.pendingHover = false;
        let o = this.cursor;
        this.hover = this.view.pick(o.x, o.y), this.view.canvas.style.cursor = this.mode ? "crosshair" : this.hover ? "pointer" : "default";
      }
      this.audio.update({ time: n.time, age: n.me.age, faction: n.me.faction, battle: n.time - n.me.lastFight < 10, paused: this.frozen }), this.audio.field?.scene(this.audio, n, this.view, innerWidth, innerHeight), this.view.draw(n.time + this.acc + this.finalMotion, this.acc / Wt, n.winner === null ? s : t, this.hide ? {} : this), s && this.audio.footfalls(this.view.steps, this.view.view.span), this.hud.modal === "kits" && this.view.kits.draw(this.view.gl, t), e - this.lastHUD > 180 && (this.hud.update(), this.lastHUD = e), requestAnimationFrame((o) => this.loop(o));
    }
  };
  try {
    let i = new LA();lcInstall(i);rdInstall(i);gwRun("install",i);
  } catch (i) {
    console.error(i), Bt("veil").classList.add("error"), Bt("veil").querySelector("div").textContent = "Crownvale II could not start. Open the file in a desktop browser with WebGL 2 and graphics acceleration enabled. " + i.message;
  }
})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/activity.mjs:
lucide/dist/esm/icons/anvil.mjs:
lucide/dist/esm/icons/arrow-down.mjs:
lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-right-left.mjs:
lucide/dist/esm/icons/arrow-right.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/arrow-up.mjs:
lucide/dist/esm/icons/audio-lines.mjs:
lucide/dist/esm/icons/axe.mjs:
lucide/dist/esm/icons/badge-check.mjs:
lucide/dist/esm/icons/book-bookmark.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/book.mjs:
lucide/dist/esm/icons/bow-arrow.mjs:
lucide/dist/esm/icons/brick-wall.mjs:
lucide/dist/esm/icons/castle.mjs:
lucide/dist/esm/icons/check-check.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/chevron-up.mjs:
lucide/dist/esm/icons/chevrons-up.mjs:
lucide/dist/esm/icons/circle-arrow-up.mjs:
lucide/dist/esm/icons/circle-dot.mjs:
lucide/dist/esm/icons/circle-pause.mjs:
lucide/dist/esm/icons/circle-question-mark.mjs:
lucide/dist/esm/icons/clock-3.mjs:
lucide/dist/esm/icons/coins.mjs:
lucide/dist/esm/icons/compass.mjs:
lucide/dist/esm/icons/construction.mjs:
lucide/dist/esm/icons/crosshair.mjs:
lucide/dist/esm/icons/crown.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/eighth-notes.mjs:
lucide/dist/esm/icons/ellipsis.mjs:
lucide/dist/esm/icons/eye.mjs:
lucide/dist/esm/icons/fast-forward.mjs:
lucide/dist/esm/icons/flag.mjs:
lucide/dist/esm/icons/focus.mjs:
lucide/dist/esm/icons/footprints.mjs:
lucide/dist/esm/icons/fullscreen.mjs:
lucide/dist/esm/icons/globe.mjs:
lucide/dist/esm/icons/hammer.mjs:
lucide/dist/esm/icons/hand.mjs:
lucide/dist/esm/icons/hard-hat.mjs:
lucide/dist/esm/icons/heart.mjs:
lucide/dist/esm/icons/hourglass.mjs:
lucide/dist/esm/icons/house.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/locate-fixed.mjs:
lucide/dist/esm/icons/lock.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/map-pinned.mjs:
lucide/dist/esm/icons/map.mjs:
lucide/dist/esm/icons/menu.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/mountain.mjs:
lucide/dist/esm/icons/mouse-pointer-2.mjs:
lucide/dist/esm/icons/move-right.mjs:
lucide/dist/esm/icons/move-up-right.mjs:
lucide/dist/esm/icons/move.mjs:
lucide/dist/esm/icons/panel-right.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/pickaxe.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/rotate-ccw-clock.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/rotate-cw.mjs:
lucide/dist/esm/icons/route.mjs:
lucide/dist/esm/icons/save.mjs:
lucide/dist/esm/icons/scroll-text.mjs:
lucide/dist/esm/icons/settings-2.mjs:
lucide/dist/esm/icons/shield-check.mjs:
lucide/dist/esm/icons/shield-half.mjs:
lucide/dist/esm/icons/shield-plus.mjs:
lucide/dist/esm/icons/shield.mjs:
lucide/dist/esm/icons/ship.mjs:
lucide/dist/esm/icons/shopping-basket.mjs:
lucide/dist/esm/icons/sliders-horizontal.mjs:
lucide/dist/esm/icons/sparkles.mjs:
lucide/dist/esm/icons/square.mjs:
lucide/dist/esm/icons/star.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/sword.mjs:
lucide/dist/esm/icons/swords.mjs:
lucide/dist/esm/icons/target.mjs:
lucide/dist/esm/icons/tent.mjs:
lucide/dist/esm/icons/timer-reset.mjs:
lucide/dist/esm/icons/tower-control.mjs:
lucide/dist/esm/icons/trash.mjs:
lucide/dist/esm/icons/tree-pine.mjs:
lucide/dist/esm/icons/triangle-exclamation-point.mjs:
lucide/dist/esm/icons/trophy.mjs:
lucide/dist/esm/icons/truck.mjs:
lucide/dist/esm/icons/undo-2.mjs:
lucide/dist/esm/icons/upload.mjs:
lucide/dist/esm/icons/user-round-plus.mjs:
lucide/dist/esm/icons/user-round.mjs:
lucide/dist/esm/icons/users.mjs:
lucide/dist/esm/icons/volume-2.mjs:
lucide/dist/esm/icons/volume-x.mjs:
lucide/dist/esm/icons/watch.mjs:
lucide/dist/esm/icons/wheat.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/icons/zoom-in.mjs:
lucide/dist/esm/icons/zoom-out.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.91.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/