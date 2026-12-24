// Takes the fixed pictures of the benchmark and measures light and buildings. One Chrome, about five minutes for everything.
//
//   node bench/shoot.mjs OUTDIR [--kit DIR] [--realms japan,france] [--only men,ready,horse,army,town]
//   node bench/shoot.mjs OUTDIR --realms france --kinds halberdier     one or two kinds: at rest, ready, from behind
//   node bench/shoot.mjs OUTDIR --realms rome --build barracks                 one building at age 4 from four sides
//
// men     every kind on foot, up to eight in a picture: REALM-men, REALM-men2 ...
// ready   eight kinds, on guard             horse   five kinds of rider
// army    four armies of four realms       town    sixteen buildings of a realm at age 4
//
// Each man has a fixed number, and his face and dress come from it. So two runs show the same men, and what differs is your work.
// (A few pixels may differ by chance: moving cloth, the driver.)
// Writes OUTDIR/*.jpg and OUTDIR/light.json. Exit code 1 when the page reports errors or an order was wrong.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { KIT, REALMS, die, list, options, readJson, writeJson } from './lib.mjs'
import * as stage from './stage.mjs'

const SETS = ['men', 'ready', 'horse', 'army', 'town']
const RIDER =
  /scout|rider|lancer|knight|cataph|serg|gend|conq|horse|drag|sunl|camel|wind(?!bow)|huss|outr|leph|pala|marsh|chariot|mamel|mamluk/i
const FACING = 0.53 // towards the camera
const ACTIONS = { idle: 'idle', ready: 'attack' } // on guard: the game calls it attack, also before the first blow
const SCENE = { map: 'river', realms: REALMS, time: 20 }
const TALL = { width: 2200, height: 1520 }
const WIDE = { width: 1920, height: 1080 }
// The camera comes no nearer than about 4.8 units, so near pictures are cut from a tall one
const CUT_MEN = { x: 0, y: 330, width: 2200, height: 860 }
const CUT_KIND = { x: 600, y: 330, width: 1000, height: 700 }
const CUT_KIND_RIDERS = { x: 500, y: 330, width: 1200, height: 760 }
const CUT_BUILDING = { x: 560, y: 150, width: 1080, height: 720 }
const CUT_RIDERS = { x: 0, y: 130, width: 2200, height: 1060 }

const opt = options(['kit', 'realms', 'only', 'kinds', 'build'])
const kit = path.resolve(opt.kit ?? KIT)
if (opt.words.length > 1) die(`Name one folder for the pictures, not ${opt.words.join(' ')}`)
if (!fs.existsSync(path.join(kit, 'src'))) die(`${kit} is no kit: it has no src`)
const out = path.resolve(opt.words[0] ?? 'out/shots')
const realms = opt.realms ? list(opt.realms) : REALMS
const kinds = list(opt.kinds)
if (kinds.length > 2) die('--kinds shows one or two kinds')
const sets = opt.only ? list(opt.only) : kinds.length || opt.build ? [] : SETS
for (const r of realms) if (!REALMS.includes(r)) die(`no realm ${r}. There are: ${REALMS.join(', ')}`)
for (const s of sets) if (!SETS.includes(s)) die(`no set ${s}. There are: ${SETS.join(', ')}`)

fs.mkdirSync(out, { recursive: true })
const { studio } = await import(pathToFileURL(path.join(kit, 'tools/units/studio.mjs')).href)
const s = await studio({ out: path.join(kit, 'out/bench.html'), ...TALL })
const measured = {}

// Runs a function of stage.mjs in the kit's scope
const run = async (fn, arg) =>
  JSON.parse(await s.X(`JSON.stringify((${fn.toString()})(${JSON.stringify(arg) ?? ''}) ?? null)`))
const team = (realm) => REALMS.indexOf(realm)
const isRider = (kind) => RIDER.test(kind)
const note = (realm, numbers) => (measured[realm] = { ...measured[realm], ...numbers })

async function save(name, clip) {
  await s.page.waitForTimeout(800)
  await s.page.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 86, ...(clip && { clip }) })
  console.log(name)
}

async function light() {
  const picture = async () => `data:image/png;base64,${(await s.page.screenshot()).toString('base64')}`
  const lit = await picture()
  await s.X('window.uMask.value=1')
  await s.page.waitForTimeout(250)
  const mask = await picture()
  await s.X('window.uMask.value=0')
  await s.page.waitForTimeout(100)
  return s.page.evaluate(stage.measureMen, [lit, mask])
}

function noteLight(realm, parts) {
  const points = parts.reduce((sum, p) => sum + p.points, 0)
  const mean = (key, digits) => +(parts.reduce((sum, p) => sum + p[key] * p.points, 0) / points).toFixed(digits)
  note(realm, { points, brightness: mean('brightness', 1), nearBlack: mean('nearBlack', 3), pale: mean('pale', 3) })
}

// n of a list, evenly spread, first and last included
const spread = (l, n) =>
  l.length <= n ? l : Array.from({ length: n }, (_, i) => l[Math.round((i * (l.length - 1)) / (n - 1))])

// A list cut into even rows of at most n
function rows(l, n) {
  const count = Math.ceil(l.length / n)
  const edge = (i) => Math.round((i * l.length) / count)
  return Array.from({ length: count }, (_, i) => l.slice(edge(i), edge(i + 1)))
}

await s.scene(SCENE)
const roster = await run(stage.rosters)
const wrong = [
  ...kinds.filter((kind) => !realms.some((r) => roster[r].includes(kind))),
  ...(opt.build && !(await run(stage.buildings)).includes(opt.build) ? [opt.build] : []),
]
if (wrong.length) {
  await s.close()
  die(`Not found in ${realms.join(', ')}: ${wrong.join(', ')}`)
}

async function lineUp(realm, line, gap, act, turn = 0) {
  await run(stage.flags, false)
  await s.put([])
  for (const [i, kind] of line.entries()) {
    const place = i * 4 + (act === 'ready' ? 200 : 0)
    await run(stage.nextNumber, 1e6 + team(realm) * 1e5 + roster[realm].indexOf(kind) * 1000 + place)
    const right = (i - (line.length - 1) / 2) * gap
    await s.put(
      [{ team: team(realm), kind, r: right, d: 0, v: i % 4, a: FACING + turn, act: ACTIONS[act], rank: 0 }],
      false,
    )
  }
}

async function shootKinds(realm) {
  const known = kinds.filter((kind) => roster[realm].includes(kind))
  if (!known.length) return
  const riders = known.some(isRider)
  const each = known.length === 1 ? 3 : riders ? 2 : 4
  const line = known.flatMap((kind) => Array(each).fill(kind))
  const gap = riders ? 1.5 : 0.86
  const cut = known.length > 1 ? (riders ? CUT_RIDERS : CUT_MEN) : riders ? CUT_KIND_RIDERS : CUT_KIND
  for (const [name, act, turn] of [
    ['idle', 'idle', 0],
    ['ready', 'ready', 0],
    ['behind', 'idle', 2.5],
  ]) {
    await lineUp(realm, line, gap, act, turn)
    await run(stage.look, riders ? { span: 3.3, up: 0.86 } : { span: 2.9, up: 0.68 })
    await save(`${realm}-kinds-${name}`, cut)
    if (name === 'idle') noteLight(`${realm} ${known.join(' ')}`, [await light()])
  }
}

async function shootMen(realm, foot) {
  const parts = []
  for (const [i, line] of rows(foot, 8).entries()) {
    await lineUp(realm, line, 0.86, 'idle')
    await run(stage.look, { span: 2.9, up: 0.68 })
    await save(`${realm}-men${i ? i + 1 : ''}`, CUT_MEN)
    parts.push(await light())
  }
  noteLight(realm, parts)
}

async function shootReady(realm, foot) {
  await lineUp(realm, spread(foot, 8), 0.86, 'ready')
  await run(stage.look, { span: 2.9, up: 0.68 })
  await save(`${realm}-ready`, CUT_MEN)
}

async function shootHorse(realm, riders) {
  await lineUp(realm, spread(riders, 5), 1.5, 'idle')
  await run(stage.look, { span: 3.3, up: 0.86 })
  await save(`${realm}-horse`, CUT_RIDERS)
}

// Four armies side by side. Each has three companies of seven files and three ranks, and five riders in front
async function shootArmy() {
  const men = []
  for (const [side, realm] of ['vale', 'japan', 'france', 'rome'].entries()) {
    const foot = spread(footOf(realm), 9)
    const companies = [foot[1], foot[3], foot[7], ridersOf(realm).at(-1)]
    for (const [c, kind] of companies.entries()) {
      const riders = c === 3
      const files = riders ? 5 : 7
      for (let i = 0; i < (riders ? 5 : 21); i++) {
        const file = i % files
        const rank = Math.floor(i / files)
        men.push({
          team: team(realm),
          kind,
          r: (side - 1.5) * 5.4 + (file - (files - 1) / 2) * (riders ? 0.98 : 0.64) + (rank % 2) * 0.2,
          d: [-4.6, -1.9, 0.8, 3.7][c] + rank * 0.9,
          v: i % 4,
          a: FACING + (side - 1.5) * -0.12,
          act: 'idle',
        })
      }
    }
  }
  await run(stage.flags, true)
  await run(stage.nextNumber, 3e6)
  await s.put(men)
  for (const span of [13, 21.4]) {
    await run(stage.look, { span, up: 0.62 })
    await save(`army-${span}`)
  }
}

async function shootTown(realm) {
  await s.scene(SCENE)
  await s.put([])
  await run(stage.nextNumber, 4e6 + team(realm) * 1000)
  const missing = await run(stage.buildTown, { team: team(realm) })
  if (missing.length) console.log('not built:', missing.join(', '))
  await s.cam({ span: 24 })
  await save(`${realm}-town`)
  note(realm, await run(stage.buildingTriangles, realm))
}

async function shootBuilding(realm, kind) {
  await s.scene(SCENE)
  await s.put([])
  await run(stage.nextNumber, 5e6 + team(realm) * 1000)
  await run(stage.buildFour, { team: team(realm), kind })
  for (const span of [24, 13]) {
    await s.cam({ span })
    await save(`${realm}-build-${span}`, span === 24 ? CUT_BUILDING : undefined)
  }
}

function footOf(realm) {
  return roster[realm].filter((kind) => !isRider(kind) && kind !== 'villager')
}
function ridersOf(realm) {
  return roster[realm].filter(isRider)
}

for (const realm of realms) {
  if (kinds.length) await shootKinds(realm)
  if (sets.includes('men')) await shootMen(realm, footOf(realm))
  if (sets.includes('ready')) await shootReady(realm, footOf(realm))
  if (sets.includes('horse')) await shootHorse(realm, ridersOf(realm))
}
if (sets.includes('army') || sets.includes('town') || opt.build) await s.page.setViewportSize(WIDE)
if (sets.includes('army')) await shootArmy()
if (sets.includes('town')) for (const realm of realms) await shootTown(realm)
if (opt.build) for (const realm of realms) await shootBuilding(realm, opt.build)

// Runs into the same folder add up
const file = path.join(out, 'light.json')
const all = fs.existsSync(file) ? readJson(file) : {}
for (const realm in measured) all[realm] = { ...all[realm], ...measured[realm] }
writeJson(file, all)

const errors = [...new Set(s.errors)]
await s.close()
console.log(`${errors.length} page errors`, ...errors.slice(0, 3))
process.exit(errors.length ? 1 : 0)
