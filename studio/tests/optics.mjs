// Inspect the visible wet surface on the same mesh used by the viewer.
// Correct XY landmarks alone missed inner corners projecting through the
// cornea in profile. Check depth, the pupil's registration and the rim.
import assert from 'node:assert/strict'
import path from 'node:path'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { candidate } from '../build.mjs'
import { readings } from '../fit/readings.mjs'
import { variants } from '../fit/variants.mjs'
const { X } = openGame(path.join(candidate, 'out/eras-src'))
const assemble = X(`(plate,effort,portrait)=>{
 const p=new KnPen(2)
 Object.assign(studioCut,{on:true,bind:portrait,portrait,effort,study:true,uncover:true})
 p.studioFace={plate,sitter:11}
 studioHead(p,{skin:0x958271,hair:0x694922,style:0})
 const eyes=[[],[]],skin=[]
 for(let i=0;i<p.P.length/3;i++){
   const u=p.U[2*i],v=p.U[2*i+1]
   const [x,y,z]=p.P.slice(3*i,3*i+3)
   if(Math.abs(u+100)<4)eyes[+(x>0)].push([x,y,z,u+100,(v+2)%4-2])
   if(u< -260&&y>160&&y<169&&z>1)skin.push([x,y,z])
 }
 return {eyes,skin}
}`)
let curves = 0,
  rims = 0
const apex = [],
  front = [],
  outer = [],
  margins = [],
  temple = [],
  upperGaps = [],
  lowerGaps = []
const key3 = ([x, y, z]) => [x, y, z].map((v) => Math.round(v * 1e5)).join('/')
for (const [id, D] of Object.entries({ ...readings, ...variants().faces })) {
  const check = (key, n) => {
    assert.equal(D[key].length, n)
    assert.ok(D[key].every(Number.isFinite), id + ' ' + key)
  }
  check('eyefold', 5)
  check('ocular', 5)
  check('light', 6)
  assert.ok(D.ocular[0] < -6 && D.ocular[1] > 0 && D.ocular[2] < 0, id + ' profile')
  assert.ok(D.light.every((q) => q > 0) && D.light[0] < 0.5 * D.frame[5] * D.iris * 10, id + ' pupil')
  for (const [effort, hero] of [
    [0, true],
    [1, true],
    [0, false],
  ]) {
    const { eyes, skin } = assemble(id, effort, hero)
    const known = new Set(skin.map(key3))
    const n = hero ? 22 : 6,
      m = hero ? 10 : 3
    for (const [side, eye] of eyes.entries()) {
      const at = (i, j) => eye[j * (n + 1) + i]
      const label = id + '/' + side + ' ' + (hero ? 'portrait' : 'close') + ' effort ' + effort
      assert.equal(eye.length, (m + 1) * (n + 1), label)
      const axis = D.eyes[side][2] + D.gaze[side * 2]
      const pupilX = (axis - D.frame[0]) * D.frame[5]
      const irisScale = (D.frame[5] * D.iris) / 1.256
      let peak = -Infinity
      for (let i = 0; i <= n; i++) {
        for (let j = 0; j <= m; j++) {
          const point = at(i, j)
          const [x, y, z, u, v] = point
          assert.ok(point.every(Number.isFinite), label + ' nonfinite')
          assert.ok(Math.abs(x - pupilX - u * irisScale) < 0.0001, label + ' iris wandered')
          if (i > 0) assert.ok(Math.abs(x) > Math.abs(at(i - 1, j)[0]), label + ' turned back')
          if (j > 0 && i > 0 && i < n) assert.ok(y > at(i, j - 1)[1], label + ' crossed aperture')
          if (j === 0 || j === m) {
            if (!known.has(key3(point)))
              assert.ok(
                skin.some((p) => Math.hypot(x - p[0], y - p[1], z - p[2]) < 0.0002),
                label + ' detached rim ' + [i, j],
              )
            rims++
          }
          if (Math.abs(u) < 0.38) peak = Math.max(peak, z)
        }
      }
      if (hero && !effort && D.source) {
        // Intersect the optical axis with both finished lid boundaries.
        // A small span on the lower arc is natural. The pigment should
        // still turn beneath the upper lid in these relaxed expressions.
        for (const row of [0, m]) {
          let i = 0
          while (i < n && at(i, row)[3] * at(i + 1, row)[3] > 0) i++
          assert.ok(i < n, label + ' optical axis outside the eye')
          const a = at(i, row),
            b = at(i + 1, row)
          const v = a[4] - (a[3] * (b[4] - a[4])) / (b[3] - a[3])
          const gap = ((row === 0 ? -v : v) - 0.628) * irisScale * 10
          assert.ok(gap < (row === 0 ? 0.71 : 0.04), label + ' visible band beyond iris ' + gap + ' mm')
          if (row === 0) lowerGaps.push(gap)
          else upperGaps.push(gap)
        }
      }
      const duct = (peak - at(0, 0)[2]) * 10
      const reach = (peak - at(n, 0)[2]) * 10
      assert.ok(duct > 1.7 && reach > 5.8, label + ' canthus ahead of cornea ' + [duct, reach])
      if (hero && !effort && readings[id]) {
        apex.push((peak - D.eyeZ) * 10)
        front.push(duct)
        outer.push(reach + D.ocular[0])
        // Measure the entire curve on the rendered mesh. The waterline
        // sits inside the rolled margin, so allow more separation here
        // than for the full opening measured at the pupil in likeness.
        for (const [j, delta] of D.lids[side].entries()) {
          const row = j < 7 ? m : 0
          const location = ((1 + (j % 7)) * n) / 8
          const i = Math.floor(location)
          const a = at(i, row)[1]
          const y = a + (location - i) * (at(i + 1, row)[1] - a)
          const mark = (D.eyeHeight ?? 164.56) + (D.frame[3] - D.eyes[side][3] - delta) * D.frame[5]
          const diff = 10 * (y - mark)
          margins.push(diff)
          if (j % 7 >= 5) temple.push(diff)
        }
      }
      curves++
    }
  }
}
assert.equal(apex.length, 52)
assert.equal(lowerGaps.length, 108)
assert.equal(upperGaps.length, 108)
console.log(
  'PASS',
  lowerGaps.length,
  'relaxed variant eyes, maximum gap below iris',
  Math.max(...lowerGaps).toFixed(3),
  'mm',
)
const rms = (v) => Math.sqrt(v.reduce((s, x) => s + x * x, 0) / v.length)
assert.equal(margins.length, 728)
assert.equal(temple.length, 208)
assert.ok(rms(margins) < 1.06 && Math.max(...margins.map(Math.abs)) < 2.9)
assert.ok(rms(temple) < 0.87, 'outer lids too high')
console.log(
  'PASS',
  margins.length,
  'lid margin samples, RMS',
  rms(margins).toFixed(3),
  'mm, temporal ends',
  rms(temple).toFixed(3),
  'mm',
)
console.log('PASS', curves, 'eye patches,', rims, 'rim contacts')
console.log(
  'Measured profiles, mm',
  JSON.stringify({
    canthusRMS: +rms(outer).toFixed(3),
    apexRMS: +rms(apex).toFixed(3),
    ductMin: +Math.min(...front).toFixed(3),
    ductMax: +Math.max(...front).toFixed(3),
  }),
)
assert.ok(rms(apex) < 0.46 && rms(outer) < 0.46)
