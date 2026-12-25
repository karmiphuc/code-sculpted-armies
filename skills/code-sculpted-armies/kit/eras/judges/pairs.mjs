// Control pairs for "which was made with more care": 20 scenes twice the same, 40 scenes against a spoiled twin (10 each: flat metal, one tone, equal poses, coarse shapes).
// node eras/judges/pairs.mjs OUT SEED     writes OUT/room/NN.png (two pictures side by side, A left, B right) and OUT/key.json. The room goes to the judges, the key does not.
import fs from 'node:fs'
import path from 'node:path'
import { studio } from '../../tools/units/studio.mjs'
const [out = 'out/judges/pairs', seed = '911'] = process.argv.slice(2), realms = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], kinds = ['swordsman', 'pikeman', 'halberdier', 'archer', 'crossbow', 'champion', 'guard', 'militia']
let q = +seed; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 9; i++) rnd()
fs.rmSync(path.join(out, 'raw'), { recursive: true, force: true }), fs.mkdirSync(path.join(out, 'raw'), { recursive: true }), fs.mkdirSync(path.join(out, 'room'), { recursive: true })
const scenes = Array.from({ length: 30 }, () => { const team = Math.floor(rnd() * 8); return Array.from({ length: 8 }, (_, i) => ({ team, kind: kinds[Math.floor(rnd() * kinds.length)], r: (i % 4 - 1.5) * 1.15 + (rnd() - 0.5) * 0.3, d: (i / 4 | 0) * 1.5 - 0.7 + (rnd() - 0.5) * 0.3, a: 0.53 + (rnd() - 0.5) * 2.4, v: Math.floor(rnd() * 4), act: ['idle', 'walk', 'ready'][Math.floor(rnd() * 3)] })) })
const spoil = {
  good: '', flat: '(()=>{for(const r of knTable){if(r[3])r[3]=0,r[2]=.95;r[4]*=.1}return "flat"})()',
  tone: "(()=>{const p=Y4.onBeforeCompile,k=Y4.customProgramCacheKey();Y4.onBeforeCompile=s=>{p(s);s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\\n gl_FragColor.rgb=vec3(dot(gl_FragColor.rgb,vec3(.3,.59,.11)))*vec3(1.12,1.,.82);')};Y4.customProgramCacheKey=()=>k+'-tone';return 'tone'})()",
  coarse: '(()=>{const c=knCut;knCut=(p,l)=>c(p,false);return "coarse"})()',
}
for (const [name, patch] of Object.entries(spoil)) {
  const s = await studio({ out: `out/pairs-${process.pid}.html`, width: 1440, height: 900, patch })
  try {
    await s.scene({ map: 'river', realms, time: 20 }), await s.X('(()=>{const q=qtFlagEnd;qtFlagEnd=(...a)=>{q(...a);qtFlag.mesh&&(qtFlag.mesh.visible=false)};tmStandards=()=>{};return 1})()'); const range = name === 'good' ? [0, 30] : { flat: [0, 10], tone: [10, 20], coarse: [20, 30] }[name]
    const shoot = async (n, L, as) => { await s.X(`(()=>{lab.game.id=${50000 + n * 100};return 1})()`), await s.put(L), await s.cam({ span: 4.9 }), await s.page.waitForFunction((n) => window.X('lab.game.units.filter(u=>lab.view.models.get(u.id)).length') === n, L.length, { timeout: 30000 }), await s.page.waitForTimeout(450), await s.page.screenshot({ path: path.join(out, 'raw', `${n}-${as}.png`), clip: { x: 220, y: 140, width: 1000, height: 640 } }) }
    for (let n = range[0]; n < range[1]; n++) { await shoot(n, scenes[n], name); if (name === 'good' && n % 3 === 0) await shoot(n, scenes[n].map((u) => ({ ...u, a: 0.53, act: 'idle', v: 0, kind: scenes[n][0].kind })), 'poses') }
    console.log(name, 'errors', s.errors.length)
  } finally { await s.close(), fs.rmSync(`out/pairs-${process.pid}.html`, { force: true }) }
}
const list = [...Array.from({ length: 10 }, (_, n) => [n, 'flat']), ...Array.from({ length: 10 }, (_, n) => [n + 10, 'tone']), ...Array.from({ length: 10 }, (_, n) => [n + 20, 'coarse']), ...Array.from({ length: 10 }, (_, n) => [n * 3, 'poses']), ...Array.from({ length: 20 }, (_, n) => [n, 'same'])]
for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]] }
fs.writeFileSync(path.join(out, 'key.json'), JSON.stringify(list.map(([n, what], i) => ({ pair: i + 1, scene: n, what, good: what === 'same' ? '' : rnd() < 0.5 ? 'A' : 'B' }))))
