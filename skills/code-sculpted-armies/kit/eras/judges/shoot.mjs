// The role test: pictures of single men at play distance, their black shapes and the key.
// node eras/judges/shoot.mjs OUTDIR SEED [src] [roles=a,b,c,d,e,f] [decoys=x,y] [realm=vale]     six scenes of 40 men and 4 decoys
import fs from 'node:fs'
import path from 'node:path'
import { studio } from '../../tools/units/studio.mjs'
const [out, seed, ...more] = process.argv.slice(2), o = { src: 'src', realm: 'vale', roles: 'swordsman,pikeman,halberdier,archer,crossbow,champion', decoys: 'monk,villager', scenes: 6, ...Object.fromEntries(more.map((a) => a.split('='))) }
fs.mkdirSync(out, { recursive: true })
let q = +seed; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 9; i++) rnd()
const mix = (L) => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]] } return L }, roles = o.roles.split(','), decoys = o.decoys.split(',')
// 240 men, 40 of each role, dealt out so that every scene has six or seven of each
const bag = roles.flatMap((r) => Array(40).fill(r)), deal = Array.from({ length: +o.scenes }, () => []); mix(roles.slice()).forEach((r, k) => { for (let i = 0; i < 40; i++) deal[(i + k * 40) % o.scenes].push(r) })
const s = await studio({ src: o.src, out: `out/roles-${process.pid}.html`, width: 1920, height: 1080 })
try {
  await s.scene({ map: 'river', realms: Array(8).fill(o.realm), time: 20 })
  for (let n = 0; n < +o.scenes; n++) {
    const men = mix([...deal[n], ...Array.from({ length: 4 }, (_, i) => decoys[i % decoys.length])]), L = [], K = []
    men.forEach((kind, i) => { const r = (i % 11 - 5) * 2.4, d = ((i / 11 | 0) - 1.5) * 3.0, team = Math.floor(rnd() * 8), act = ['idle', 'walk', 'ready'][Math.floor(rnd() * 3)], a = rnd() * 6.283, crowd = rnd() < 1 / 3
      K.push({ n: i + 1, kind, role: decoys.includes(kind) ? 'none' : kind, unit: L.length, crowd, act }), L.push({ team, kind, r, d, a, v: Math.floor(rnd() * 4), act })
      if (crowd) for (const k of [-1, 1]) L.push({ team, kind: roles[Math.floor(rnd() * roles.length)], r: r + k * (0.75 + rnd() * 0.15), d: d + (rnd() - 0.3) * -0.7, a: a + (rnd() - 0.5) * 0.4, v: Math.floor(rnd() * 4), act }) })
    await s.put(L), await s.cam({ span: 21.4 }), await s.page.waitForFunction((n) => window.X('lab.game.units.filter(u=>lab.view.models.get(u.id)).length') === n, L.length, { timeout: 30000 }), await s.page.waitForTimeout(700)
    await s.page.screenshot({ path: path.join(out, n + '.png') }), await s.X('window.uMask.value=1'), await s.page.waitForTimeout(300), await s.page.screenshot({ path: path.join(out, n + '.mask.png') }), await s.X('window.uMask.value=0')
    const at = JSON.parse(await s.X('JSON.stringify(lab.game.units.map(u=>{const p=lab.view.project(u);return [Math.round(p.x),Math.round(p.y)]}))'))
    fs.writeFileSync(path.join(out, n + '.key.json'), JSON.stringify(K.map((k) => ({ ...k, at: at[k.unit] })))), console.log('scene', n, L.length, 'men', 'errors', s.errors.length)
  }
} finally { await s.close?.(); fs.rmSync(`out/roles-${process.pid}.html`, { force: true }) }
