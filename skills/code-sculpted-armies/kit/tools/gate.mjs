// One Chrome at a time for all tools of this kit together, in every copy, and low priority for every tool.
// Why: several browsers drawing at once can bring down the graphics driver of a PC.
// tools/lab.mjs and tools/look/pace.mjs wait here before they open Chrome. Do not go around it. Close Chrome as soon as you have your picture.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
// The lock is a small file with the number of the process that has the screen. It is renewed while that process lives, so a lock
// that is old, broken or of a dead process may be taken over. Each lock has a mark of its own: nobody removes the lock of another.
const user = process.getuid ? '-' + process.getuid() : ''
const dir = path.join(os.tmpdir(), 'crownvale-gate' + user), HOLD = 8 * 60e3, GIVEUP = 20 * 60e3
const mark = process.pid + '-' + Math.random().toString(36).slice(2)
let held = 0, file = null, beat = null
try { os.setPriority(0, os.constants.priority.PRIORITY_BELOW_NORMAL) } catch {}
const alive = (pid) => { try { process.kill(pid, 0); return true } catch (e) { return e.code === 'EPERM' } }
const read = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return null } }
const text = () => JSON.stringify({ pid: process.pid, at: Date.now(), mark, cmd: process.argv.slice(1).join(' ').slice(-160) })
const drop = () => {
  if (!file) return
  clearInterval(beat); if (read(file)?.mark === mark) try { fs.unlinkSync(file) } catch {}
  file = null; delete process.env.CROWNVALE_GATE
}
process.on('exit', drop)
for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => { drop(); process.exit(1) })
// A lock that cannot be read is being written this moment, or its writer died
function stale(f, who) {
  if (who) return !alive(who.pid) || Date.now() - who.at > HOLD
  try { return Date.now() - fs.statSync(f).mtimeMs > 5000 } catch { return false }
}
// Moves the lock away first and looks again: if a new one came in between, it is put back
function clear(f, who) {
  const away = f + '.' + mark
  try { fs.renameSync(f, away) } catch { return }
  const got = read(away)
  if (got && (got.pid !== who?.pid || got.at !== who?.at)) try { fs.linkSync(away, f) } catch {}
  try { fs.unlinkSync(away) } catch {}
}
// Returns a function that gives the screen back. A process that already has it, or was started by one that has it, passes at once.
export async function screen() {
  if (held > 0 || +process.env.CROWNVALE_GATE && alive(+process.env.CROWNVALE_GATE)) { held++; return () => { held-- } }
  fs.mkdirSync(dir, { recursive: true })
  const f = path.join(dir, 'screen'), t0 = Date.now(); let said = 0
  for (;;) {
    try { fs.writeFileSync(f, text(), { flag: 'wx' }); break } catch (e) { if (e.code !== 'EEXIST' && e.code !== 'EPERM') throw e }
    const who = read(f)
    if (stale(f, who)) { clear(f, who); continue }
    if (Date.now() - t0 > GIVEUP) throw new Error('gate: the screen was busy for 20 minutes, held by ' + JSON.stringify(who))
    if (Date.now() - said > 20e3) said = Date.now(), console.error('gate: waiting for the screen' + (who ? `, held by ${who.cmd}` : ''))
    await new Promise((r) => setTimeout(r, 400 + Math.random() * 400))
  }
  file = f, held = 1, process.env.CROWNVALE_GATE = String(process.pid)
  beat = setInterval(() => { if (read(f)?.mark === mark) try { fs.writeFileSync(f, text()) } catch {} }, 30e3); beat.unref()
  let given = false
  return () => { if (given) return; given = true; if (--held <= 0) held = 0, drop() }
}
