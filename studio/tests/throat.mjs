// Intersect the emitted neck triangles, including the wrap at the nape.
// The sagittal stations below are inputs to the fit. This is a regression
// on interpolation and registration, not a resemblance score.
import assert from 'node:assert/strict'
import path from 'node:path'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { candidate } from '../build.mjs'
import { studioNeckSections } from '../fit/section.mjs'
import { readings } from '../fit/readings.mjs'
import { variants } from '../fit/variants.mjs'

const { X } = openGame(path.join(candidate, 'out/eras-src'))
const neck = X(`(d,bust)=>{
 const p=new KnPen(),A={woman:!!d.bun}
 const F=studioFromLife(A,{},d)
 Object.assign(studioCut,{bind:bust,study:true,portrait:true})
 studioNeck(p,A,F)
 return {P:p.P,I:p.I,K:p.K,U:p.U,chin:F.level[0],end:F.rimIndices[1]}
}`)
const heights = [5.6, 4.1, 2.5, 1.2, 0, -1.5, -3, -4.5, -6]
function profile({ P, I, chin }, h) {
  const y = chin + h
  let rear = Infinity,
    front = -Infinity,
    width = 0
  for (let i = 0; i < I.length; i += 3)
    for (let j = 0; j < 3; j++) {
      const a = 3 * I[i + j],
        b = 3 * I[i + ((j + 1) % 3)]
      if (P[a + 1] > y || P[b + 1] <= y) continue
      const t = (y - P[a + 1]) / (P[b + 1] - P[a + 1])
      const z = P[a + 2] + (P[b + 2] - P[a + 2]) * t
      rear = Math.min(z, rear)
      front = Math.max(z, front)
      width = Math.max(width, Math.abs(P[a] + (P[b] - P[a]) * t))
    }
  return { rear, front, width }
}
let checked = 0,
  joins = 0
const errors = []
for (const [key, d] of Object.entries({ ...readings, ...variants().faces })) {
  const fit = studioNeckSections(d)
  assert.equal(d.neckband.length, 5)
  assert.equal(d.opening.length, 6)
  assert.equal(d.throat[1].length, heights.length)
  assert.ok(d.trapezius[1] > 0)
  let last = -25
  for (let j = 0; j <= 200; j++) {
    const y = fit.hem((j * Math.PI) / 200)
    assert.ok(y > last && y < 6, key + ' collar reverses')
    last = y
  }
  for (const bind of [true, false]) {
    const mesh = neck(d, bind)
    const { P, I, U, K, end } = mesh
    for (const array of [P, U, K]) assert.ok(array.every(Number.isFinite), key + ' nonfinite neck')
    assert.ok(
      I.every((i) => i >= 0 && i < P.length / 3),
      key + ' index',
    )
    let start = 0
    for (let i = 0; i < end; i++) {
      assert.ok(K[4 * i] >= 2 && K[4 * i + 1] <= 4 && K[4 * i + 2] >= 0 && K[4 * i + 2] <= 1, key + ' joint')
      if (i + 1 < end && U[2 * i + 2] >= U[2 * i]) continue
      for (let k = 0; k < 3; k++) assert.ok(Math.abs(P[3 * i + k] - P[3 * start + k]) < 0.0001, key + ' seam')
      start = i + 1
      joins++
    }
    if (!bind) continue
    const [, , , eye, chin, s] = d.frame
    const [cornea, axis, , , , endY] = d.side
    const scale = (s * (chin - eye)) / (endY - axis)
    for (const [i, h] of heights.entries()) {
      const { rear, front, width } = profile(mesh, h)
      assert.ok(width > 3 && width < 24 && front > rear + 6 && front < 12, key + ' bad section at ' + h)
      const target = (d.eyeZ ?? 7.42) + (d.throat[1][i] - cornea) * scale
      const delta = Math.abs(rear - target) * 10
      assert.ok(delta < 1.5, key + ' nape deviation ' + delta)
      if (readings[key]) errors.push(delta)
      checked++
    }
  }
}
assert.equal(errors.length, 26 * heights.length)
const rms = Math.sqrt(errors.reduce((s, e) => s + e * e, 0) / errors.length)
assert.ok(rms < 0.12)
console.log(
  'PASS',
  joins,
  'closed neck rings,',
  checked,
  'cross sections,',
  errors.length,
  'fit stations, nape RMS',
  rms.toFixed(3),
  'mm',
)

// The kit also shades a head by itself when it is assembled as a loose
// piece. Exercise the full pen so that a missing contact patch, an empty
// set of head triangles, or an inverted weight leaves a detectable gap.
const shadows = X(`plate=>{
 const p=new KnPen(2)
 Object.assign(studioCut,{on:true,bind:true,portrait:true,effort:0,study:true,uncover:true})
 p.studioFace={plate,sitter:11}
 studioHead(p,{skin:0xb59a84,hair:0x614982,style:0})
 p.normals()
 const ao=p.shelter(null)
 const rows=[]
 for(let i=0;i<ao.length;i++){
   const u=p.U[2*i]
   if(u>135&&u<180)rows.push([ao[i],p.C[4*i+3],Math.hypot(p.N[3*i],p.N[3*i+1],p.N[3*i+2])])
 }
 return rows
}`)
for (const key of ['rifle', 'ironmonk', 'villager2', 'archer']) {
  const rows = shadows(key)
  // The weight of coarse lighting alone is under five percent.
  const contact = rows.filter(([a]) => a < 0.93).length
  const blend = rows.filter(([, w]) => w > 0.413).length
  assert.ok(
    rows.every(([a, w, n]) => a > 0 && a <= 1 && w >= 0 && w <= 1 && Math.abs(n - 1) < 1e-5),
    key + ' shading out of range',
  )
  assert.ok(
    contact > 100 && contact < rows.length * 0.52 && blend > 150,
    key + ' contact missing or saturated ' + [contact, blend, rows.length],
  )
}
console.log('PASS jaw contact and shared normals on young, old, full and narrow heads')
