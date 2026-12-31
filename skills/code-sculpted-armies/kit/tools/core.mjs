// Load the simulation part in Node without a browser. load('src') or load(dir) returns every top-level name in the sim files.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import zlib from 'node:zlib'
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
// Writes out/look/sketch/NAME.png from three bytes for each dot (red, green, blue) and says where it lies. Needs nothing but Node
export function savePicture(name, w, h, rgb) {
  const crc = (b) => { let c = ~0; for (const v of b) { c ^= v; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0) } return ~c >>> 0 }
  const chunk = (t, d) => { const o = Buffer.alloc(12 + d.length); o.writeUInt32BE(d.length), o.write(t, 4), d.copy(o, 8), o.writeUInt32BE(crc(o.subarray(4, 8 + d.length)), 8 + d.length); return o }
  const head = Buffer.alloc(13), raw = Buffer.alloc(h * (w * 3 + 1)); head.writeUInt32BE(w), head.writeUInt32BE(h, 4), head[8] = 8, head[9] = 2
  for (let y = 0; y < h; y++) raw.set(rgb.subarray(y * w * 3, (y + 1) * w * 3), y * (w * 3 + 1) + 1)
  const f = path.resolve(root, 'out/look/sketch', name + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true })
  fs.writeFileSync(f, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))])); return f
}
