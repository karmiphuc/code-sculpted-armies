  // ===== Army bar, legion cards, and banners on the map =====
  // app.lgPick: id of the legion whose card is selected. While it is, a right-click on the map gives the legion its order.
  var lgGlyphs = {
    hold: "M12 1.8L20.4 4.6V11.4C20.4 16.6 17 20.4 12 22.4C7 20.4 3.6 16.6 3.6 11.4V4.6Z",
    advance: "M2.6 9.2H12V3.8L21.8 12L12 20.2V14.8H2.6Z",
    raid: "M12.6 1.2C13.4 5.6 19.6 8.4 19.6 15C19.6 19.6 16.2 22.8 12 22.8C7.8 22.8 4.4 19.6 4.4 15.4C4.4 11.8 6.4 9.8 7.4 7.4C8.8 8.8 9.4 10 9.6 11.4C11.6 8.8 12.8 5.4 12.6 1.2Z",
    siege: "M3.2 2.6H7V5.8H10V2.6H14V5.8H17V2.6H20.8V10.2L19 12V21.6H14.6L13.2 16.8L15.4 13.4L11.8 8.8L10.4 12.6L12 15.4L10 21.6H5V12L3.2 10.2Z",
    reserve: "M12 2.6L22.8 21.4H15.4L12 13.6L8.6 21.4H1.2Z",
    "": "M2.4 6.2L7.4 10.8L12 3.2L16.6 10.8L21.6 6.2L19.8 19.8H4.2Z",
  };
  var lgGlyph = (path, px) => `<svg class="gwGlyph" viewBox="0 0 24 24" width="${px}" height="${px}" aria-hidden="true"><path d="${path}"/></svg>`;
  var lgCloths = new Map();
  function lgShade(hex, k) {
    const n = parseInt(hex.slice(1), 16), f = (v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k));
    return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
  }
  // One painted banner per legion, used by the card, the map and the flag that is carried in the field.
  function lgCloth(l) {
    const key = l.team + ":" + l.dev + ":" + l.pat;
    let c = lgCloths.get(key);
    if (c) return c;
    const w = 128, h = 164, cv = document.createElement("canvas"), x = cv.getContext("2d"), base = Ui[l.team], cut = () => { x.beginPath(), x.moveTo(5, 3), x.lineTo(w - 5, 3), x.lineTo(w - 5, h - 6), x.lineTo(w / 2, h - 36), x.lineTo(5, h - 6), x.closePath(); };
    cv.width = w, cv.height = h;
    cut(), x.save(), x.clip();
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, lgShade(base, 0.1)), g.addColorStop(0.55, lgShade(base, -0.14)), g.addColorStop(1, lgShade(base, -0.42)), x.fillStyle = g, x.fillRect(0, 0, w, h);
    x.fillStyle = lgShade(base, -0.52);
    if (l.pat === 1) x.fillRect(w / 2, 0, w / 2, h);
    if (l.pat === 2) x.beginPath(), x.moveTo(0, h), x.lineTo(0, h * 0.5), x.lineTo(w / 2, h * 0.74), x.lineTo(w, h * 0.5), x.lineTo(w, h), x.fill();
    if (l.pat === 3) x.beginPath(), x.moveTo(0, h * 0.42), x.lineTo(w, h * 0.02), x.lineTo(w, h * 0.5), x.lineTo(0, h * 0.9), x.fill();
    x.fillStyle = "#e2af62", x.fillRect(0, 0, w, 14), x.fillStyle = "#7c5524", x.fillRect(0, 14, w, 2.5);
    for (let i = 0; i < 5; i++) { const f = x.createLinearGradient(i * 26, 0, i * 26 + 26, 0); f.addColorStop(0, "#ffffff14"), f.addColorStop(0.5, "#00000000"), f.addColorStop(1, "#00000024"), x.fillStyle = f, x.fillRect(i * 26, 0, 26, h); }
    x.restore();
    cut(), x.lineWidth = 7, x.strokeStyle = "#e2af62", x.stroke(), x.lineWidth = 1.6, x.strokeStyle = "#5c3d17", x.stroke();
    x.save(), x.translate(w / 2 - 43, 26), x.scale(3.6, 3.6);
    const p = new Path2D(lgSigns[l.dev][1]);
    x.lineJoin = "round", x.lineWidth = 2.4, x.strokeStyle = "#1a1410b8", x.stroke(p), x.fillStyle = "#fff0cd", x.fill(p, "nonzero"), x.restore();
    c = { cv, url: cv.toDataURL() }, lgCloths.set(key, c);
    return c;
  }

  function lgStyle() {
    const s = document.createElement("style");
    s.textContent = `
#lgBar{left:var(--gap);width:212px;display:flex;flex-direction:column;gap:6px;z-index:2}
#lgBar[hidden]{display:none}
#lgBar .lgCard,#lgBar .lgSlim{position:relative;border-radius:8px;border:1px solid #d3b67b3d;background:linear-gradient(118deg,#20302fef,#152126f2 58%,#111b20f5);box-shadow:inset 0 1px 0 #ffffff0d,0 3px 10px #050b1166;color:var(--pale);transition:border-color .15s,background .15s}
#lgBar .lgCard:hover,#lgBar .lgSlim:hover{border-color:#e8c08088}
#lgBar .lgCard.on{border-color:var(--gold);background:linear-gradient(118deg,#2b3f3cf5,#1a292df7 60%,#142025f8);box-shadow:inset 0 1px 0 #ffe9b01f,0 0 0 1px #e8c08055,0 5px 16px #050b1190}
#lgBar .lgCard.hit{animation:lgHit .62s ease-in-out infinite alternate}
@keyframes lgHit{from{border-color:#ff9b8266}to{border-color:#ff8a6c;box-shadow:inset 0 0 14px #ff6a4a38,0 0 9px #ff6a4a4d}}
#lgBar button{pointer-events:auto}
#lgBar .gwGlyph path{fill:currentColor}
#lgBar button *{pointer-events:none}
#lgBar .lgMain{display:grid;grid-template-columns:36px 1fr auto;gap:0 9px;align-items:center;width:100%;padding:7px 9px 7px 7px;text-align:left;border-radius:8px;background:none}
#lgBar .lgFlag{grid-row:1/span 5;align-self:start;width:36px;height:46px;background-size:contain;background-repeat:no-repeat;filter:drop-shadow(0 2px 2px #0009)}
#lgBar .lgCard.lost .lgFlag{filter:grayscale(.75) brightness(.75)}
#lgBar .lgName{font:640 12.5px/16px var(--serif);letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--pale)}
#lgBar .lgNum{font-size:13px;line-height:16px;font-weight:680;font-variant-numeric:tabular-nums}
#lgBar .lgNum small{font-size:11px;font-weight:500;color:var(--muted)}
#lgBar .lgName{grid-column:2/4;grid-row:1}
#lgBar .lgNum{grid-column:3;grid-row:2}
#lgBar.mid .lgName,#lgBar.slim .lgName{grid-column:2;font-size:11.5px;letter-spacing:0}
#lgBar.mid .lgNum,#lgBar.slim .lgNum{grid-row:1}
#lgBar .lgTrait{grid-column:2;grid-row:2;font-size:11px;line-height:14px;color:var(--gold);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lgBar .lgTrait.bad{color:var(--red)}
#lgBar .lgDo{grid-column:2/4;font-size:11.5px;gap:5px;line-height:16px;color:#d4ddd6;display:flex;align-items:center;min-width:0}
#lgBar .lgDo span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lgBar .lgDo svg{flex-shrink:0;color:var(--gold)}
#lgBar .lgDo.war,#lgBar .lgDo.war svg{color:#ffb9a2}
#lgBar .lgHp{grid-column:2/4;height:4px;margin:4px 0 3px}
#lgBar .lgHp.low>i{background:linear-gradient(90deg,#c25a3e,#ff9f78)}
#lgBar .lgMix{grid-column:2/4;display:flex;align-items:center;gap:7px;font-size:11px;line-height:14px;font-weight:600;color:#c3cec6;font-variant-numeric:tabular-nums}
#lgBar .lgMix span{display:flex;align-items:center;gap:3px}
#lgBar .lgMix svg{color:#93a79f}
#lgBar .lgMix .warn,#lgBar .lgMix .warn svg{color:#ffb36b}
#lgBar .lgMix .warn{margin-left:auto}
#lgBar .lgStrip[hidden]{display:none}
#lgBar .lgHead{display:flex;align-items:center;gap:7px;padding:5px 8px 5px;font-size:11px;line-height:14px;color:var(--gold);white-space:nowrap;overflow:hidden}
#lgBar .lgHead b{font-weight:600;overflow:hidden;text-overflow:ellipsis}
#lgBar .lgHead .lgMix{display:flex!important;margin-left:auto;gap:5px;grid-column:auto}
#lgBar .lgTools{display:flex;gap:4px;padding:0 7px 7px}
#lgBar .lgTools button{flex:1;height:27px;padding:0;border-radius:5px;border:1px solid #d3b67b33;background:#0b14187a;color:#c5cfc8;justify-content:center;display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600}
#lgBar .lgTools button:hover{border-color:var(--gold);color:var(--gold)}
#lgBar .lgTools button.on{background:linear-gradient(#e8c080,#c99a53);border-color:#ffe2a8;color:#241a0c}
#lgBar .lgTools+.lgTools{margin-top:-3px}
#lgBar .lgTools+.lgTools button{height:23px;font-weight:550}
#lgBar .lgTools+.lgTools button.on{background:#e8c0801f;border-color:#e8c08077;color:var(--gold)}
#lgBar.mid .lgTrait,#lgBar.mid .lgMix,#lgBar.slim .lgTrait,#lgBar.slim .lgMix{display:none}
#lgBar.mid .lgFlag,#lgBar.slim .lgFlag{width:29px;height:37px}
#lgBar.mid .lgMain,#lgBar.slim .lgMain{grid-template-columns:29px 1fr auto;padding:5px 8px 5px 6px}
#lgBar.mid .lgHp,#lgBar.slim .lgHp{margin:3px 0 1px}
#lgBar.mid,#lgBar.slim{gap:4px}
#lgBar.slim .lgCard:not(.on) .lgDo{display:none}
#lgBar.slim .lgCard:not(.on) .lgFlag{height:23px;width:18px}
#lgBar.slim .lgCard:not(.on) .lgMain{grid-template-columns:18px 1fr auto}
#lgBar .lgSlim{display:flex;align-items:center;gap:8px;width:100%;padding:4px 9px 4px 5px;font-size:11.5px;min-height:26px;text-align:left}
#lgBar .lgSlim kbd{min-width:18px;min-height:18px;color:var(--gold)}
#lgBar .lgSlim .bar{flex:1;height:4px}
#lgBar .lgSlim.on{border-color:var(--gold)}
#lgBar .lgSlim .lgFlag{width:17px;height:22px;flex-shrink:0;align-self:center}
#lgBar .lgSlim .who{flex:1;min-width:0;line-height:14px}
#lgBar .lgSlim .who b{display:block;font:620 11.5px/14px var(--serif);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lgBar .lgSlim .who small{display:block;font-size:11px;line-height:13px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lgBar .lgSlim.foe{border-color:#ff9b8233}
#lgBar .lgSlim .mix{display:flex;gap:5px;color:#a9bab2}
#lgBar .lgNew{justify-content:center;border-style:dashed;color:var(--gold);font-weight:600;background:#111b20c9}
#lgBar .lgCap{font:620 11px/14px var(--serif);color:var(--gold);letter-spacing:.4px;padding:3px 9px;margin-top:2px;align-self:flex-start;border-radius:6px;background:linear-gradient(90deg,#101c20e8,#132124cc 70%,#13212400);text-shadow:0 1px 2px #000;padding-right:40px}
@media (max-width:1380px){#lgBar{width:196px}}
@media (max-width:1170px),(max-height:680px){#lgBar{width:176px}}
@media (max-width:695px){#lgBar{display:none}}`;
    document.head.append(s);
  }

  var lgUi = { cards: new Map(), top: 0, left: 0, set: new Set(), foot: "" };
  function lgPut(el, name, html) {
    const q = el.lgParts[name];
    q.lgWas !== html && (q.innerHTML = q.lgWas = html);
  }
  function lgCard(id) {
    const el = document.createElement("div");
    el.className = "lgCard";
    el.innerHTML = `<button class="lgMain" data-act="lgSel:${id}"><i class="lgFlag"></i><span class="lgName"></span><span class="lgNum"></span><span class="lgTrait"></span><span class="lgDo"></span><i class="bar lgHp"><i></i></i><span class="lgMix"></span></button>`;
    el.lgParts = { main: el.firstChild };
    for (const n of ["Flag", "Name", "Num", "Trait", "Do", "Hp", "Mix"]) el.lgParts[n.toLowerCase()] = el.querySelector(".lg" + n);
    return el;
  }
  function lgAgo(s) {
    return s < 8 ? "in sight" : s < 90 ? "seen " + Math.round(s / 10) * 10 + " s ago" : "seen " + Math.round(s / 60) + " min ago";
  }
  function lgStory(g, l) {
    const r = l.r, t = lgTraits[l.trait], c = lgTally(g, l), lines = [];
    l.name && lines.push("<b>" + t.name + ".</b> " + t.about);
    l.o.k && lines.push("<b>" + lgOrders[l.o.k].name + ".</b> " + lgOrders[l.o.k].about + (l.o.by ? "" : " Ordered by the Steward."));
    r.b && lines.push(r.b + (r.b === 1 ? " battle, " : " battles, ") + r.w + " won. " + r.k + " enemies down, " + r.l + " of ours." + (r.t ? " " + r.t + (r.t === 1 ? " town" : " towns") + " taken." : "") + (r.wo ? " Wounded " + (r.wo === 1 ? "once" : r.wo + " times") + "." : "") + (r.rt ? " " + r.rt + (r.rt === 1 ? " retreat" : " retreats") + " survived." : ""));
    for (const e of l.log.slice(-3)) lines.push(Go(e.t) + " " + e.s);
    l.past.length && lines.push("Led before by " + l.past.slice(-2).map((p) => p.n).join(" and ") + ".");
    c.own && lines.push(c.own + (c.own === 1 ? " soldier follows" : " soldiers follow") + " your own orders. Release them with U.");
    lines.push("Click to select, click again to go there, K for the next army. Then right-click the map to give the order.");
    return (l.name ? l.name + " \xB7 " : "") + lgHost(l) + "|" + lines.join("<br>");
  }
  function lgHud(hud, app) {
    const g = app.game, bar = Bt("lgBar");
    if (!bar) return;
    const off = g.trial || g.me.out && !g.spectating || !!hud.modal && false;
    const own = off ? [] : g.war.legion.l.filter((l) => l.team === 0);
    lgKeep(app, own);
    // ----- room between the mission lines and the map -----
    const a = Bt("mission").getBoundingClientRect(), b = Bt("mapbox").getBoundingClientRect(), top = Math.round((a.height ? a.bottom / huZoom() : 90) + 9), room = Math.round(b.top / huZoom() - 9 - top);
    top !== lgUi.top && (bar.style.top = (lgUi.top = top) + "px");
    const groups = off ? [] : Object.entries(app.groups || {}).map(([n, ids]) => ({ n, list: ids.map((id) => g.get(id)).filter((u) => u?.hp > 0 && u.type === "unit") })).filter((q) => q.list.length);
    const foes = off ? [] : lgFoes(g).filter((s) => s.fell ? g.time - s.fell < 60 : g.time - s.at < 300);
    const n0 = own.length, pick = own.find((l) => l.id === app.lgPick), free = app.troops.filter((u) => u.kind !== "villager" && !u.post && te[u.kind].damage), spare = !off && own.length < lgSlots(g, g.me) && !pick && free.length >= 5 && !(lgLed(g.me));
    // The order strip comes last and its room is always kept, so no card ever moves under the pointer.
    const tools = n0 ? 88 : 0, n = n0;
    const fit = n * 94 + tools <= room ? "" : n * 57 + tools <= room ? "mid" : "slim";
    let left = room - (fit === "" ? n * 94 : fit === "mid" ? n * 57 : n * 39 + 17) - tools;
    bar.className !== fit && (bar.className = fit), bar.hidden = off || room < 60 || !n && !groups.length && !foes.length && !spare;
    if (bar.hidden) return;
    // ----- legion cards: built once, then only the changed parts are written, so a click is never lost -----
    for (const [id, el] of lgUi.cards) own.some((l) => l.id === id) || (el.remove(), lgUi.cards.delete(id));
    for (const [i, l] of own.entries()) {
      let el = lgUi.cards.get(l.id);
      el || lgUi.cards.set(l.id, el = lgCard(l.id));
      bar.children[i] !== el && bar.insertBefore(el, bar.children[i] || null);
      const c = lgTally(g, l), p = el.lgParts, star = lgMarshal(g, l), war = g.time - l.hot < 4, url = lgCloth(l).url;
      const cls = "lgCard" + (l.id === app.lgPick ? " on" : "") + (g.time - (c.hurt ?? -99) < 2.6 ? " hit" : "") + (star ? "" : " lost");
      el.className !== cls && (el.className = cls);
      p.flag.lgWas !== url && (p.flag.style.backgroundImage = `url(${p.flag.lgWas = url})`);
      lgPut(el, "name", lgName(l)), lgPut(el, "num", c.m.length + (l.run ? `<small> / ${l.size}</small>` : ""));
      const wait = l.away ? Math.ceil(l.away.until - g.time) : 0;
      p.trait.classList.toggle("bad", !!l.away);
      lgPut(el, "trait", l.away ? wait > 0 ? "Wounded, " + wait + " s" : "Healed, needs arms" : star ? lgTraits[l.trait].name : "No marshal yet");
      p.do.classList.toggle("war", war), lgPut(el, "do", lgGlyph(lgGlyphs[l.o.k] || lgGlyphs[""], 13) + "<span>" + lgDoing(g, l) + "</span>");
      p.hp.classList.toggle("low", c.hp < 0.5), p.hp.firstChild.style.width = Math.round(c.hp * 100) + "%";
      const hungry = c.m.length && c.hungry > c.m.length * 0.3, low = c.morale < 55;
      lgPut(el, "mix", Object.keys(gwRoles).filter((r) => c.roles[r]).slice(0, hungry ? 5 : low ? 3 : 5).map((r) => `<span>${gwGlyph(r, 12)}${c.roles[r]}</span>`).join("") + (hungry ? `<span class="warn" title="Hungry">${gwGlyph("wagon", 12)}</span>` : low ? `<span class="warn">Shaken</span>` : ""));
      const tip = lgStory(g, l);
      p.main.dataset.tip !== tip && (p.main.dataset.tip = tip);
    }
    // ----- control groups and rival marshals share the rest -----
    let foot = "";
    spare && left > 34 && (left -= 34, foot += `<button class="lgSlim lgNew" data-act="lgNew" data-tip="Raise a legion|The ${free.length} selected soldiers form an army under a marshal of their own.">${gwGlyph("foot", 13)}Raise a legion \xB7 ${free.length}</button>`);
    for (const q of groups) {
      if ((left -= 32) < 0) break;
      const roles = {}, hp = q.list.reduce((s, u) => s + u.hp / u.max, 0) / q.list.length;
      for (const u of q.list) { const r = gwRole(u.kind); roles[r] = (roles[r] || 0) + 1; }
      const top = Object.entries(roles).sort((a, b) => b[1] - a[1]).slice(0, 2), on = app.selected.length === q.list.length && q.list.every((u) => app.selected.includes(u.id));
      foot += `<button class="lgSlim ${on ? "on" : ""}" data-act="group:${q.n}" data-tip="Group ${q.n}|${q.list.length} selected with ${q.n}. Press it twice to go there."><kbd>${q.n}</kbd><b>${q.list.length}</b><span class="mix">${top.map(([r]) => r === "worker" ? "" : gwGlyph(r, 13)).join("")}</span><i class="bar"><i style="width:${Math.round(hp * 100)}%"></i></i></button>`;
    }
    if (foes.length && left > 68) {
      left -= 27, foot += `<div class="lgCap">Rival marshals</div>`;
      for (const s of foes) {
        if ((left -= 42) < 0) break;
        foot += `<button class="lgSlim foe" data-act="lgFoe:${s.id}" data-tip="${s.name}|${Ht[g.teams[s.team].faction].name}. ${lgTraits[s.trait].name}. ${lgTraits[s.trait].about}<br>Last seen with ${s.n} soldiers ${lgPlace(g, s)}."><i class="lgFlag" style="background-image:url(${lgCloth(s).url})"></i><span class="who"><b>${s.name}</b><small>${s.fell ? "Fell in battle" : lgTraits[s.trait].name + ", " + lgAgo(g.time - s.at)}</small></span></button>`;
      }
    }
    if (foot !== lgUi.foot || !lgUi.footEl?.isConnected) {
      lgUi.footEl ||= Object.assign(document.createElement("div"), { style: "display:flex;flex-direction:column;gap:5px" });
      lgUi.footEl.innerHTML = lgUi.foot = foot;
    }
    lgUi.footEl.parentNode !== bar && bar.append(lgUi.footEl);
    lgStrip(g, bar, pick, fit);
  }
  // Orders for the chosen army.
  function lgStrip(g, bar, l, fit) {
    let el = lgUi.strip;
    if (!el) {
      el = lgUi.strip = Object.assign(document.createElement("div"), { className: "lgCard lgStrip on", innerHTML: `<div class="lgHead"></div><div class="lgRows"></div>` });
      el.lgParts = { head: el.firstChild, rows: el.lastChild };
    }
    bar.lastChild !== el && bar.append(el);
    el.hidden = !l;
    if (!l) return;
    const c = lgTally(g, l), roles = Object.keys(gwRoles).filter((r) => c.roles[r]).sort((a, b) => c.roles[b] - c.roles[a]).slice(0, 3);
    lgPut(el, "head", fit ? `<b>${l.trait ? lgTraits[l.trait].name : "No marshal yet"}</b><span class="lgMix">${roles.map((r) => `<span>${gwGlyph(r, 11)}${c.roles[r]}</span>`).join("")}</span>` : `<b>Orders for ${lgName(l)}</b>`);
    lgPut(el, "rows", `<div class="lgTools">${Object.keys(lgOrders).map((k) => `<button data-act="lgGive:${l.id}:${k}" class="${l.o.k === k && l.run ? "on" : ""}" aria-label="${lgOrders[k].name}" data-tip="${lgOrders[k].name}|${lgOrders[k].about} The army picks the best place it knows. Right-click the map to choose another.">${lgGlyph(lgGlyphs[k], 16)}</button>`).join("")}</div><div class="lgTools">` +
      (g.me.orders.army || l.run && l.o.by === 0 ? `<button data-act="lgGive:${l.id}:steward" class="${l.run ? "" : "on"}" data-tip="Royal Steward|The Steward leads this army as part of his campaign.">${lgGlyph(lgGlyphs[""], 13)}Steward</button>` : `<button data-act="lgDrop:${l.id}" data-tip="Disband|The soldiers stay. Only the legion is dissolved.">Disband</button>`) +
      `<button data-act="lgRec:${l.id}" class="${l.rec ? "on" : ""}" aria-pressed="${l.rec}" data-tip="Recruits|New soldiers join this army and fill the roles it lacks.">Recruits</button></div>`);
  }
  // A picked legion stays picked while its soldiers are the selection. Choosing anything else lets go of it.
  function lgKeep(app, own) {
    if (!app.lgPick) return;
    const l = own.find((l) => l.id === app.lgPick), g = app.game, sel = app.selected, was = lgUi.set;
    if (!l || sel.some((id) => !was.has(id)) || [...was].some((id) => g.get(id)?.hp > 0 && !sel.includes(id))) return void (app.lgPick = 0);
    const men = g.armies[0].filter((u) => u.army === l.id && u.hp > 0);
    if (men.length !== sel.length || men.some((u) => !was.has(u.id))) app.selected = men.map((u) => u.id), lgUi.set = new Set(app.selected);
  }
  function lgPick(app, l, fly) {
    const g = app.game, men = g.armies[0].filter((u) => u.army === l.id && u.hp > 0), c = lgTally(g, l);
    app.select(men), app.lgPick = l.id, lgUi.set = new Set(app.selected);
    fly && men.length && app.view.focus(c);
  }
  // The player speaks to the whole army, so soldiers he had set aside rejoin it.
  function lgCommand(app, l, kind, target) {
    const g = app.game;
    if (kind && !target) return app.warn(kind === "raid" ? "No rival farm or camp is known yet. Scout first." : "No target is known yet. Scout first."), false;
    for (const u of lgTally(g, l).m) u.manual && !u.post && !u.climb && u.lg !== l.id && g.command(u, "release", null, true);
    lgOrder(g, l, kind, target || {}, 1);
    const site = l.o.id < 0 ? g.get(l.o.id) : null, foe = g.teams[l.o.foe], where = site ? " " + site.name : foe ? " " + Ht[foe.faction].short : "";
    app.hud.notice(kind ? lgName(l) + ": " + lgOrders[kind].name + (kind === "advance" && where ? " on" + where : kind === "raid" && where ? where : where) + "." : "The Steward leads " + lgName(l) + " again.", "Flag");
    kind && app.view.ping(l.o, "#ffe6a0"), app.audio.play("order");
    return true;
  }

  // ----- The map -----
  function lgFlags(view, app, time) {
    const g = view.game, W = g.war.legion;
    let S = view.lgField;
    if (!S || S.scene !== view.scene) {
      const cloth = new jn(0.62, 0.8, 6, 7), pole = new Qr(0.018, 0.026, 2.05, 6), tip = new Qr(0, 0.05, 0.15, 6), bar = new Js(0.7, 0.032, 0.032);
      S = view.lgField = { scene: view.scene, map: new Map(), cloth, rest: Float32Array.from(cloth.attributes.position.array), pole, tip, bar, wood: new Ms({ color: 0x5b3f26 }), gold: new Ms({ color: 0xe0b060 }), skins: new Map() };
    }
    for (const [id, m] of S.map) m.used = false;
    let any = false;
    const stand = [];
    if (view.view.span < 60) for (const l of W.l) {
      const u = l.star && g.get(l.star);
      if (!u || u.hp <= 0 || u.climb || u.team !== 0 && !g.seen(u) || !view.inFrame(u, 2)) continue;
      const model = view.models.get(u.id);
      if (!model?.visible) continue;
      const key = l.team + ":" + l.dev + ":" + l.pat;
      let m = S.map.get(l.id);
      if (m && m.key !== key) m.group.removeFromParent(), S.map.delete(l.id), m = null;
      if (!m) {
        let skin = S.skins.get(key);
        if (!skin) { const map = new la(lgCloth(l).cv); map.colorSpace = Sn, map.anisotropy = 4, skin = new Ms({ map, side: pn, alphaTest: 0.5, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.28 }), S.skins.set(key, skin); }
        const group = new zn(), add = (geo, mat, x, y, z) => { const q = new ci(geo, mat); q.position.set(x, y, z), q.castShadow = true, q.renderOrder = 2, group.add(q); };
        add(S.pole, S.wood, 0, 1.02, -0.03), add(S.tip, S.gold, 0, 2.1, -0.03), add(S.bar, S.gold, 0, 1.9, 0), add(S.cloth, skin, 0, 1.48, 0.02);
        S.scene.add(group), S.map.set(l.id, m = { key, group });
      }
      const a = view.view.angle, big = Ie(view.view.span / 22, 1, 1.9);
      m.used = any = true, m.group.visible = true, m.group.scale.setScalar(big), m.group.rotation.y = a + 0.16;
      // Two marshals side by side: their banners step apart across the picture.
      const px = model.position.x - Math.sin(a) * 0.34 - Math.cos(a) * 0.1, pz = model.position.z - Math.cos(a) * 0.34 + Math.sin(a) * 0.1;
      let off = 0;
      for (const q of stand) { const r = (px - q.x) * Math.cos(a) - (pz - q.z) * Math.sin(a) + off - q.off, f = (px - q.x) * Math.sin(a) + (pz - q.z) * Math.cos(a); Math.abs(f) < 2.2 * big && Math.abs(r) < 0.74 * big && (off += r < 0 ? -0.74 * big - r : 0.74 * big - r); }
      stand.push({ x: px, z: pz, off }), m.off = m.off === undefined ? off : m.off + (off - m.off) * 0.12;
      m.group.position.set(px + Math.cos(a) * m.off, model.position.y, pz - Math.sin(a) * m.off);
    }
    for (const [id, m] of S.map) m.used || (m.group.visible = false);
    if (!any) return;
    const p = S.cloth.attributes.position, r = S.rest;
    for (let i = 0; i < r.length; i += 3) { const drop = (0.4 - r[i + 1]) / 0.8; p.array[i + 2] = drop * (0.09 * Math.sin(time * 2.6 + r[i] * 5 + drop * 3) + 0.05 * Math.sin(time * 4.3 + drop * 6)), p.array[i] = r[i] + drop * 0.035 * Math.sin(time * 1.7 + drop * 2); }
    p.needsUpdate = true, S.cloth.computeVertexNormals();
  }
  function lgGoal(g, l) {
    const o = l.o;
    return l.help ? { x: l.hx, z: l.hz } : o.k === "advance" && o.foe >= 0 && g.teams[o.foe] ? g.teams[o.foe].home : o;
  }
  // The army in hand: its road for a moment after the order (or while Shift is held), and a pennon planted where it is sent.
  function lgGround(view, app, time) {
    const g = view.game;
    if (g.trial || !app.selected || !app.lgPick || tmFar(view)) return;
    const l = g.war.legion.l.find((q) => q.id === app.lgPick);
    if (!l || !l.o.k || g.teams[l.team].alliance !== 0) return;
    const c = lgTally(g, l), goal = lgGoal(g, l), d = lgFar(c, goal), show = Math.max(qtV.hold, 1 - Ie((g.time - l.o.at - 1.5) / 0.7, 0, 1));
    if (c.m.length < 3) return;
    d > 5 && show > 0 && qtTrail([c, goal], "own", 0.62 * show, 2.5);
    view.inFrame(goal, 2) && !goal.type && view.view.span < 60 && qtPlant(goal.x, 0, goal.z, view.view.angle + 1.42 + 0.2 * Math.sin(time * 0.3), Ie(view.view.span / 22, 1, 1.7) * 1.1, 0.2, goal.x, 0.04, qtDye(l.team), Math.max(0, Object.keys(Ht).indexOf(g.teams[l.team].faction)), 0.56, 0.34, 0.5, 1.4);
  }
  function lgOverlay(view, app, ctx) {
    const g = view.game;
    if (g.trial || !app.selected || qtV.hold < 0.05 || tmFar(view)) return;
    for (const l of g.war.legion.l) {
      if (g.teams[l.team].alliance !== 0) continue;
      const c = lgTally(g, l);
      if (c.m.length < 3 || !view.inFrame(c, 3)) continue;
      const p = view.project(c, 2.3);
      qtTag({ text: lgName(l), x: p.x, y: p.y, alpha: qtV.hold, rank: 3 });
    }
  }

  gwOn("legionBar", {
    install(app) {
      lgStyle();
      const bar = document.createElement("section");
      bar.id = "lgBar", bar.hidden = true, bar.setAttribute("aria-label", "Your armies"), Bt("hud").insertBefore(bar, Bt("mapbox")), app.lgPick = 0;
    },
    loaded(app) { app.lgPick = 0, lgUi.set = new Set(); },
    hud: lgHud,
    scene(view, app, tools, time) { lgFlags(view, app, time), lgGround(view, app, time); },
    overlay: lgOverlay,
    icons(view, app, add) {
      const g = view.game;
      for (const l of g.war.legion.l) {
        if (g.teams[l.team].alliance !== 0) continue;
        const c = lgTally(g, l);
        c.m.length > 2 && add({ x: c.x, z: c.z, glyph: Object.entries(c.roles).sort((a, b) => b[1] - a[1])[0][0], team: l.team, name: true, label: lgName(l), priority: l.id === app.lgPick ? 3 : 2 });
      }
    },
    lines(view, app, add) {
      const g = view.game;
      for (const l of g.war.legion.l) if (g.teams[l.team].alliance === 0 && l.o.k) {
        const c = lgTally(g, l), goal = lgGoal(g, l);
        c.m.length > 2 && lgFar(c, goal) > 8 && add({ points: [{ x: c.x, z: c.z }, { x: goal.x, z: goal.z }], team: l.team, kind: "march", alpha: l.id === app.lgPick ? 1 : 0.6 });
      }
    },
    act(app, name, a, b) {
      const g = app.game;
      if (!name.startsWith("lg")) return false;
      const l = lgOne(g, Number(a));
      if (name === "lgFoe") { const s = g.war.legion.seen[a]; s && (app.view.focus(s), app.view.ping(s, "#ff9679")); return true; }
      if (g.winner !== null || g.me.out || g.trial) return true;
      if (name === "lgNew") {
        const men = app.troops.filter((u) => u.kind !== "villager" && !u.post && te[u.kind].damage), q = men.length >= 5 && lgCreate(g, g.me);
        if (!q) return app.warn("Select five or more soldiers first."), true;
        for (const u of men) u.star || (u.army = q.id);
        q.o.at = g.time - 60, lgCount(g), lgCommand(app, q, "hold", Mi(men)), lgPick(app, q);
        return true;
      }
      if (!l || l.team !== 0) return true;
      if (name === "lgSel") {
        // A second click on the chosen card goes there, however slow the hand or the machine. It never lets go of the army.
        app.audio.play("click", 0, 0.49), app.cancel(false), lgPick(app, l, app.lgPick === l.id);
      }
      if (name === "lgGive") lgCommand(app, l, b === "steward" ? "" : b, b === "steward" ? {} : lgGuess(g, l, b));
      if (name === "lgRec") l.rec = !l.rec, app.audio.play("click", 0, 0.49);
      if (name === "lgDrop") lgDrop(g, l), app.lgPick = 0, app.hud.notice("The " + lgHost(l) + " is dissolved.", "Flag");
      return true;
    },
    key(app, code) {
      if (code !== "KeyK") return false;
      const own = app.game.war.legion.l.filter((l) => l.team === 0);
      if (!own.length || app.game.trial) return false;
      const i = own.findIndex((l) => l.id === app.lgPick);
      return app.act("lgSel:" + own[(i + 1) % own.length].id), true;
    },
    order(app, point, target, opt) {
      const g = app.game, l = app.lgPick && lgOne(g, app.lgPick);
      if (g.trial || g.winner !== null) return false;
      lgKeep(app, g.war.legion.l.filter((q) => q.team === 0));
      if (l && app.lgPick && !app.mode && (!opt.order || opt.angle != null) && !opt.append) {
        if (!gi(point.x, point.z, g.height)) return false;
        // Dragging sets the way the army faces while it holds the ground.
        const fit = opt.angle != null ? { k: "hold", x: point.x, z: point.z, a: opt.angle } : lgFit(g, l, target, point);
        return lgCommand(app, l, fit.k, fit);
      }
      // Orders added with Shift skip the usual path, so the soldiers leave the legion's order here.
      if (opt.append) for (const u of app.troops) u.lg && (u.lg = 0);
      return false;
    },
  });
