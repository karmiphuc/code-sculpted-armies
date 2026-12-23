// Load the simulation part in Node without a browser. load('src') or load(dir) returns every top-level name in the sim files.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
globalThis.location ??= { search: '' }
export function load(dir = 'src') {
  const base = path.resolve(root, dir)
  // Everything below the UI. The simulation reads kit tables and audio flags from the later files.
  const files = fs.readdirSync(base).filter((f) => /^0[2-7].*\.js$/.test(f)).sort()
  const code = files.map((f) => fs.readFileSync(path.join(base, f), 'utf8')).join('\n')
  const names = new Set()
  for (const m of code.matchAll(/^ {0,3}(?:async )?function\*? ([\w$]+)/gm)) names.add(m[1])
  for (const m of code.matchAll(/^ {0,2}(?:var|let|const) ([\w$]+)\s*=/gm)) names.add(m[1])
  const list = [...names].map((n) => `get ${n}(){try{return ${n}}catch{return undefined}}`).join(',')
  return new Function(code + `;return {${list}}`)()
}
export function rng(seed) {
  let s = seed >>> 0
  return () => ((s = (s + 0x6d2b79f5) >>> 0), ((t) => ((t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)), ((t ^ (t >>> 14)) >>> 0) / 4294967296))(Math.imul(s ^ (s >>> 15), 1 | s)))
}
export const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
