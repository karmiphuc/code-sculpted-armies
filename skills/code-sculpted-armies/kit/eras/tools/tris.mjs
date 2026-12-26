// Triangles of every role, near and from the game's height: node eras/tools/tris.mjs
import { bundle } from './bundle.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
const g = openGame(bundle())
const out = g.X(`(() => { rsLook = "mix"; const rows = []; for (const role of Object.keys(rsRoles)) { let near = [], far = []; for (let v = 0; v < 6; v++) { const seed = 7 + v * 4; rsRoleOf = () => role; const a = new zn(), c = { kind: "militia", faction: "vale", prop: "sword", color: 1 }; let d; try { d = knRig(a, c, seed); } catch (e) { return "cannot dress: " + e.message; } if (!d.rf) return "no rifle"; let n = 0, f = 0; for (const q of d.pieces) { n += knCut(q.piece, 2).index.count / 3; f += knCut(q.piece, 3).index.count / 3; } near.push(n), far.push(f); } rows.push(role.padEnd(10) + " near " + Math.min(...near) + " to " + Math.max(...near) + ", far " + Math.min(...far) + " to " + Math.max(...far)); } return rows.join("\\n"); })()`)
console.log(out)
