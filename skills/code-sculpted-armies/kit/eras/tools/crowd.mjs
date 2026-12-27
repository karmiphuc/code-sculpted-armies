// One check, all scenes, every core: the scenes are dealt out by how much there is to play, one process for each core, and what they say is added up.
// node eras/tools/crowd.mjs touch step=0.1        the same for weight, body and "hands whole". With scenes= it is passed on as it is
// It ends with an error when one of them does, when one says nothing, or when they did not end with the same sentence: silence is no answer
import { scenes } from './scenes.mjs'
import { spawn } from 'node:child_process'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const [tool, ...args] = process.argv.slice(2), file = path.join(path.dirname(fileURLToPath(import.meta.url)), `${tool}.mjs`), cores = Math.max(1, Math.min(8, +(process.env.CORES || os.availableParallelism())))
const run = (more) => new Promise((ok) => { let t = ''; const p = spawn(process.execPath, [file, ...args, ...more], { env: process.env }); p.stdout.on('data', (d) => (t += d)), p.stderr.on('data', (d) => (t += d)), p.on('close', (code) => ok({ code, t: t.trim() })) })
const work = ([, s]) => ((s.men?.length || 4) + (s.crews?.length || (s.crew ? 1 : 0)) * 4) * ((s.from || 0) + (s.secs || 5)), hands = Array.from({ length: args.some((a) => a.startsWith('scenes=')) ? 1 : cores }, () => ({ names: [], sum: 0 }))
if (hands.length > 1) for (const q of Object.entries(scenes).sort((a, b) => work(b) - work(a))) { const h = hands.reduce((a, b) => (b.sum < a.sum ? b : a)); h.names.push(q[0]), (h.sum += work(q)) }
const dealt = hands.filter((h) => h.names.length || hands.length === 1), said = await Promise.all(dealt.map((h) => run(h.names.length ? [`scenes=${h.names.join(',')}`] : [])))
const last = said.map((r) => (r.t.split('\n').at(-1) || '').replace(/ men in [\w, ]+?, (\d+ lose)/, ' men in all scenes, $1')), same = last.every((l) => l && l.replace(/\d+/g, '#') === last[0].replace(/\d+/g, '#')), bad = said.some((r) => r.code !== 0)
for (const r of said) { const L = r.t.split('\n').slice(0, -1).filter((l) => l.trim() && (bad ? !/: clean$/.test(l) : true)); L.length && console.log(L.join('\n')) }
if (bad) for (const [i, r] of said.entries()) r.code !== 0 && console.log(last[i] || `one of ${dealt.length} broke down without a word`)
else if (!same) console.log('they do not say the same:\n' + last.join('\n'))
else { const N = last.map((l) => l.match(/\d+/g).map(Number)); let i = 0; console.log(last[0].replace(/\d+/g, () => N.reduce((s, n) => s + n[i], 0) + (i++, 0))) }
process.exitCode = bad || !same ? 1 : 0
