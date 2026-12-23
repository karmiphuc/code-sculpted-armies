// How many men are drawn at each level, and how many triangles, on a small and on a large screen.
// node tools/look/levels.mjs [SRC] [WxH,WxH]
import { studio } from '../units/studio.mjs'
const [src = 'src', sizes = '1920x1080,2560x1440'] = process.argv.slice(2), n = 600, all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], K = ['swordsman', 'spearman', 'pikeman', 'archer', 'crossbow', 'guard', 'knight', 'scout', 'longbow', 'halberdier']
const s = await studio({ src, out: 'out/look/levels.html' })
await s.scene({ map: 'river', realms: all, time: 20 }); await s.X(`(()=>{const v=lab.view;v.quality=1;v.resize()})()`)
const ro = JSON.parse(await s.X(`JSON.stringify(Object.fromEntries(Object.entries(Ht).map(([k,v])=>[k,[...v.roster]])))`)), L = []
for (let i = 0; i < n; i++) { const t = i % 8, k = K[(i >> 3) % 10]; L.push({ team: t, kind: ro[all[t]].includes(k) ? k : 'swordsman', r: (i % 40 - 19.5) * 0.85, d: ((i / 40 | 0) - 7.5) * 1.0, v: i % 4, act: 'idle' }) }
await s.put(L)
for (const size of sizes.split(',')) {
  const [width, height] = size.split('x').map(Number); await s.page.setViewportSize({ width, height })
  for (const span of [40, 21.4, 18, 13, 8, 21.4]) {
    await s.cam({ span }); await s.page.waitForTimeout(600)
    console.log(size, 'span', span, await s.X(`(()=>{const c=[0,0,0,0],o=knLevel,g=lab.view.gl;knLevel=(d,px)=>{const l=o(d,px);c[l]++;return l};g.info.autoReset=false;g.info.reset();lab.view.draw(20,1,.016,lab);const t=g.info.render.triangles;g.info.autoReset=true;knLevel=o;return 'far '+c[0]+' play '+c[1]+' middle '+c[3]+' close '+c[2]+'  Mtris '+(t/1e6).toFixed(2)})()`))
  }
}
console.log('errors', s.errors.length, s.errors.slice(0, 2).join('\n')); await s.close()
