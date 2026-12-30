// Would we notice? Faults a careless author could make, planted one at a time in three test objects with their crews (faults/: exploder, pump, dynamo), and asked of ready.mjs exactly as film.mjs asks.
// node eras/tools/faults.mjs [only=hover,look] [show=1]     ends with an error when a fault passes that a person would see, or when the good scene is refused; about two minutes
// An outside tester planted the first thirty without knowing the checks: eleven passed, six of them plain to see. contract.mjs spoil plants its faults in the mortar and the howitzer.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { bundle } from './bundle.mjs'
import { root } from '../../tools/core.mjs'
const o = Object.fromEntries(process.argv.slice(2).map((a) => a.split('='))), src = path.resolve(root, bundle()), work = fs.mkdtempSync(path.join(os.tmpdir(), 'faults-')), objects = Object.fromEntries(['exploder', 'pump', 'dynamo'].map((n) => [n, fs.readFileSync(path.resolve(root, `eras/tools/faults/${n}.js`), 'utf8')]))
const scene = (name, props = [], men = [], view = {}) => ({ [name]: { ...{ exploder: { from: 0.4, secs: 6, pitch: 0.3, span: 0.95, up: 0.5, still: [0, 0], js: 'rsLook="mix"', word: 'the exploder', crew: ['rfExploder', 0, 0, 0], props, men }, pump: { from: 0.2, secs: 7.6, pitch: 0.36, span: 2.1, up: 0.62, still: [0, 0], js: 'rsLook="mix"', word: 'the pump', crew: ['rfPump', 0, 0, -60], props, men }, dynamo: { from: 0.4, secs: 8.4, pitch: 0.36, span: 2.1, up: 0.62, still: [0.1, 0], js: 'rsLook="mix"', word: 'the charging bench', crew: ['rfDynamo', 0, 0, -60], props, men } }[name], ...view } })
const CM = 0.00655, man = (x, z, faces, plan) => [0, x * CM, z * CM, faces, { plan, role: 'rifle' }], KNEEL = '[0,"post","kneel"],[0,"hold","low"],[20,"end"]'
const L = 'rfMark(p, "barL", [9, T.bar, 0], { bar: [-1, 0, 0], from: [0, 0.5, -1], r: 1.6 })', R = 'rfMark(p, "barR", [-9, T.bar, 0], { bar: [1, 0, 0], from: [0, 0.5, -1], r: 1.6 })', BAR = 'p.tube([[-16, T.bar, 0], [16, T.bar, 0]], 1.6,', HEAD = 'const n = p.far ? 6 : 10, T = rfExploderAt;', RIGHT = '[0.02, "right", "blast"],'
const HL = '[0.5, 8, "barL", 9], [0.8, 8, "barL"], [6, 8, "barL"]', HR = '[0.5, 8, "barR", 9], [0.8, 8, "barR"], [6, 8, "barR"]', NAMES = 'left: "barL", right: "barR", works: [1.0, 5.0],', all = (y) => [[HEAD, `${HEAD} p.at(0, ${y}, 0, 0, 0, 0, () => {`], [R + ';', R + '; });']]
const swap = [['grips: { barL: { hand: "L" }, barR: { hand: "R" } }', 'grips: { barL: { hand: "R" }, barR: { hand: "L" } }'], [NAMES, NAMES.replace('barL', 'barX').replace('barR', 'barL').replace('barX', 'barR')], [HL, HL.replaceAll('barL', 'barX')], [HR, HR.replaceAll('barR', 'barL')], [HL.replaceAll('barL', 'barX'), HL.replaceAll('barL', 'barR')]]
const free = (x) => `[0.5, 2, [${x}, 78, 30], [${-Math.sign(x)}, 0, 0], [0, 0.3, 1]], [6, 2, [${x}, 78, 30], [${-Math.sign(x)}, 0, 0], [0, 0.3, 1]]`
const PULL = (ahead, haul = 'haul') => ({ crew: undefined, props: [], secs: 4, span: 2.4, men: [[0, 0, 0, 30, { plan: haul, role: 'bearer' }], [0, 0, 0, 30, { plan: 'dragged', role: 'wounded', ride: { on: 0, ahead, y: 0 } }]] })
const PAIR = (ahead) => ({ crew: undefined, props: [], secs: 4, span: 2.4, men: [[0, 0.29, 0, 0, { plan: 'towR', role: 'bearer' }], [0, -0.29, 0, 0, { plan: 'towL', role: 'bearer' }], [0, 0, 0, 0, { plan: 'towed', role: 'wounded', ride: { on: 0, with: 1, ahead, aside: -44.3, turn: Math.PI, y: 0 } }]] })
const BAGS = ['rfBags', -170 * CM, 64 * CM, 0], RESTS = '[0,"hold","hug"],[0.05,"post","hide"],[0.9,"hold","aim"],[0.9,"post","rest"],[20,"end"]'
const ROOM = ['rfGabion', -170 * CM, 70 * CM, 0]
const RIM = ['rfGabion', -132 * CM, 124 * CM, 180], SHOTS = RESTS.replace('[20,', '[2.4,"fire"],[3.2,"fire"],[4,"fire"],[20,')
const LIE = '[0,"hold","low"],[0.1,"post","kneel"],[1.1,"hold","crawl"],[1.2,"post","down"],[20,"end"]', lies = (leg) => ({ js: `for (const n of ["down", "downDrawn", "downClose"]) rfMoves[n] = [...rfGoesDown, [1.36, { ...rfLainAt(27), ...rfLimb("r", { hy: 13.8, hz: 27, hp: 1.55, hw: -0.12 }, ${leg}) }]]`, men: [man(-170, 40, 0, LIE)] })
// name: [what a person sees, changes in the object [[from, to]...], { props, men, js }]. seen: false = it looks right, or nearly: it may pass
const FAULTS = {
  'hand 5 cm above the grip': [[[R, R.replace('T.bar, 0]', 'T.bar + 5, 0]')]]],
  'hand 1.9 cm beside the grip': [[[R, R.replace('T.bar, 0]', 'T.bar + 1.6, 1.0]')]]],
  'hand past the end of the bar': [[[R, R.replace('[-9,', '[-18.5,')]]],
  'fist round the joint of bar and shaft': [[[L, L.replace('[9,', '[2.5,')]]],
  'both fists in one place': [[[L, L.replace('[9,', '[3,')], [R, R.replace('[-9,', '[-3,')]]],
  'thumb across the bar': [[[R, R.replace('bar: [1, 0, 0]', 'bar: [0, 1, 0]')]]],
  'thumb outward, an underhand grip': [[[R, R.replace('bar: [1, 0, 0]', 'bar: [-1, 0, 0]')]], { seen: false }],
  'arm comes from the front': [[[R, R.replace('from: [0, 0.5, -1]', 'from: [0, -0.3, 1]')]]],
  'bar thicker than said': [[[BAR, BAR.replace('1.6,', '4.5,')]]],
  'bar too short for two fists': [[[BAR, BAR.replace('-16', '-7').replace('16,', '7,')]]],
  'the grip hangs on the part that stands still': [[['    rfMark(p, "barL"', '    p.on(0), rfMark(p, "barL"']]],
  'hands never named, working in the air': [[[NAMES, ''], [HL, free(14)], [HR, free(-14)]]],
  'hands said to be free, working in the air': [[[NAMES, 'left: "free", right: "free",'], [HL, free(14)], [HR, free(-14)]]],
  'no grips named at all, hands working in the air': [[['grips: { barL: { hand: "L" }, barR: { hand: "R" } }', 'grips: "none"'], [L + ', ' + R + ';', ''], [NAMES, 'left: "free", right: "free",'], [HL, free(14)], [HR, free(-14)]]],
  'hands 6 cm before the grip': [[[' works: [1.0, 5.0],', ''], [HL, '[0.5, 8, "barL", 9], [0.8, 8, "barL", 6], [6, 8, "barL", 6]'], [HR, '[0.5, 8, "barR", 9], [0.8, 8, "barR", 6], [6, 8, "barR", 6]']]],
  'open hands on the bar': [[['hands: ["grip", "grip"]', 'hands: ["loose", "loose"]']]],
  'left and right hand changed, arms crossed': [swap],
  'the same, and the bar does not move': [[...swap, ['down: 6 }', 'down: 0.5 }']]],
  'looks away from his work': [[[RIGHT, RIGHT + ' [0.3, "look", 1.4],']]],
  'faces away from the thing': [[['faces: 0,', 'faces: 180,']]],
  'bows into the bar': [[[RIGHT, RIGHT + ' [0.5, "post", "exBow"],'], ['    rfPlans.exploderFire', '    rfMoves.exBow = () => [[0.4, { hp: 0.9, sp: 1.0, np: 0.5 }], [5, { hp: 0.9 }]];\n    rfPlans.exploderFire']]],
  'his feet crossed, leg through leg': [[[RIGHT, RIGHT + ' [0.5, "post", "exLegs"],'], ['    rfPlans.exploderFire', '    rfMoves.exLegs = () => [[0.3, { lx: -9 }], [5, { lx: -9 }]];\n    rfPlans.exploderFire']]],
  'his boot slides over the ground while he works': [[[RIGHT, RIGHT + ' [2.0, "post", "exSlide"],'], ['    rfPlans.exploderFire', '    rfMoves.exSlide = () => [[0.6, { lx: 14, lz: 13 }], [3, {}]];\n    rfPlans.exploderFire']]],
  'a pose with a number that is none': [[], { js: 'rfMoves.exNone=()=>[[0.3,{hy:0/0}]]', men: [man(-170, 60, 0, '[0,"hold","low"],[2,"post","exNone"],[20,"end"]')] }],
  'a man jumps 45 cm in no time': [[], { js: 'rfMoves.exJump=()=>[[0.01,{hy:84}],[0.012,{hx:32,hz:-32}],[0.25,{hx:0,hz:0}]]', men: [man(-170, 60, 0, '[0,"hold","low"],[2,"post","exJump"],[20,"end"]')] }],
  'he kneels, and an idle hand floats beside his leg': [[], { js: 'rfThighs.r=[-20,101,26]', men: [[0, -1.2, 0.4, 0, { plan: '[0,"post","kneel"],[20,"end"]', role: 'mortar' }]] }],
  'the feeder of the mortar kneels with his boot in his other calf': [[], { scene: 'mortar', js: 'rfMoves.giveKneel=rfMoves.kneel' }],
  'the rows of his plan are not in order': [[[RIGHT, '[0.3, "look", 0.1], ' + RIGHT]]],
  'the rows of a hand are not in order': [[[HL, '[0.8, 8, "barL"], [0.5, 8, "barL", 9], [6, 8, "barL"]']]],
  'he stands too far away to reach it': [[['at: [8, -34]', 'at: [8, -62]']]],
  'squats deeper': [[[RIGHT, RIGHT + ' [0.5, "post", "exLow"],'], ['    rfPlans.exploderFire', '    rfMoves.exLow = () => [[0.3, { hy: 34 }], [5, { hy: 34 }]];\n    rfPlans.exploderFire']], { seen: false }],
  'the thing hovers 30 cm': [[...all(30), ['bar: 64,', 'bar: 40,'], ['top: 36,', 'top: 14,']]],
  'the thing hovers 8 cm': [all(8)],
  'the thing sinks 12 cm': [all(-12)],
  'its studs hang beside it': [[['top: 36,', 'top: 20,']]],
  'the plunger goes through the box': [[['down: 6 }', 'down: 26 }']]],
  'the lever turns about the wrong place and leaves its pin': [[['knPut(B, 1, rfRot(a, 0, 0), T.piv, T.piv)', 'knPut(B, 1, rfRot(a, 0, 0), [0, 0, 0], [0, 0, 0])']], { scene: 'pump' }],
  'the rod leaves the lever that drives it': [[['B[2 * 12 + 7] = 10 * Math.sin(a)', 'B[2 * 12 + 7] = 120 * Math.sin(a)']], { scene: 'pump' }],
  'the rod stays in its hole and lets go of the lever': [[['p.tube([[0, 72, 0], [0, py, 0]], 1.0,', 'p.tube([[0, 30, 0], [0, 50, 0], [0, 72, 0], [0, 90, 0], [0, py, 0]], 1.0,'], ['B[2 * 12 + 7] = 10 * Math.sin(a)', 'B[2 * 12 + 7] = -60 * Math.abs(Math.sin(a))']], { scene: 'pump' }],
  'he kneels at a bar for a standing man': [[['rfPlans.pumpWork = [[0, "duty", "rfPump.pumper", [], []],', 'rfPlans.pumpWork = [[0, "duty", "rfPump.pumper", [], []], [0, "post", "kneel"],']], { scene: 'pump' }],
  'the lever jumps from one end to the other': [[['Math.sin((t - rfPumpAt.from) / rfPumpAt.every * knTau)', 'Math.sign(Math.sin((t - rfPumpAt.from) / rfPumpAt.every * knTau))']], { scene: 'pump' }],
  'seven strokes a second': [[['every: 1.6', 'every: 0.14']], { scene: 'pump' }],
  'the lever pumps while nobody holds it': [[['[0.5, 8, "barL", 9], [0.8, 8, "barL"]', '[2.8, 8, "barL", 9], [3.1, 8, "barL"]'], ['[0.5, 8, "barR", 9], [0.8, 8, "barR"]', '[2.8, 8, "barR", 9], [3.1, 8, "barR"]'], ['works: [1.0, 7.0]', 'works: [3.4, 7.0]']], { scene: 'pump' }],
  'the pail floats 14 cm above its board, just under the spout': [[['p.tube([[tx - 6, 0, 0], [tx - 6, 0.6, 0], [tx - 6, 24, 0]]', 'p.tube([[tx - 6, 14, 0], [tx - 6, 14.6, 0], [tx - 6, 38, 0]]']], { scene: 'pump' }],
  'a rifleman with his rifle in both hands is put at the bar': [[['at: [0, -82], faces: 0, role: "mortar"', 'at: [0, -82], faces: 0, role: "rifle"']], { scene: 'pump' }],
  'the marks hang on another part than the bar': [[['rfMark(p, "barL", [10, py, T.bar]', 'p.on(0), rfMark(p, "barL", [10, py, T.bar]']], { scene: 'pump' }],
  'the camera shows nobody': [[], { scene: 'pump', view: { span: 0.3 } }],
  'the battery is let go 10 cm above its cradle': [[['const way = [{ thing', 'const bay9 = rfAdd(T.cell, [0, 10, 0]), way = [{ thing'], ['[c - 0.35, bay, Y1, 1], [T.end + 2, bay, Y1, 1]', '[c - 0.35, bay9, Y1, 1], [T.end + 2, bay9, Y1, 1]']], { scene: 'dynamo' }],
  'the battery vanishes when it is set down': [[['down: c + 0.1', 'to: c + 0.1']], { scene: 'dynamo' }],
  'the battery sinks into the bench': [[['cell: [18, 90.3, 0]', 'cell: [18, 84, 0]']], { scene: 'dynamo' }],
  'a mortar bomb is drawn in his hands, the plan speaks of a battery': [[], { scene: 'dynamo', js: 'rfBrings=()=>null' }],
  'the crank whirls six times a second': [[['knTau * 0.8 *', 'knTau * 6 *']], { scene: 'dynamo' }],
  'his free hand is held out in the air': [[['[0.02, "right", "cellBring"],', '[0.02, "right", "cellBring"], [0.02, "hand", "hoverL"],'], ['rfStays.add("cellBring");', 'rfStays.add("cellBring"); L.hoverL = [rfFrom(0), [0.8, 2, [20, 118, 38], [0, 1, 0], [-0.5, 0, 0.8]], [T.end, 2, [20, 118, 38], [0, 1, 0], [-0.5, 0, 0.8]]]; rfStays.add("hoverL");']], { scene: 'dynamo' }],
  'the slung rifle goes through his pack': [[], { js: 'rfStowPack.mortar=-16' }],
  'a gun that hovers over the sandbags it should lie on': [[], { js: '{const at=rfBedAt;rfBedAt=(b,f)=>at(b,f)-4}', props: [BAGS], men: [man(-170, 0, 0, RESTS)] }],
  'his forearm goes through the gabion he leans over': [[], { js: 'rfArmIn=()=>-9', props: [ROOM], men: [man(-170, 0, 0, RESTS)] }],
  'he fires into the far rim of what his gun lies on': [[], { js: '{const c=rfClears;for(const n of ["rfBeds","rfBedsAgain"]){const old=eval(n);const f=(...q)=>{rfClears=()=>[0,99];try{return old(...q)}finally{rfClears=c}};n==="rfBeds"?rfBeds=f:rfBedsAgain=f}}', props: [RIM], men: [man(-170, 0, 0, SHOTS)] }],
  'a machine gun whose legs stand on air': [[], { js: '{const at=rfFeetAt;rfFeetAt=(...q)=>{const e=at(...q);return e&&[e[0],e[1]+5]}}', props: [ROOM], men: [[...man(-170, 0, 0, RESTS).slice(0, 4), { plan: RESTS, role: 'gunner' }]] }],
  'a man who leans on sandbags out of his reach': [[], { props: [[BAGS[0], BAGS[1], 125 * CM, 0]], men: [man(-170, 0, 0, RESTS)] }],
  'who pulls the wounded man has his fists beside the vest': [[], { view: PULL(121) }],
  'two pull him, and one of them has nothing in his hand': [[], { view: PAIR(-74) }],
  'he hauls, and the head of the wounded man is in his shin': [[], { view: PULL(92) }],
  'another man 22 cm away': [[], { men: [man(30, -34, 0, KNEEL)] }],
  'a man walks through': [[], { men: [man(-150, 10, 90, '[0,"go",1.0],[0,"hold","low"],[20,"end"]')] }],
  'another man\'s rifle in the thing': [[], { men: [man(4, 52, 180, KNEEL)] }],
  'another man\'s rifle in his back': [[], { men: [man(8, -92, 0, KNEEL)] }],
  'he lies with one leg out square to the side, like a frog': [[], lies('[30, 80, 0, 70, 20]')],
  'he lies, and his thigh is turned round in the hip': [[], lies('[10, 25, 80, 70, 20]')],
  'he lies, and his thigh is folded up behind his back': [[], lies('[-65, 15, 0, 40, 20]')],
  'a crate in the thing': [[], { props: [['rfCrates', 18 * CM, 8 * CM, 30]] }],
}
// Windows gives links only to an administrator or in developer mode: there it is a copy
const give = (from, to) => { try { fs.symlinkSync(from, to) } catch (e) { if (e.code !== 'EPERM') throw e; fs.copyFileSync(from, to) } }
const lay = (name, changes, js, from = 'exploder') => {
  let t = objects[from] || objects.exploder; for (const [a, b] of changes) { if (!t.includes(a)) throw Error(`${name}: the object has no "${a.slice(0, 60)}"`); t = t.replace(a, () => b) } if (js) t += `\n  ${js};\n`
  const dir = fs.mkdtempSync(path.join(work, 'src-')); for (const f of fs.readdirSync(src)) give(path.join(src, f), path.join(dir, f)); fs.writeFileSync(path.join(dir, '04zw9-exploder.js'), t); return dir
}
const ask = (dir, scenes, name) => new Promise((ok) => { let t = ''; const p = spawn(process.execPath, [path.resolve(root, 'eras/tools/ready.mjs'), name, ...(o.show ? [] : ['first=1'])], { cwd: root, env: { ...process.env, SRC: dir, SCENES: JSON.stringify(scenes) } }); p.stdout.on('data', (d) => (t += d)), p.stderr.on('data', (d) => (t += d)), p.on('close', (code) => ok({ code, t: t.trim() })) })
const only = o.only?.split(','), jobs = [['the good scene', [], { good: true }], ['the good scene with a man who lies down', [], { good: true, men: [man(-170, 40, 0, LIE)] }], ['the good scene with a gun laid on sandbags', [], { good: true, props: [BAGS], men: [man(-170, 0, 0, RESTS)] }], ['the good scene with a machine gun on its legs', [], { good: true, props: [ROOM], men: [[...man(-170, 0, 0, RESTS).slice(0, 4), { plan: RESTS, role: 'gunner' }]] }], ['the good scene with a wounded man who is pulled out', [], { good: true, view: PULL(112) }], ['the good scene with a wounded man whom two pull', [], { good: true, view: PAIR(-58.5) }], ['the good scene with the pump', [], { good: true, scene: 'pump' }], ['the good scene with the battery', [], { good: true, scene: 'dynamo' }], ...Object.entries(FAULTS).map(([n, [c, q = {}]]) => [n, c, q])].filter(([n]) => !only || only.some((k) => n.includes(k))), out = []
try {
  await Promise.all(Array.from({ length: +(o.at || 2) }, async () => { while (jobs.length) { const [n, c, q] = jobs.shift(), r = await ask(lay(n, c, q.js, q.scene), scene(q.scene in objects ? q.scene : 'exploder', q.props, q.men, q.view), q.scene || 'exploder'), crash = /^\s+at |Error\b|node:|is not defined|broke down/m.test(r.t), caught = r.code !== 0; out.push({ n, q, caught, crash, wrong: crash || (q.good ? caught : !caught && q.seen !== false) }); const s = crash ? 'BROKE  ' : q.good ? (caught ? 'REFUSED' : 'good   ') : caught ? 'caught ' : q.seen === false ? 'passes ' : 'MISSED '; console.log(s, n.padEnd(48), caught ? r.t.split('\n').find((l) => !/not ready|== |^\w+: \d+ (times|contracts)/.test(l))?.trim().slice(0, 110) || '' : q.seen === false ? '(looks right)' : ''); if (o.show) console.log(r.t) } }))
} finally { fs.rmSync(work, { recursive: true, force: true }) }
const F = out.filter((q) => !q.q.good), see = F.filter((q) => q.q.seen !== false), bad = out.filter((q) => q.wrong)
console.log(`${see.filter((q) => q.caught && !q.crash).length} of ${see.length} faults a person would see are caught${bad.length ? '; wrong: ' + bad.map((q) => q.n).join(', ') : ', the good scenes are ready'}`), process.exitCode = bad.length ? 1 : 0
