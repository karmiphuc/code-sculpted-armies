// The measured half of the bar, about a minute and a half, without a browser. Compares a kit with the approved baseline.
//
//   node bench/check.mjs [--kit DIR] [--shots DIR]     --shots: the folder shoot.mjs wrote for this kit. Without it light and buildings are not measured
//   node bench/check.mjs --save                        writes a new baseline. Only when the owner has approved the new state
//
// Exit code 1 when a number is worse than the baseline allows.
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { BENCH, KIT, REALMS, SKILL, caged, die, options, readJson, writeJson } from './lib.mjs'

const opt = options(['kit', 'shots'], ['save'])
if (opt.words.length) die(`I do not know what to do with: ${opt.words.join(' ')}`)
const kit = path.resolve(opt.kit ?? KIT)
const shots = opt.shots ?? (opt.save ? path.join(SKILL, 'baseline') : null)
const baselineFile = path.join(BENCH, 'baseline.json')
const lightFile = shots && path.join(path.resolve(shots), 'light.json')
if (!fs.existsSync(path.join(kit, 'src'))) die(`${kit} is no kit: it has no src`)
if (shots && !fs.existsSync(lightFile)) die(`no light.json in ${shots}: run shoot.mjs first`)
const NEEDS_SHOTS = /brightness|near black|house|buildings/

// How far a number may slip, by the first pattern that fits its name
const LIMITS = [
  [/brightness/, (was, is) => Math.abs(is - was) > was * 0.12], // lighter or darker, both count
  [/near black/, (was, is) => is > was + 0.05],
  [/over 10 cm/, (was, is) => is > was * 1.05 + 2],
  [/./, (was, is) => is > was * 1.05 + 0.02],
]

function tool(...args) {
  return new Promise((done) => {
    const child = spawn(process.execPath, [...caged(kit), ...args], { cwd: kit })
    let text = ''
    child.stdout.on('data', (d) => (text += d))
    child.stderr.on('data', (d) => (text += d))
    child.on('close', (code) => done({ code, text }))
  })
}

async function measure() {
  const clipFile = path.join(kit, 'out/bench-clip.json')
  fs.mkdirSync(path.dirname(clipFile), { recursive: true })
  const [wardrobe, clip] = await Promise.all([
    tool('tools/look/wardrobe.mjs'),
    tool('tools/look/clip.mjs', '--jobs', '4', '--top', '1', '--out', clipFile),
  ])
  if (clip.code) die(clip.text.slice(-2000))
  const now = {}

  for (const [word, name] of [
    ['a man on foot', 'man'],
    ['a rider', 'rider'],
  ]) {
    const line = new RegExp(`triangles of ${word}\\s+far (\\d+)\\s+play (\\d+)\\s+middle (\\d+)\\s+close (\\d+)`)
    const found = wardrobe.text.match(line)
    if (!found) die(`wardrobe.mjs gave no triangles for ${word}:\n${wardrobe.text.slice(-2000)}`)
    ;['far', 'play', 'middle', 'close'].forEach((level, i) => (now[`${name} triangles, ${level}`] = +found[i + 1]))
  }
  now['wardrobe faults'] = wardrobe.code ? Math.max(1, +(wardrobe.text.match(/FAULTS (\d+)/)?.[1] ?? 1)) : 0

  // group, findings, poses, men, over 10 cm, worst, cm for each pose
  const groups = /^(joints|grips|clipping|riders|ground|together)\s+\d+\s+\d+\s+\d+\s+(\d+)\s+[\d.]+\s+([\d.]+) cm/gm
  for (const [, group, over, perPose] of clip.text.matchAll(groups)) {
    now[`${group}: cm of fault for each pose`] = +perPose
    now[`${group}: faults over 10 cm`] = +over
  }

  // What the owner saw and no tool did became limits of their own
  const broken = async (...args) => {
    const { text } = await tool(...args)
    const found = [...text.matchAll(/BROKEN LIMITS[^:]*: (\d+)|(\d+) limits broken/g)]
    if (!found.length && !/No limit broken/.test(text)) die(`${args[0]} did not finish:\n${text.slice(-2000)}`)
    return found.reduce((sum, m) => sum + +(m[1] ?? m[2]), 0)
  }
  const [edges, ...moves] = await Promise.all([
    broken('tools/look/edge.mjs'),
    ...[1, 2, 3].map((n) => broken('tools/look/anatomy.mjs', `part=${n}/3`)),
  ])
  now['limits broken: edges, grips, free hands, muzzles'] = edges
  now['limits broken: arms'] = await broken('tools/look/arms.mjs')
  now['limits broken: movement'] = moves.reduce((sum, n) => sum + n, 0)

  if (shots) {
    for (const [realm, v] of Object.entries(readJson(lightFile))) {
      if (!REALMS.includes(realm)) continue // pictures of single kinds are noted under other names
      if (v.brightness != null) {
        now[`${realm} brightness`] = v.brightness
        now[`${realm} near black`] = v.nearBlack
      }
      if (v.houseFar != null) {
        now[`${realm} triangles, house, far`] = v.houseFar
        now[`${realm} triangles, house, near`] = v.houseNear
        now[`${realm} triangles, other buildings, far`] = v.otherFar
        now[`${realm} triangles, other buildings, near`] = v.otherNear
      }
    }
  }
  return now
}

const now = await measure()
const baseline = readJson(baselineFile)
if (opt.save) {
  const lost = Object.keys(baseline).filter((name) => now[name] == null)
  if (lost.length) die(`Not saved. These numbers are missing: ${lost.join(', ')}`)
  writeJson(baselineFile, now)
  console.log(`baseline written, ${Object.keys(now).length} numbers`)
  process.exit(0)
}

let worse = 0
let better = 0
let skipped = 0
for (const [name, was] of Object.entries(baseline)) {
  const is = now[name]
  if (is == null && NEEDS_SHOTS.test(name)) {
    skipped++
  } else if (is == null) {
    worse++
    console.log('MISSING ', name)
  } else if (LIMITS.find(([pattern]) => pattern.test(name))[1](was, is)) {
    worse++
    console.log('WORSE   ', name, was, '->', is)
  } else if (!/brightness/.test(name) && is < was * 0.95) {
    better++
    console.log('better  ', name, was, '->', is)
  }
}
console.log(
  `${Object.keys(baseline).length} numbers: ${worse} worse, ${better} better, ${skipped} not measured, the rest level.`,
)
if (skipped && !shots) console.log('For light and buildings run shoot.mjs first, then give --shots.')
if (skipped && shots) console.log('Not measured: realms or sets that are not in the folder of --shots.')
console.log('Level is not proof of beauty: now look at the pictures.')
process.exit(worse ? 1 : 0)
