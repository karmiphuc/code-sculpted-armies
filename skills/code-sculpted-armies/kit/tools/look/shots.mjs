// The photo studio: every version of the troops from the same camera, ground and light.
// node tools/look/shots.mjs TAG [realms] [scenes] [src folder] [orig]
//   scenes  line   whole faction at true play detail, 4K picture (reviewers look here for quality)
//           play   the same line-up at the size a 1080p player sees
//           fight  two armies after 7 s of real fighting: spans 21.4, 13, 8
//           march  a mixed company on the move, some of it selected: spans 21.4, 13
//   orig    original troop paint, no outlines (use with the landscape branch's src to see the first version in today's light)
import fs from 'node:fs'
import path from 'node:path'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const [tag = 'now', realms = 'vale,fjord,japan,rome', scenes = 'line,play,fight,march', src = 'src', orig = ''] = process.argv.slice(2)
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], engines = new Set(['ram', 'ballista', 'mangonel', 'trebuchet', 'scorpion', 'onager', 'siegeTower', 'bombard', 'organCart'])
const s = await studio({ out: `out/look/${tag}.html`, src })
const size = (width, height) => s.page.setViewportSize({ width, height })
const plain = async () => { if (orig) await s.X(`clRimLook.set(1,0,0,0);clLook.set(clLook.x,0,0,0);1`) }
const save = async (name) => { await s.page.waitForTimeout(500); const f = path.resolve(root, 'shots/look', tag, name + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true }); await s.page.screenshot({ path: f }); return f }
for (const realm of realms.split(',')) {
  const team = all.indexOf(realm), foe = team % 2 ? 0 : 1 /* every second realm is an ally */
  await size(1920, 1080)
  await s.scene({ map: 'river', realms: all, time: 20 }); await plain()
  const role = JSON.parse(await s.X(`JSON.stringify(Object.fromEntries([...Ht['${realm}'].roster].map(k=>[k,[gwRole(k),te[k].name,te[k].age]])))`))
  const pick = (...r) => Object.keys(role).filter((k) => r.includes(role[k][0]) && !engines.has(k)).sort((a, b) => role[a][2] - role[b][2])
  const rows = [[...pick('foot'), ...pick('shock')], pick('spear', 'bow'), [...pick('horse'), ...pick('support', 'worker')]]
  if (/line|play/.test(scenes)) {
    // Three rows: swords and shock troops, spears and bows, riders and the rest. The camera steps back for a long row.
    const L = [], wide = Math.max(...rows.map((r, y) => r.length * (y === 2 ? 1.42 : 1.12))) + 1, back = Math.max(8, wide * 9 / 16)
    rows.forEach((r, y) => { const step = Math.min(1.9, (wide - 1) / r.length); r.forEach((k, i) => L.push({ team, kind: k, r: (i - (r.length - 1) / 2) * step, d: (y - 1) * 2.75 + 0.5, v: (i + y) % 4, a: 1.03 - (y % 2) * 0.5 })) })
    await s.put(L)
    for (const [name, w, h, span] of [['line', 3840, 2160, back], ['play', 1920, 1080, 21.4]]) if (scenes.includes(name)) {
      await size(w, h); await s.cam({ span }); await save(`${name}-${realm}`)
      if (name === 'line') {
        const at = JSON.parse(await s.X(`JSON.stringify(lab.game.units.map(u=>{const p=lab.view.project(u,0);return [te[u.kind].name,p.x,p.y]}))`))
        fs.writeFileSync(path.resolve(root, 'shots/look', tag, `line-${realm}.json`), JSON.stringify(at))
      }
    }
    await size(1920, 1080)
  }
  const mix = (n) => { const f = pick('foot').slice(1), p = pick('spear'), b = pick('bow'), h = pick('horse'), x = pick('shock'); return Array.from({ length: n }, (_, i) => i < n * 0.32 ? f[i % f.length] : i < n * 0.5 ? p[i % p.length] : i < n * 0.6 ? x[i % x.length] : i < n * 0.85 ? b[i % b.length] : h[i % h.length]) }
  if (scenes.includes('fight')) {
    const L = [], foes = JSON.parse(await s.X(`JSON.stringify([...Ht['${all[foe]}'].roster].filter(k=>gwRole(k)!=='worker'&&gwRole(k)!=='siege'&&gwRole(k)!=='support'))`))
    mix(44).forEach((k, i) => L.push({ team, kind: k, r: -2.2 - Math.floor(i / 11) * 1.1, d: (i % 11 - 5) * 0.95, v: i % 4, a: 2.1, rank: i % 9 === 0 ? 2 : i % 5 === 0 ? 1 : 0 }))
    Array.from({ length: 44 }, (_, i) => foes[(i * 7) % foes.length]).forEach((k, i) => L.push({ team: foe, kind: k, r: 2.2 + Math.floor(i / 11) * 1.1, d: (i % 11 - 5) * 0.95, v: i % 4, a: -1.04 }))
    await s.put(L)
    // Real blows, real falls: the simulation runs, the picture is taken from it.
    await s.X(`(()=>{const g=lab.game,a=g.units.filter(u=>u.team===${team}),b=g.units.filter(u=>u.team===${foe});for(const [m,n] of [[a,b],[b,a]])m.forEach((u,i)=>g.command(u,'attack',n[i%n.length]));return 1})()`)
    await s.cam({ span: 21.4 })
    for (let i = 0; i < 14; i++) { await s.X(`(()=>{for(let i=0;i<5;i++){lab.game.step();lab.game.events.length=0}lab.game.visible.fill(1);return 1})()`); await s.page.waitForTimeout(60) }
    for (const span of [21.4, 13, 8]) { await s.cam({ span }); await save(`fight-${realm}-${span}`) }
  }
  if (scenes.includes('march')) {
    const L = mix(36).map((k, i) => ({ team, kind: k, r: (i % 6 - 2.5) * 1.05, d: (Math.floor(i / 6) - 2.5) * 1.15, v: i % 4, a: 1.6 }))
    await s.put(L)
    await s.X(`(()=>{const g=lab.game;g.formation(g.units.filter(u=>u.team===${team}),{x:C.x+7*Math.cos(.53),z:C.z-7*Math.sin(.53)},'move',true,{shape:'line'});return 1})()`)
    for (let i = 0; i < 6; i++) { await s.X(`(()=>{for(let i=0;i<5;i++){lab.game.step();lab.game.events.length=0}lab.game.visible.fill(1);return 1})()`); await s.page.waitForTimeout(60) }
    await s.X(`lab.selected=lab.game.units.slice(0,14).map(u=>u.id);1`)
    for (const span of [21.4, 13]) { await s.cam({ span }); await save(`march-${realm}-${span}`) }
  }
  console.log(realm, 'done')
}
console.log('errors', s.errors.slice(0, 3)); await s.close()
