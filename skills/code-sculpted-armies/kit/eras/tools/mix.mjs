// The sound of the film from recordings made by the local sound model (eras/sounds, see SOUNDS.md there).
//   node eras/tools/mix.mjs squad-kit            shots/eras/squad-kit.marks.json + .mp4 -> .mp4 with new sound, picture untouched
//   node eras/tools/mix.mjs squad-kit wav=a.wav  only the sound, and a line per kind of event
// Rules: a shot is one recorded take, never the same one twice in a row, a hair higher or lower each time. Far men are quieter, duller and have more field in them than near ones.
// A round that passes: first its crack, then the gun that fired it. All go through one open field (a wood edge, a slope) and one limiter that lets the first 2 ms of a shot through
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { root } from '../../tools/core.mjs'
const R = 48000, [tag, ...more] = process.argv.slice(2), o = Object.fromEntries(more.map((a) => a.split('='))), at = (f) => path.resolve(root, f)
const book = JSON.parse(fs.readFileSync(at(o.book || 'eras/sounds/book.json'), 'utf8')), { secs, marks } = JSON.parse(fs.readFileSync(at(o.marks || `shots/eras/${tag}.marks.json`), 'utf8'))
let seed = 4711; const rnd = () => (seed = Math.imul(seed ^ seed >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, (seed >>> 0) / 2 ** 32)
const run = (args, input) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', ...args], { input, maxBuffer: 2 ** 30 }); if (r.status) throw Error(String(r.stderr)); return r.stdout }
const clips = new Map(), clip = (f) => clips.get(f) || clips.set(f, (() => { const b = run(['-i', at('eras/sounds/' + f), '-f', 'f32le', '-ac', '1', '-ar', String(R), '-']); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)) })()).get(f)
const N = Math.ceil((secs + 0.05) * R), dry = [new Float32Array(N), new Float32Array(N)], wet = [new Float32Array(N), new Float32Array(N)], last = {}
// One sound: t second, name in the book, g loudness, pan -1..1, far 0 (at the camera) .. 1 (the end of the field)
function put(t, name, g = 1, pan = 0, far = 0) {
  const e = book[name]; if (!e) throw Error('no sound ' + name)
  let k = Math.floor(rnd() * e.files.length); if (k === last[name] && e.files.length > 1) k = (k + 1) % e.files.length; last[name] = k
  const x = clip(e.files[k]), rate = 1 + (rnd() - 0.5) * 2 * (e.vary ?? 0.03), gain = g * e.gain * (1 + (rnd() - 0.5) * 0.16), l = Math.cos((pan + 1) * Math.PI / 4) * 1.414, r = Math.sin((pan + 1) * Math.PI / 4) * 1.414
  const p = 1 - Math.exp(-2 * Math.PI * (18000 * (1 - far) ** 2 + 900) / R), send = (e.send ?? 0.25) * (0.5 + far), a = Math.round((t - (e.lead ?? 0.005)) * R), n = Math.min(Math.floor(x.length / rate) - 1, e.max ? e.max * R : 1e9), out = Math.min(n, 0.03 * R); let y = 0
  for (let i = Math.max(0, -a); i < n && a + i < N; i++) { const u = i * rate, j = u | 0; let v = x[j] + (x[j + 1] - x[j]) * (u - j); y += (v - y) * p; v = y * gain * Math.min(1, (n - i) / out); dry[0][a + i] += v * l; dry[1][a + i] += v * r; wet[0][a + i] += v * l * send; wet[1][a + i] += v * r * send }
}
const GUN = { rifle: 'rifle', leader: 'suppressed', scout: 'suppressed', gunner: 'gun', marksman: 'dmr' }, tally = {}
// Far guns sound late and dull: 45 to 110 m away, 340 m a second
const answer = (t, pan) => { const m = 45 + rnd() * 65; put(t + m / 340, 'far', 0.8 + rnd() * 0.4, Math.max(-1, Math.min(1, -pan + (rnd() - 0.5))), 0.35) }
const DO = {
  fire: (t, g, p, f, w) => { const k = book.roles?.[w.role] || GUN[w.role] || 'rifle'; put(t, k, g, p, f); g > 0.6 && put(t + 0.02, 'cycle', g, p, f) },
  dmr: (t, g, p, f) => put(t, 'dmr', g, p, f), pistol: (t, g, p, f) => put(t, 'pistol', g, p, f), burst: (t, g, p, f) => { put(t, 'burst', Math.max(0.8, g), p * 0.5, f), put(t + 0.45, 'debris', Math.max(0.8, g), p * 0.5, f) }, launch: (t, g, p, f) => put(t, 'launch', g, p * 0.6, f),
  snap: (t, g, p) => { put(t, 'snap', g, p); answer(t, p) }, dirt: (t, g, p, f) => put(t, 'dirt', g, p, f), hit: (t, g, p, f) => put(t, 'hit', g, p, f),
  step: (t, g, p, f) => put(t, 'step', g, p, f), fall: (t, g, p, f) => put(t - 0.05, 'fall', g, p, f), gundrop: (t, g, p, f) => put(t, 'gundrop', g, p, f), pin: (t, g, p, f) => put(t, 'pin', g, p, f), throw: (t, g, p, f) => put(t - 0.1, 'cloth', g * 1.4, p, f), bounce: (t, g, p, f) => { for (const [d, k] of [[0, 1], [0.23, 0.5], [0.36, 0.25]]) put(t + d, 'hit', g * k * 0.7, p, f) },
  draw: (t, g, p, f) => { put(t, 'cloth', g, p, f), put(t + 0.32, 'grab', g, p, f) }, slide: (t, g, p, f) => { put(t, 'cloth', g * 1.6, p, f), put(t + 0.04, 'fall', g * 0.5, p, f) },
  grab: (t, g, p, f) => put(t, 'grab', g, p, f), out: (t, g, p, f) => put(t, 'magout', g, p, f), in: (t, g, p, f) => put(t - 0.02, 'magin', g, p, f), bolt: (t, g, p, f) => put(t, 'bolt', g, p, f), stow: (t, g, p, f) => put(t - 0.08, 'cloth', g * 0.8, p, f), fresh: (t, g, p, f) => put(t - 0.08, 'cloth', g * 0.8, p, f),
}
const first = {}; for (const [t, , , , w = {}] of marks) first[w.scene] = Math.min(first[w.scene] ?? 1e9, t)
for (const [t, e, was, p, w = {}] of marks) {
  if (w.scene && e.startsWith('hold') && t - first[w.scene] < 0.05) continue // how he stands when the picture opens is not a sound
  // A near picture is louder than a wide one
  const g = w.scene ? Math.max(0.5, Math.min(1, 1.08 - (w.span || 2) * 0.06)) * (was < 1 ? 1 : was) : was
  // How far: the men at the back of a wide picture are further than those in front
  const f = Math.max(0, Math.min(0.85, ((w.span || 2) - 2) / 20 - (w.d || 0) / 60 + (w.team ? 0.18 : 0))); tally[e] = (tally[e] || 0) + 1
  if (DO[e]) DO[e](t, g, p, f, w)
  else if (e.startsWith('post')) { put(t, 'cloth', g, p, f); e === 'post kneel' ? put(t + 0.70, 'step', g * 1.2, p, f) : e === 'post down' && put(t + 1.24, 'fall', g * 0.45, p, f) } else if (e.startsWith('hold')) put(t + 0.12, 'grab', g * 0.6, p, f)
}
// The field: a slap from the wood edge, one from the slope, then the open air that keeps rolling and gets duller
function field(x, s) {
  const y = new Float32Array(N), D = [[0.093, 0.20], [0.171, 0.16], [0.262, 0.17], [0.389, 0.11], [0.538, 0.08]].map(([d, k]) => [Math.round((d + s * 0.011) * R), k]); let a = 0
  for (const [d, k] of D) { a = 0; const q = 1 - Math.exp(-2 * Math.PI * (4200 - d / R * 5200) / R); for (let i = d; i < N; i++) a += (x[i - d] - a) * q, y[i] += a * k }
  const lines = [0.0713, 0.0897, 0.1091, 0.1327].map((d) => ({ b: new Float32Array(Math.round((d + s * 0.0037) * R)), i: 0, a: 0 }))
  for (let i = 0; i < N; i++) { const v = lines.map((L) => L.b[L.i]), m = (v[0] + v[1] + v[2] + v[3]) / 2; let z = 0; lines.forEach((L, k) => { const w = (v[k] - m) * 0.80; L.a += (w - L.a) * 0.22; L.b[L.i] = L.a + y[i] * 0.5; L.i = (L.i + 1) % L.b.length; z += v[k] }); y[i] += z * 0.22 }
  return y
}
const w = wet.map((x, s) => field(x, s)), out = dry.map((x, c) => x.map((v, i) => v + w[c][i] * (book.echo ?? 1)))
if (book.air) { const x = clip(book.air.file), n = x.length, X = Math.round(0.8 * R); for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) { const j = (i + c * 1.7 * R | 0) % (n - X), v = j < X ? x[j] * Math.sqrt(j / X) + x[n - X + j] * Math.sqrt(1 - j / X) : x[j]; out[c][i] += v * book.air.gain } }
// The limiter looks 2 ms ahead, lets go within 90 ms, then a soft roof
{ const A = Math.round(0.002 * R), roof = 0.89, hold = new Float32Array(N + A); let g = 1; const need = new Float32Array(N); for (let i = 0; i < N; i++) need[i] = Math.min(1, roof / Math.max(1e-9, Math.abs(out[0][i]), Math.abs(out[1][i])))
  const q = []; for (let i = N - 1; i >= 0; i--) { while (q.length && need[q.at(-1)] >= need[i]) q.pop(); q.push(i); while (q[0] > i + A) q.shift(); hold[i] = need[q[0]] }
  const up = 1 - Math.exp(-1 / (0.09 * R)), down = 1 - Math.exp(-1 / (0.0004 * R)); let low = 1; for (let i = 0; i < N; i++) { g += (hold[i] - g) * (hold[i] < g ? down : up); low = Math.min(low, g); for (const c of out) c[i] = Math.max(-0.97, Math.min(0.97, c[i] * g)) } console.log('limiter: at most', (20 * Math.log10(low)).toFixed(1), 'dB') }
const b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0), b.writeUInt32LE(36 + N * 4, 4), b.write('WAVEfmt ', 8), b.writeUInt32LE(16, 16), b.writeUInt16LE(1, 20), b.writeUInt16LE(2, 22), b.writeUInt32LE(R, 24), b.writeUInt32LE(R * 4, 28), b.writeUInt16LE(4, 32), b.writeUInt16LE(16, 34), b.write('data', 36), b.writeUInt32LE(N * 4, 40)
for (let i = 0; i < N; i++) b.writeInt16LE(Math.round(out[0][i] * 32767), 44 + i * 4), b.writeInt16LE(Math.round(out[1][i] * 32767), 46 + i * 4)
const wav = at(o.wav || `out/look/mix${process.pid}.wav`); fs.writeFileSync(wav, b); console.log(marks.length, 'events', JSON.stringify(tally))
if (!o.wav) { const mp4 = at(`shots/eras/${tag}.mp4`), tmp = at(`shots/eras/${tag}-mix${process.pid}.mp4`); run(['-y', '-i', mp4, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', tmp]); fs.renameSync(tmp, mp4); fs.rmSync(wav); console.log(mp4) }
