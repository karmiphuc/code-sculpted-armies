// A palette key can be shared by different wearers. Exercise the real
// assembly cache without clearing it between visits, in both directions.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { candidate, root } from '../build.mjs'
import { cards, variations } from '../catalog.mjs'
import { digest, studioActor } from './mesh.mjs'

const { X } = openGame(path.join(candidate, 'out/eras-src'))
const actor = studioActor(X)
const style = X('(hero,off)=>Object.assign(studioCut,{portrait:hero,effort:0,study:false,uncover:off})')
const cut = X('knCut'),
  face = X('studioLooseSkin')
const entries = cards.flatMap(([home, label, first, army, kind]) =>
  [first, ...variations[kind]].map((seed, i) => {
    const { d } = actor(home, kind, army, seed)
    assert.equal(d.studioSeed, seed)
    assert.equal(d.role || d.c.kind, kind)
    const p = d.pieces.find((q) => q.piece.key.startsWith('face/')).piece
    return { d, p, label: label + ' ' + (i + 1) }
  }),
)
// Read coordinates off the finished surface. The corners of each eye, the
// chin and three jaw/cheek stations are present even on the lighter mesh.
function landmarks(geometry) {
  const { position, uv } = geometry.attributes
  const eyes = [[], []],
    bands = [153.66, 156.26, 162.81]
  const span = [0, 0, 0]
  let lowest = Infinity,
    tip = -Infinity,
    lip = -Infinity,
    skin = 0
  for (let v = 0; v < position.count; v++) {
    const x = position.getX(v),
      y = position.getY(v),
      z = position.getZ(v),
      u = uv.getX(v)
    if (Math.abs(u + 100) < 4) eyes[+(x > 0)].push([x, y, z])
    if (u >= -260) continue
    skin++
    const level = 152 + (uv.getY(v) % 32)
    for (let j = 0; j < 3; j++) if (Math.abs(level - bands[j]) < 0.003) span[j] = Math.max(span[j], Math.abs(x))
    if (Math.abs(x) < 0.05) {
      lowest = Math.min(lowest, y)
      if (level > 160 && level < 162.48) tip = Math.max(tip, z)
      if (level > 156.72 && level < 158.89) lip = Math.max(lip, z)
    }
  }
  const corners = eyes.flatMap((points) => {
    assert.ok(points.length >= 24)
    points.sort((a, b) => a[0] - b[0])
    return [points[0], points.at(-1)].flat()
  })
  assert.ok(
    skin > 800 && span.every((w) => w > 2) && lowest > 148 && lowest < 156 && tip > 9 && lip > 7,
    JSON.stringify({ skin, span, lowest, tip, lip }),
  )
  return { shape: [...corners, lowest, ...span], tip, lip }
}
const unique = new Set(),
  cache = new Map(),
  checks = []
let maxDrift = 0,
  nose = 0,
  mouth = 0
for (const { d, p, label } of entries) {
  style(false, false)
  if (!cache.has(p)) cache.set(p, cut(p, 2))
  const g = face(d, p),
    key = digest(g, label)
  const low = landmarks(g)
  style(true, false)
  const high = landmarks(face(d, p))
  const drift = Math.max(...high.shape.map((v, i) => Math.abs(v - low.shape[i])))
  const tip = Math.abs(low.tip - high.tip),
    lip = Math.abs(low.lip - high.lip)
  maxDrift = Math.max(drift, maxDrift)
  nose = Math.max(nose, tip)
  mouth = Math.max(mouth, lip)
  assert.ok(drift < 0.001, label + ' landmark displacement ' + drift + ' cm')
  assert.ok(tip < 0.12 && lip < 0.1, label + ' profile displacement ' + tip + ' / ' + lip + ' cm')
  const signature = low.shape.map((v) => Math.round(v * 10)).join(',')
  assert.ok(!unique.has(signature), label + ' repeats a landmark set')
  unique.add(signature)
  checks.push({ label, palette: p.key, shape: high.shape, tip, lip, key })
}
for (const [i, { d, p, label }] of [...entries.entries()].reverse()) {
  style(false, false)
  assert.equal(digest(face(d, p), label), checks[i].key, label + ' changed in reverse order')
  assert.equal(p.cut[2], cache.get(p), 'Inspection replaced a cached palette piece')
}
assert.ok(cache.size < entries.length, 'No reuse of palette pieces exercised')
assert.deepEqual(X('knFaults'), [])
const mm = (x) => Math.round(x * 10000) / 1000
const summary = {
  wearers: entries.length,
  distinctAtOneMm: unique.size,
  sharedCacheEntries: cache.size,
  largestLandmarkDriftMm: mm(maxDrift),
  noseDepthDriftMm: mm(nose),
  lipDepthDriftMm: mm(mouth),
}
const dir = path.join(root, 'out/logs')
fs.mkdirSync(dir, { recursive: true })
fs.writeFileSync(path.join(dir, 'identity.json'), JSON.stringify({ summary, checks }, null, 2) + '\n')
console.log('PASS', summary)
console.log('PASS reverse cache order, no changes to shared heads')
