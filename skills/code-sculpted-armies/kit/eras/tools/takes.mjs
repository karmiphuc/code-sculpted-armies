// One round with the local sound model: at most 6 takes that are still missing, inside one turn at the shared lock (it lapses after 8 minutes, so everything is ended after 7.5)
//   node eras/tools/takes.mjs [take ...]      reads eras/sounds/prompts.json, writes out/sfx/raw. Exit 0: all takes are there, 3: call it again for the next round
// Local engine only: nothing leaves this PC. If you stop it from outside, look for a python left over: it keeps 15 GB of the card
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { screen } from '../../tools/gate.mjs'
const want = process.argv.slice(2), raw = path.resolve('out/sfx/raw'); fs.mkdirSync(raw, { recursive: true })
const all = JSON.parse(fs.readFileSync('eras/sounds/prompts.json', 'utf8')).filter((j) => !want.length || want.includes(j.take)).map((j) => ({ kind: 'sfx', text: j.text, seconds: j.seconds, seed: j.seed, out: path.join(raw, j.take + '.wav') })), left = () => all.filter((j) => !fs.existsSync(j.out))
if (!left().length) process.exit(0)
await screen()
const now = left().slice(0, 6), list = path.resolve('out/sfx/round.json'); fs.writeFileSync(list, JSON.stringify(now)); console.log('\nround', new Date().toLocaleTimeString(), now.map((j) => path.basename(j.out)).join(' '))
// SFX_BATCH: your own command for a text-to-sound model. It gets the list as its last word: [{ text, seconds, seed, out }], and writes each `out` as a wav file
if (!process.env.SFX_BATCH) { console.error('Set SFX_BATCH to the command that runs your sound model'); process.exit(1) }
const c = spawn(`${process.env.SFX_BATCH} "${list}"`, { stdio: 'inherit', shell: true })
const end = setTimeout(() => { console.log('\nout of time'); spawnSync('taskkill', ['/PID', String(c.pid), '/T', '/F']) }, 7.5 * 60e3)
c.on('close', (k) => { clearTimeout(end); console.log('\nend', k, new Date().toLocaleTimeString(), 'left', left().length); process.exit(left().length ? 3 : 0) })
