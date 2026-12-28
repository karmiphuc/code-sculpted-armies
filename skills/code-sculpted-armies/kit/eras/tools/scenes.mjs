// The scenes of the films (film.mjs). Each: seconds, camera, and men: [start in the plan, place to the side, place ahead, turn, more]
// more: { plan: a name in rfPlans, or a list written out as text; role; team; cover: "rfBags" | "rfWall" | "rfLog", at: second of his plan at which his place is measured, ahead: cm from him to it; far: cm his grenade flies }
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const run = '...rfRun', stand = '...rfStand', low = '[0,"war",1],[0,"hold","low"]'
const M = (lag, side, on, turn, plan, more = {}) => [lag, side, on, turn, { plan, ...more }]
// The fight. Blue comes from the left, red lies on the right. u: along the way they go, v: to their right; both in tiles from the middle
const A = 62 * Math.PI / 180, uv = (u, v) => [v * Math.cos(A) + u * Math.sin(A), -v * Math.sin(A) + u * Math.cos(A)]
const blue = (lag, u, v, plan, more) => M(lag, ...uv(u, v), 62, plan, { team: 0, ...more }), red = (lag, u, v, plan, more) => M(lag, ...uv(u, v), 242, plan, { team: 1, role: 'rifle', ...more })
const shots = (...t) => t.map((x) => `[${x},"fire"]`).join(), dmr = shots
const RUN = '[0,"go",2.5],[0,"low",0.6],[0,"hold","port"]', DOWN = (t, s) => `[${t},"hold","hug"],[${t},"post","hide"]${s ? `,[${t - 0.15},"snap"],[${t - 0.1},"jolt",${s}]` : ''}`, UP = (t) => `[${t},"hold","low"],[${t + 0.1},"post","over"],[${t + 0.35},"hold","aim"]`
// What the fight has left on the field: [thing, to the side, ahead, turn], tiles from the middle
const field = [['rfCraterBig', 2.75, -3.9, 0], ['rfCrater', -3.4, 3.8, 100], ['rfCrater', 5.0, -3.2, 40], ['rfCraterSmall', 0.9, -1.9, 70], ['rfCraterSmall', -4.6, 1.2, 150], ['rfCraterSmall', 0.35, 0.1, 20], ['rfHedgehog', 1.7, 0.35, 20], ['rfHedgehog', -0.27, 4.73, 75], ['rfHedgehog', 3.05, 0.8, 130], ['rfCrates', -1.75, -3.85, 30], ['rfBrass', 5.0, -1.5, 0], ['rfTrodden', -2.6, 0.2, 62], ['rfTrodden', 4.9, 1.2, 20], ['rfPath', -3.0, -1.6, 62], ['rfPath', 3.6, 1.6, 62]]
// Men who wait do not all stand alike: how each of the row holds his rifle, and where he looks
const idle = [['low',0.35],['port',-0.3],['low',-0.45],['low',0.15],['low',0.5],['low',-0.1]], waits = (i, role) => `[0,"hold","${role === 'gunner' ? 'low' : idle[i][0]}"],[0,"look",${idle[i][1]}],[30,"end"]`
// A place beside a gun: x and z in its own cm, the gun at [side, ahead] and turned by turn; cm in tiles as the men are measured (rfPlayer's k)
const CM = 0.00655, by = (gun, x, z) => { const a = gun[2] * Math.PI / 180, s = Math.sin(a), c = Math.cos(a); return [gun[0] + (x * c + z * s) * CM, gun[1] + (z * c - x * s) * CM] }
const at = (gun, x, z, turn, plan, more = {}) => M(more.lag || 0, ...by(gun, x, z), gun[2] + turn, plan, more)
// Hands on the rim of a hatch, y cm over his soles
const rim = (y) => [1, -1].map((k) => [[k * 28, y + 3.4, 9], [-k, 0, 0.3], [k * 0.1, 0, 1]])
const big = [0.35, -0.35, 112]
export const scenes = {
  near: { secs: 27.8, pitch: 0.24, span: 1.74, up: 0.60, follow: 1, men: [[0, 0, 0, 58]], word: 'close' },
  game: { secs: 25, pitch: 0.765, span: 6.4, up: 0.3, follow: 0, men: [[0, -2.43, -3.78, 62], [1.1, -0.55, -3.69, 62], [0.5, 0.58, -3.99, 62], [1.7, 2.46, -3.9, 62]], word: 'game camera' },
  // the change of the magazine from both sides, close
  reload: { near: 56, from: 11.6, secs: 5.4, pitch: 0.24, span: 1.74, up: 0.42, follow: 1, other: 2.4, js: 'rsLook=1', men: [[0, 0, 0, 58]], word: 'close' },
  // machine gunner, radio man, leader
  roles: { from: 1.5, secs: 20, pitch: 0.46, span: 3.0, up: 0.5, follow: 0, quick: 6, js: 'rsLook="mix";rsRoleOf=(s)=>["gunner","radio","leader"][(s-7)/4]', men: [[0, -1.5, -2.6, 40], [0, 0, -2.6, 40], [0, 1.4, -2.6, 40]], word: 'roles' },
  // the three outlines of the modern rifleman, side by side (Gate 1)
  looks: { secs: 27.8, pitch: 0.46, span: 2.7, up: 0.5, follow: 0, quick: 6, js: 'rsLook=(seed)=>(seed-3)/4', men: [[0, -1.25, -2.6, 40], [0, 0, -2.6, 40], [0, 1.25, -2.6, 40]], word: 'three outlines' },
  // a section of nine, all three outlines mixed by chance
  squad: { secs: 27.4, pitch: 0.765, span: 7.8, up: 0.3, follow: 0, quick: 3, js: 'rsLook="mix";rsRoleOf=(s)=>rsSection[(s-7)/4]', men: [[0, -3.45, -8.12, 62], [0.5, 0.16, -7.92, 55], [0.2, 2.67, -7.88, 70], [0.4, -2.87, -5.62, 66], [0.1, 1.25, -4.63, 50], [0.6, 3.4, -5.67, 60], [0.2, -4.65, -2.46, 74], [0.6, -0.54, -4.29, 64], [0.3, 3.11, -3.62, 57]], word: 'game camera' },

  // the kit, near, seven men in a row: front, then back
  kitback: { secs: 3, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix"', word: 'the kit from behind', men: ['leader', 'rifle', 'gunner', 'marksman', 'radio', 'rifle'].map((role, i) => M(0, (i - 2.5) * 0.44, 0, 180 + (i - 3) * 3 + 28 + [6, -9, 0, 11, -5, 8][i], waits(i, role), { role })) },
  // one pair of men in every print: MultiCam, digital flora, arid, snow, plain green, old woodland (rsField)
  print1: { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix";rsField.value=[0,1,1,0,0,0,0,0,0]', word: 'print 1', men: ['rifle', 'gunner'].map((role, i) => M(0, (i - 0.5) * 0.44, 0, (i - 1) * 3 + 28, '[0,"hold","low"],[30,"end"]', { role })) },
  print2: { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix";rsField.value=[0,2,2,0,0,0,0,0,0]', word: 'print 2', men: ['rifle', 'gunner'].map((role, i) => M(0, (i - 0.5) * 0.44, 0, (i - 1) * 3 + 28, '[0,"hold","low"],[30,"end"]', { role })) },
  print3: { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix";rsField.value=[0,3,3,0,0,0,0,0,0]', word: 'print 3', men: ['rifle', 'gunner'].map((role, i) => M(0, (i - 0.5) * 0.44, 0, (i - 1) * 3 + 28, '[0,"hold","low"],[30,"end"]', { role })) },
  print4: { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix";rsField.value=[0,4,4,0,0,0,0,0,0]', word: 'print 4', men: ['rifle', 'gunner'].map((role, i) => M(0, (i - 0.5) * 0.44, 0, (i - 1) * 3 + 28, '[0,"hold","low"],[30,"end"]', { role })) },
  print5: { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix";rsField.value=[0,5,5,0,0,0,0,0,0]', word: 'print 5', men: ['rifle', 'gunner'].map((role, i) => M(0, (i - 0.5) * 0.44, 0, (i - 1) * 3 + 28, '[0,"hold","low"],[30,"end"]', { role })) },
  kit2: { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix"', word: 'the kit: medic, grenadier, drone pilot, rocket man', men: ['medic', 'grenadier', 'drone', 'rocket', 'rifle', 'rifle'].map((role, i) => M(0, (i - 2.5) * 0.44, 0, (i - 3) * 3 + 28 + [6, -9, 0, 11, -5, 8][i], waits(i, role), { role })) },
  kit2back: { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix"', word: 'the same from behind', men: ['medic', 'grenadier', 'drone', 'rocket', 'rifle', 'rifle'].map((role, i) => M(0, (i - 2.5) * 0.44, 0, 180 + (i - 3) * 3 + 28 + [6, -9, 0, 11, -5, 8][i], waits(i, role), { role })) },
  kit: { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix"', word: 'the kit', men: ['leader', 'rifle', 'gunner', 'marksman', 'radio', 'rifle'].map((role, i) => M(0, (i - 2.5) * 0.44, 0, (i - 3) * 3 + 28 + [6, -9, 0, 11, -5, 8][i], waits(i, role), { role })) },

  // Other armies: the section of the east, irregulars, hired men; front and back
  ...Object.fromEntries([['east', 1], ['rebel', 5], ['hired', 2]].flatMap(([army, print]) => [0, 180].flatMap((turn) => [['leader', 'rifle', 'gunner', 'marksman', 'rocket', 'rifle'], ['medic', 'rifle', 'rifle', 'rifle', 'rifle', 'grenadier']].map((roles, n) => [army + (n ? 2 : '') + (turn ? 'back' : ''), { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix"', word: army, armies: [army], prints: [print, print], men: roles.map((role, i) => M(0, (i - 2.5) * 0.44, 0, turn + (i - 3) * 3 + 28 + [6, -9, 0, 11, -5, 8][i], waits(i, role), { role })) }])))),
  // Those who carry no rifle for a living: officer, tank crew, aircrew, the man with the shell, the mortar man, the sapper; the same in the east
  ...Object.fromEntries(['west', 'east'].flatMap((army) => [0, 180].map((turn) => ['crew' + (army === 'west' ? '' : 'east') + (turn ? 'back' : ''), { secs: 4, pitch: 0.34, span: 1.55, up: 0.66, still: [0, 0], js: 'rsLook="mix"', word: 'the crews', armies: [army], prints: army === 'west' ? [0, 0] : [1, 1], men: ['officer', 'tanker', 'pilot', 'loader', 'mortar', 'sapper'].map((role, i) => M(0, (i - 2.5) * 0.44 - (i ? 0 : 0.05), 0, turn + (i - 3) * 3 + 28 + [6, -9, 0, 11, -5, 8][i], role === 'loader' ? '[0,"hand","hug"],[0,"right","hug"],[30,"end"]' : role === 'mortar' ? '[0,"hand","ready"],[0,"right","ready"],[0.3,"held","both"],[30,"end"]' : `[0,"look",${[0.3, -0.3, 0.2, -0.1, 0.4, 0][i]}],[30,"end"]`, { role })) }]))),
  // ----- What men do under fire, nearer -----
  react: { from: 1.9, secs: 9.4, pitch: 0.46, span: 3.0, up: 0.35, still: [-0.55, 0], js: 'rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}', word: 'under fire', men: [
    M(0, -8.69, -5.34, 62, 'dive'), M(0.3, -7.4, -3.9, 62, 'cover2', { cover: 'rfBags', at: 4.95, ahead: 58 }), M(0, -3.55, -0.1, 62, 'pinned')] },
  arms: { from: 2.3, secs: 8.2, pitch: 0.46, span: 2.9, up: 0.45, still: [0.1, 0], js: 'rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}', word: 'other weapons', men: [
    M(0, -2.8, 0.45, 60, 'toss', { role: 'rifle', far: 1500 }), M(0, -1.9, -1.0, 60, 'pistol', { role: 'leader' }), M(0, -1.05, -2.45, 60, 'rocket', { role: 'rocket' })] },
  back: { from: 2.6, secs: 10.6, pitch: 0.46, span: 4.0, up: 0.3, still: [-1.3, -0.9], js: 'rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}', word: 'falling back', men: [
    M(0, -0.5, -0.85, 58, 'back', { role: 'rifle' }), M(0, -3.0, 0.1, 58, `${stand},[2.4,"post","kneel"],[3.1,"hold","aim"],${shots(4.3, 5.4)},[5.9,"hold","low"],[6.0,"look",0.6],[6.9,"look",0],[7.0,"hold","aim"],${shots(8.0, 9.4)},[15,"end"]`, { role: 'marksman' })] },
  // the marksman changes his magazine, from both sides
  dmr: { from: 8.7, secs: 5.4, pitch: 0.34, span: 1.4, up: 0.38, still: [0, 0], js: 'rsLook="mix";rsRoles.marksman??={look:1}', word: 'marksman reloads', men: [-1, 1].map((k) => M(0, k * 0.52, 0, k < 0 ? 62 : -20, `[0,"hold","low"],[2.4,"post","kneel"],[3.1,"hold","aim"],${shots(8.9)},[9.6,"hold","work"],[9.7,"mag"],[13.1,"hold","aim"],[30,"end"]`, { role: 'marksman' })) },
  // First aid: a man is hit, the medic runs to him, lays the rifle down and works on him while two others cover them
  aid: { from: 0.8, secs: 17.4, pitch: 0.5, span: 2.7, up: 0.3, still: [0.1, 0.05], js: 'rsLook="mix"', word: 'first aid', props: [['rfTrodden', 0.05, 0.05, 30], ['rfCraterSmall', -1.35, 1.0, 0], ['rfBrass', 1.05, 0.75, 0]], men: [
    M(-2.4, -0.594, -1.54, 13.8, 'dieBack', { role: 'rifle' }), M(0.5, -3.97, -2.60, 57, 'aid', { role: 'medic' }),
    M(0, 1.12, 1.22, 60, `[0,"war",1],[0,"hold","low"],[0.2,"post","kneel"],[1.0,"hold","aim"],${shots(1.7, 2.2, 3.4, 3.9, 5.6, 6.0, 8.2, 8.6, 9.0)},[9.8,"hold","work"],[9.9,"mag"],[13.4,"hold","aim"],${shots(14.4, 14.9, 16.2)},[30,"end"]`, { role: 'rifle' }),
    M(0, 0.9, -1.15, 66, `[0,"hold","low"],[0.1,"post","kneel"],[0.9,"hold","crawl"],[1.0,"post","down"],[2.6,"hold","aim"],...rfBurst(3.2,5),...rfBurst(4.8,7),...rfBurst(7.0,5),...rfBurst(9.4,8),...rfBurst(12.0,6),...rfBurst(15.0,5),[30,"end"]`, { role: 'gunner' })] },
  // The mortar: one lays, one drops the bombs, one hands them up; the leader watches where they fall
  mortar: { from: 0.4, secs: 16, pitch: 0.36, span: 2.1, up: 0.62, still: [0.1, 0.0], js: 'rsLook="mix"', word: 'the mortar', crew: ['rfMortar', 0, 0, -60], props: [] }, // (men and crate: the contract of rfMortar)
  // The howitzer: the shell is rammed, the word given, the cord pulled
  howitzer: { from: 0.2, secs: 12.5, pitch: 0.34, span: 4.0, up: 1.15, still: [0.55, -0.2], js: 'rsLook="mix"', word: 'the howitzer', crew: ['rfHowitzer', ...big], props: [['rfTrodden', ...by(big, 0, -220), 0]] }, // (men and shells: the contract of rfHowitzer)
  // Four carry one: two at the poles, one on them, the medic beside
  litter: { from: 1.2, secs: 9, pitch: 0.36, span: 2.2, up: 0.5, js: 'rsLook="mix"', word: 'the stretcher', quick: 6, men: [
    M(0, -4.6, -1.0, 74, 'bear', { role: 'bearer' }), M(0, -4.6 - 2.36 * CM * 100 * Math.sin(74 * Math.PI / 180), -1.0 - 2.36 * CM * 100 * Math.cos(74 * Math.PI / 180), 74, 'bear', { role: 'bearer' }), M(0, 0, 0, 74, 'lie', { role: 'casualty', ride: { on: 0, ahead: -118, y: 85.5 } }), M(0, -5.1, -0.2, 74, '[0,"go",1.2],[0,"hold","low"],[1.5,"look",0.7],[3.4,"look",0.1],[4.4,"look",0.8],[20,"end"]', { role: 'medic' })] },
  // The tank: the commander in the hatch with field glasses, the loader beside, one of the crew and an officer on the ground
  tank: { from: 0.4, secs: 12, pitch: 0.36, span: 3.3, up: 0.9, still: [0.2, 0], js: 'rsLook="mix"', word: 'the tank', props: [['rfTank', 0.2, 0.2, 62]], men: [
    M(0, 0, 0, 62, 'command', { role: 'tanker', ride: { prop: 0, at: [38, 114, -34], hands: rim(105) } }), M(0, 0, 0, 62, '[0,"look",0.4],[3,"look",-0.5],[4,"hand","ear"],[8,"look",0.2],[20,"end"]', { role: 'tanker', ride: { prop: 0, at: [-40, 112, -37], hands: [[[9, 113, 23], [0, 1, 0.1], [-0.2, -0.1, 1]], [[-9, 113, 23], [0, 1, 0.1], [0.2, -0.1, 1]]] }, touch: [['L', 'rfTank', 0.5, 3.9, 4], ['R', 'rfTank', 0.5, 12, 4]] }),
    M(0, 1.15, -1.55, -30, '[0,"look",-0.3],[1.2,"hand","point"],[4,"look",0.4],[6.5,"right","ear"],[20,"end"]', { role: 'tanker' }), M(0, 0.62, -1.95, 60, '[0,"look",0.3],[2,"look",-0.2],[5,"hand","glass"],[5,"right","glass"],[9,"hand","glassOff"],[9,"right","glassOff"],[20,"end"]', { role: 'officer' })] },
  // The lane: the sapper sweeps, two follow in it
  mines: { from: 1.5, secs: 10, pitch: 0.40, span: 2.3, up: 0.45, js: 'rsLook="mix"', word: 'the lane', quick: 6, props: [['rfLane', -1.6, -0.5, 70]], men: [M(0, -1.6, -0.5, 70, 'sweep', { role: 'sapper' }), M(0, -2.85, -0.95, 70, '[0,"go",0.55],[0,"hold","low"],[2,"look",0.6],[4,"look",-0.5],[6,"look",0.4],[20,"end"]', { role: 'rifle' }), M(0, -3.9, -1.33, 70, '[0,"go",0.55],[0,"hold","carry"],[1,"look",-0.6],[5,"look",0.5],[20,"end"]', { role: 'gunner' })] },
  // The drone rises before the man who flies it, a comrade kneels beside; behind them the grenadier fires over the field
  drone: { from: 0.2, secs: 10, pitch: 0.36, span: 2.3, up: 0.75, still: [0.15, 0.1], js: 'rsLook="mix"', word: 'the drone', props: [['rfDrone', 0.5, 0.25, 62]], men: [M(0, -0.35, -0.25, 62, '[0,"post","kneel"],[0.05,"hand","sticks"],[0.05,"right","sticks"],[5,"look",0.2],[8,"look",-0.1],[20,"end"]', { role: 'flyer' }), M(0, -0.85, -0.75, 40, '[0,"post","kneel"],[0,"hold","low"],[1.5,"look",0.5],[4,"look",0.1],[6.5,"look",-0.4],[20,"end"]', { role: 'rifle' })] },
  forty: { from: 2.6, secs: 7, pitch: 0.40, span: 2.0, up: 0.45, still: [0.3, 0.1], js: 'rsLook="mix"', word: 'the grenadier', men: [M(0, -2.1, -0.95, 62, 'grenadier', { role: 'grenadier', far: 420 }), M(0, -2.9, -0.6, 62, 'cover', { role: 'rifle' })] },
  // Faces near: bare heads of the irregulars, then men with chin straps
  faces: { secs: 3, pitch: 0.08, span: 0.54, up: 1.06, near: 58.6, still: [0, 0], js: 'rsLook="mix"', word: 'faces', armies: ['rebel'], prints: [5, 5], men: ['rifle', 'rifle', 'rifle', 'rifle', 'rifle', 'rifle', 'rifle'].map((role, i) => M(0, (i - 3) * 0.34 / 2.2, [0, -0.62, -1.24][i % 3], 10 + (i - 3) * 6, `[0,"hold","low"],[0,"look",${[0.2, -0.2, 0.1, 0, -0.1, 0.2, -0.2][i]}],[30,"end"]`, { role })) },
  // The post of command: map, radio, field glasses
  post: { from: 0.5, secs: 11, pitch: 0.36, span: 1.7, up: 0.5, still: [0, 0], js: 'rsLook="mix"', word: 'the post', props: [['rfMapTable', 0, 0, 30], ['rfCrates', -1.3, 0.5, 60]], men: [M(0, -0.28, -0.52, 30, 'command', { role: 'officer' }), M(0, 0.55, -0.28, 10, '[0,"hold","low"],[1,"look",0.3],[3.2,"look",-0.4],[8.4,"look",0.5],[20,"end"]', { role: 'leader' }), M(0, -0.95, -0.1, 60, '[0,"post","kneel"],[0,"hold","low"],[1.2,"hand","call"],[4,"look",-0.25],[20,"end"]', { role: 'radio' }), M(0, 0.75, 0.55, -140, '[0,"look",0.2],[2,"right","ear"],[6,"look",-0.3],[20,"end"]', { role: 'tanker' })] },
  // six ways to fall
  falls: { from: 3.0, secs: 6.4, pitch: 0.5, span: 4.2, up: 0.3, still: [0, 0.2], js: 'rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}', word: 'falls', men: [
    M(0, -4.5, -1.5, 62, 'dieBack'), M(0.7, -3.2, 0.1, 50, 'dieSink'), M(1.4, -2.4, -2.2, 66, 'dieSpin'), M(0.4, -5.6, -6.2, 62, 'dieRun'), M(2.1, 1.0, -0.6, 58, 'dieKneel'), M(2.8, -1.1, 0.4, 40, 'dieProne')] },

  // ----- A whole small fight -----
  fight: { from: 0.7, secs: 22, pitch: 0.765, span: 7.7, up: 0.2, still: [0.5, -0.3], js: 'rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}', word: 'game camera', props: field, men: [
    // leader: slides behind the bags, sends the others on, shoots
    blue(0, -9.6, -0.6, `${RUN},[2.55,"leap","slide"],[4.7,"look",-0.5],[5.3,"look",0],[5.3,"hand","ahead"],${UP(6.3)},${shots(7.15, 7.45)},${DOWN(8.6, 0.8)},${UP(9.8)},${shots(11.0, 11.3, 11.8)},${DOWN(12.3, 1)},${UP(13.9)},${shots(14.9, 15.3)},[15.9,"hold","low"],[16.1,"post","rise"],[17.0,"hand","ahead"],[17.1,"turn",[-1.45,0.6]],[17.75,"go",1.75],[18.05,"turn",[1.45,0.9]],[30,"end"]`, { role: 'leader', cover: 'rfBags', at: 4.7, ahead: 58 }),
    // machine gunner: throws himself down on the right wing, long bursts
    blue(0.35, -9.4, 2.9, `[0,"go",2.5],[0,"hold","carry"],[2.35,"leap","dive"],[4.1,"hold","aim"],...rfBurst(5.3,6),...rfBurst(6.7,5),...rfBurst(8.2,8),...rfBurst(10.2,5),...rfBurst(12.1,7),...rfBurst(14.2,6),...rfBurst(16.1,8),...rfBurst(17.9,6),[30,"end"]`, { role: 'gunner' }),
    // rifleman: hit on the run
    blue(0.1, -10.6, 0.35, `${RUN},[2.35,"die","run"],[30,"end"]`, { role: 'rifle' }),
    // rifleman: dives, is pinned down, shoots again, goes on
    blue(0.5, -10.4, -2.2, `${RUN},[2.1,"snap"],[2.3,"leap","dive"],[4.1,"hold","aim"],${shots(5.2, 5.7)},[6.1,"snap"],[6.15,"jolt",1],[6.3,"hold","flat"],[6.4,"hand","helm"],[6.8,"snap"],[6.85,"jolt",0.8],[7.5,"snap"],[7.55,"jolt",-1],[8.6,"snap"],[8.65,"jolt",0.7],[9.8,"hand","helmOff"],[10.1,"hold","crawl"],[10.5,"hold","aim"],${shots(11.6, 12.0, 12.9, 14.6)},[15.6,"hold","crawl"],[15.7,"post","up"],[17.0,"hold","low"],[17.3,"post","rise"],[18.3,"hold","port"],[18.4,"go",1.75],[30,"end"]`, { role: 'rifle' }),
    // rifleman: slides behind the wall and throws the grenade
    blue(0.8, -10.6, 1.15, `${RUN},[2.75,"leap","slide"],[5.4,"snap"],[5.45,"jolt",0.9],[7.2,"hold","one2"],[7.25,"right","nade"],[7.25,"post","lob"],[8.75,"hold","hug"],[10.55,"jolt",0.7],${UP(12.4)},${shots(13.6, 14.0, 14.9)},[15.5,"hold","low"],[15.8,"post","rise"],[16.7,"hold","port"],[16.7,"turn",[1.45,0.6]],[17.35,"go",1.75],[17.8,"turn",[-1.6,0.9]],[30,"end"]`, { role: 'rifle', cover: 'rfWall', at: 4.9, ahead: 58, far: 735 }),
    // marksman: kneels far back, slow shots
    blue(0, -9.2, -3.7, `${RUN},[1.6,"go",1.75],[1.9,"stop"],[2.7,"post","kneel"],[3.5,"hold","aim"],${shots(5.0, 7.0, 8.8, 10.4)},[10.9,"hold","work"],[11.0,"mag"],[14.45,"hold","aim"],[15.6,"hold","low"],[16.0,"post","rise"],[17.1,"hold","port"],[17.2,"go",1.75],[30,"end"]`, { role: 'marksman' }),
    // launcher: comes after the others, kneels, fires at the log
    M(0, -11.7, -5.8, 73, `${RUN},[2.5,"go",1.75],[2.9,"stop"],[3.7,"hold","crawl"],[3.7,"post","drop"],[9.6,"hold","crawl"],[9.7,"post","up"],[11.0,"hold","hang2"],[11.0,"right","tube"],[11.0,"hand","tubeL"],[13.6,"launch"],[14.6,"right","tubeOff"],[14.6,"hand","tubeLOff"],[15.05,"hold","low"],[16.2,"post","rise"],[17.3,"hold","port"],[17.4,"go",1.75],[17.6,"turn",[0.08,0.6]],[22.8,"turn",[0.55,0.6]],[30,"end"]`, { role: 'rocket', to: 1800, team: 0 }),
    // red: one behind each cover
    red(0, 5.4, -1.0, `${low},[0.2,"post","kneel"],[1.0,"hold","aim"],${shots(1.9, 2.3, 2.9, 3.4, 4.3)},${DOWN(4.8, 0.8)},${UP(6.4)},[7.55,"die","slump"],[30,"end"]`, { cover: 'rfBags', at: 1.2, ahead: 58 }),
    red(0, 5.0, 1.2, `${low},[0.3,"post","kneel"],[1.1,"hold","aim"],${shots(2.1, 2.6, 3.1, 3.6, 5.2, 5.9)},${DOWN(6.4, 1)},${UP(8.6)},${shots(9.8, 10.2)},[11.66,"die","blast"],[30,"end"]`, {}),
    // the last of them holds out longest, then he breaks
    red(0, 6.5, -0.6, `${low},[0.3,"post","kneel"],[1.1,"hold","aim"],${shots(2.5, 3.0, 5.4, 6.0, 6.6)},[7.0,"snap"],[7.05,"jolt",0.8],[7.6,"hold","low"],[7.7,"look",0.4],[8.4,"look",0],[8.6,"hold","aim"],${shots(9.6, 10.1, 10.8)},[11.55,"jolt",1],${shots(12.8, 13.3)},[13.98,"jolt",1.3],[14.4,"hold","low"],[14.5,"post","rise"],[15.0,"low",1],[15.4,"hold","aim"],[15.8,"go",-0.52],${shots(16.0, 16.5)},[17.0,"snap"],[17.05,"jolt",0.6],[17.05,"go",0],[17.1,"hold","dash"],[17.15,"turn",[Math.PI,0.6]],[17.85,"go",2.8],[30,"end"]`, {}),
    red(0, 5.6, 3.1, `${low},[0.2,"post","kneel"],[1.2,"hold","aim"],${shots(2.0, 2.8, 4.6, 5.5)},${DOWN(6.0, 1)},${UP(7.8)},${shots(9.0, 9.5, 10.9, 12.2)},[12.6,"snap"],[12.65,"jolt",0.8],[13.94,"die","knock"],[30,"end"]`, { cover: 'rfLog', at: 1.2, ahead: 58 }),
  ] },
}
// The same fight between other armies
scenes.fighteast = { ...scenes.fight, armies: ['west', 'east'], prints: [0, 1], word: 'west and east' }
scenes.fightrebel = { ...scenes.fight, armies: ['east', 'rebel'], prints: [1, 5], word: 'east and irregulars', men: scenes.fight.men.map((m) => [...m.slice(0, 4), { ...m[4], role: m[4].team ? ['rifle', 'gunner', 'leader', 'rifle'][Math.abs(Math.round(m[1] * 3)) % 4] : m[4].role }]) }
// The fight in a ruined village, on burnt steppe and in the snow. map: the land of the game it is played on (its light: 04zw3-ruins.js)
const keep = (n) => field.filter(([f]) => n.includes(f))
const village = [['rfHouse', 3.5, -4.9, 24], ['rfYard', -2.47, -6.03, 8], ['rfYard', -6.67, 2.55, 100], ['rfWreck', -2.6, 4.3, 100], ['rfPole', -5.86, -4.99, 0], ['rfPrints', -1.6, -1.2, 62], ['rfPrints', 4.6, 0.6, 20], ['rfRuts', -1.2, 2.6, 78], ['rfDebris', 1.2, -0.6, 0], ['rfDebris', -3.0, 3.4, 140], ['rfRubble', 6.7, -3.4, 40], ['rfCrater', -0.3, 0.9, 100], ['rfCraterSmall', -4.6, 1.2, 150], ['rfHedgehog', 2.7, 0.9, 130], ['rfBrass', 5.0, -1.5, 0], ['rfTrodden', 4.9, 1.2, 20]]
scenes.village = { ...scenes.fight, map: 'oasis', armies: ['west', 'rebel'], prints: [2, 5], word: 'the village', props: village, men: scenes.fightrebel.men }
scenes.steppe = { ...scenes.fighteast, map: 'caldera', word: 'burnt steppe', props: [...field, ['rfWreck', -2.3, 4.85, 150], ['rfRuts', 0.4, 2.2, 70], ['rfPole', 4.6, -4.4, 40], ['rfDebris', 1.6, -1.2, 0]] }
scenes.winter = { ...scenes.fighteast, map: 'fjord', armies: ['east', 'west'], prints: [3, 0], word: 'winter', props: [...keep(['rfCraterSmall', 'rfHedgehog', 'rfTrodden']), ['rfCrater', 5.6, -1.9, 40], ['rfCrater', -3.4, 3.8, 100], ['rfHouse', 2.6, -5.7, 30], ['rfWreck', 0.16, 3.44, 240], ['rfRuts', 0.2, 2.4, 74], ['rfPole', -6.36, -5.18, 0], ...[[-4.6, -1.4, 60], [-3.9, 0.6, 66], [-4.2, -3.0, 58], [0.6, -2.0, 74], [5.2, 0.4, 16], [2.2, 1.2, 100]].map((q) => ['rfPrints', ...q])] }
// The crews work on the ground of a war as well
for (const [n, map, prints] of [['mortar', 'oasis', [2, 2]], ['howitzer', 'caldera'], ['litter', 'caldera'], ['tank', 'caldera'], ['post', 'oasis', [2, 2]], ['mines', 'oasis', [2, 2]], ['drone', 'fjord'], ['forty', 'caldera'], ['aid', 'caldera']]) scenes[n].map = map, prints && (scenes[n].prints = prints)
scenes.howitzer.props.push(['rfRuts', -1.2, 2.9, 80], ['rfDebris', 3.0, 0.6, 0]), scenes.tank.props.push(['rfRuts', -3.2, -1.6, 62], ['rfRubble', 3.4, -2.2, 0]), scenes.mortar.props.push(['rfYard', 0.4, -1.9, 4], ['rfDebris', 1.3, 0.9, 30]), scenes.post.props.push(['rfYard', 0.6, -2.0, 6], ['rfDebris', -0.8, 1.4, 0])
// Arms and hands, close: the launcher comes round from the back, a rifle is loaded again, a hand lies under wood, glasses go to the eyes
scenes.arms = { secs: 7.2, pitch: 0.34, span: 1.95, up: 0.62, still: [0, 0], map: 'oasis', armies: ['west', 'rebel'], prints: [2, 5], js: 'rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}', word: 'arms and hands', men: [
  M(0, -0.98, -0.05, 40, `[0,"post","kneel"],[1.2,"hold","hang2"],[1.2,"right","tube"],[1.2,"hand","tubeL"],[4.3,"launch"],[5.1,"right","tubeOff"],[5.1,"hand","tubeLOff"],[5.6,"hold","low"],[9,"end"]`, { role: 'rocket', team: 0, to: 2600 }),
  M(0, -0.16, -0.1, -20, `[0,"hold","aim"],${shots(0.7, 1.1)},[1.6,"hold","work"],[1.7,"mag"],[5.0,"hold","aim"],${shots(5.9, 6.3)},[9,"end"]`, { role: 'rifle', team: 0 }),
  M(0, 0.50, -0.1, 25, `[0,"look",0],[0.6,"hand","glass"],[0.6,"right","glass"],[2.2,"look",0.35],[3.4,"look",-0.2],[4.4,"hand","glassOff"],[4.4,"right","glassOff"],[5.4,"hand","point"],[9,"end"]`, { role: 'officer', team: 0 }),
  M(0, 1.18, 0.1, -30, `[0,"hold","aim"],${shots(1.0, 1.4, 1.9)},[2.6,"hold","low"],[4.2,"hold","port"],[5.4,"hold","aim"],${shots(6.2)},[9,"end"]`, { role: 'rifle', team: 1 })] }
// All who kneel, from several sides: both legs must be there
scenes.kneel = { secs: 3, pitch: 0.34, span: 2.3, up: 0.45, still: [0, 0], map: "oasis", js: 'rsLook="mix"', word: 'kneel', men: [['rocket', 40], ['rocket', -50], ['rocket', 0], ['rifle', 40], ['gunner', 40], ['medic', 90]].map(([role, turn], i) => M(0, -1.75 + i * 0.7, 0, turn, `[0,"post","kneel"],[1.2,"hold","aim"],[9,"end"]`, { role })) }
// Scenes that were made, not written: one file for each in eras/scenes (make.mjs). They play, film and are checked like the others
{ const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../scenes'); if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json') && (f[0] !== '_' || process.argv.some((a) => a.includes(f.slice(0, -5))))).sort()) scenes[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }
// The fault bench (faults.mjs) plays scenes of its own, with an object that is only there for the test
if (process.env.SCENES) Object.assign(scenes, JSON.parse(process.env.SCENES))
