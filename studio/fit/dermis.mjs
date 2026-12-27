import { referenceDir, referencePath } from './inputs.mjs'
import { studioGrain } from './grain.mjs'
// Measure colour variation at three scales. Keep neither the reference
// silhouettes nor the low-frequency portrait lighting. Corneas, hair and
// features are geometric cuts. The field contains signed local contrast
// and red-green variation on the skin, in the model's own section chart.
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { studioGates, studioSection, studioSkullSections, studioNeckSections } from './section.mjs'
const { jpegjs } = createRequire(import.meta.url)('playwright-core/lib/utilsBundle')
const W = 704,
  H = 594,
  detail = 196
const clamp = (t) => Math.max(0, Math.min(1, t))
function fade(a, b, x) {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
function sums(w, h) {
  const acc = new Float64Array((w + 1) * (h + 1))
  let row = 0
  return {
    add(x, y, v) {
      row = x === 0 ? v : row + v
      acc[(y + 1) * (w + 1) + x + 1] = row + acc[y * (w + 1) + x + 1]
    },
    mean(x, y, r) {
      const x0 = Math.max(0, x - r),
        y0 = Math.max(0, y - r),
        x1 = Math.min(w, x + r + 1),
        y1 = Math.min(h, y + r + 1)
      const a = y0 * (w + 1),
        b = y1 * (w + 1)
      return (acc[b + x1] - acc[b + x0] - acc[a + x1] + acc[a + x0]) / ((x1 - x0) * (y1 - y0))
    },
  }
}
function measure(img, D) {
  const { data, width, height } = jpegjs.decode(img, { useTArray: true, formatAsRGBA: false })
  const mag = width / 1120
  const value = sums(width, height),
    blood = sums(width, height)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (x + y * width) * 3
      const r = data[i],
        g = data[i + 1],
        b = data[i + 2]
      value.add(x, y, Math.log(11 + 0.296 * r + 0.58 * g + 0.124 * b))
      blood.add(x, y, Math.log((r + 17) / (g * 0.77 + b * 0.23 + 20)))
    }
  const [cx, vertex, hair, eye, chin, s] = D.frame
  const [cornea, eye2, tip2, base2, seam2, chin2] = D.side
  const [earHi, earLo, tragus] = D.ear
  const { screen, row, sz, cornealZ } = studioSkullSections(D)
  const profileY = studioSection(
    [vertex, eye, D.nose[1], D.nose[4], D.mouth[3], chin],
    [eye2 - ((eye - vertex) * s) / sz, eye2, tip2, base2, seam2, chin2],
  )
  const out = Buffer.alloc(2 * W * (H + detail), 128)
  const r1 = Math.max(1, Math.round((mag * 0.124) / s)),
    r2 = Math.round((mag * 0.479) / s),
    r3 = Math.round((mag * 1.47) / s),
    r4 = Math.round((mag * 2.97) / s)
  const showScalp = ['shadow', 'shaven', 'queue', 'thinning', 'receding'].includes(D.cut)
  const smooth = D.cut === 'shaven' || D.cut === 'shadow'
  const power = D.tissue[6]
  const aperture = D.eyes.map(([x0, y0, xp, yp, x1, y1], k) => {
    const section = (offset) =>
      studioSection([0, 1, 2, 3, 4, 5, 6, 7, 8], [y0, ...D.lids[k].slice(offset, offset + 7).map((d) => yp + d), y1])
    return [section(0), section(7)]
  })
  let light = 0,
    flush = 0
  function add(x, y, a) {
    if (a <= 0 || x < 1 || x >= width - 1 || y < 1 || y >= height - 1) return
    const near = value.mean(x, y, 0),
      fine = value.mean(x, y, r1),
      mid = value.mean(x, y, r2)
    const coarse = value.mean(x, y, r3)
    // Limit broad changes beside thick brows, deep nostrils and the hairline.
    const diff = Math.min(0.118, Math.max(-0.304, mid - coarse))
    const broad = Math.min(0.076, Math.max(-0.12, coarse - value.mean(x, y, r4)))
    light += a * ((near - fine) * 1.011 + (fine - mid) * 0.992 + diff * 0.807 + 0.271 * broad)
    flush += a * (blood.mean(x, y, 1) - blood.mean(x, y, r4))
  }
  for (let j = 0; j < H; j++) {
    const level = 152 + (27.6 * (j + 0.5)) / H
    const v = screen(level),
      R = row(level)
    const y = Math.round(v * mag),
      py = Math.round(profileY(v) * mag)
    const e = 2 + (power - 2) * fade(152, 155, level) * fade(170, 164, level)
    const below = fade(chin, chin - 0.633 / s, v)
    const surface = fade(vertex, vertex + 0.762 / s, v) * below
    const bare = surface * (showScalp ? 1 : fade(hair + 0.113 / s, hair + 0.929 / s, v))
    for (let i = 0; i < W; i++) {
      const t = ((i + 0.5) / W - 0.5) * 35.2,
        angle = Math.abs(t) / 8
      if (!surface) continue
      const u = Math.sin(angle),
        offset = R.w * u * Math.sign(t)
      const p = cx + offset / s,
        x = Math.round(p * mag)
      const onSide = fade(0.756, 1.352, angle)
      let front = (1 - onSide) * bare * fade(0.12, 0.99, R.w - Math.abs(offset))
      if (front > 0) {
        const E = D.eyes[+(offset > 0)]
        const corner = (p - E[0]) / (E[4] - E[0])
        if (corner > -0.317 && corner < 1.317) {
          const [top, bottom] = aperture[+(offset > 0)]
          const u = clamp(corner) * 8
          const y = Math.max(0, top(u) - v, v - bottom(u))
          const x = (corner - clamp(corner)) * (E[4] - E[0])
          // Keep the under-eye folds and the darker lash roots. No
          // iris or sclera may bleed onto either lid.
          const d = s * Math.hypot(x, y)
          front *= fade(0.018, 0.193, d) * (1 + 0.181 * fade(0.91, 0.236, d))
        }
        // Exclude the dark core under the ala from the frontal
        // sample too. The two nostrils need not be mirror images.
        const [tip, , , , base] = D.nose
        if (Math.abs(v - base) * s < 1.877) {
          const [a, , , h, b, , l] = D.nares[+(p > tip)]
          const u = (Math.abs(p - tip) - (a + b) * 0.5) / (b - a)
          const w = (v - base + (h + l) * 0.5) / (h - l)
          front *= 0.179 + 0.821 * fade(0.37, 0.924, Math.hypot(u, w))
        }
        const B = D.brows[+(offset > 0)]
        const progress = (p - B[0]) / (B[4] - B[0])
        if (progress > 0 && progress < 1) {
          const arch =
            B[1] * (1 - progress) + B[5] * progress + Math.sin(Math.PI * progress) * (B[3] - (B[1] + B[5]) * 0.5)
          front *=
            1 -
            0.136 * fade(0, 0.162, progress) * fade(1, 0.823, progress) * fade(1.26, 0.21, Math.abs(v - arch) / B[6])
        }
      }
      // Turn the chart onto the sagittal plane. Each temple receives a
      // separate sample near the eyes and the shared profile past them.
      light = 0
      flush = 0
      add(x, y, front)
      if (onSide > 0) {
        const z = R.cz + (angle > Math.PI / 2 ? R.back * Math.cos(angle) : R.front * (1 - u ** e) ** (1 / e))
        const px = cornea + (z - cornealZ) / sz
        const brow = fade(eye + 0.68 / s, eye - 1.11 / s, v) * fade(hair - 1.11 / s, hair, v)
        const ear = fade(earHi - 1.24 / s, earHi, v) * fade(earLo + 1.36 / s, earLo, v)
        const safe = 1 - ear * (1 - fade(tragus + 0.041 / s, tragus + 0.951 / s, px))
        const temple = fade(1.739, 1.42, angle)
        const scalp = smooth ? 1 : temple * fade(hair - 0.36 / s, hair + 1.79 / s, v)
        const cheek = fade(earLo + 3.2 / s, earLo + 0.52 / s, v)
        const side =
          onSide *
          surface *
          safe *
          scalp *
          fade(2.16, 1.89, angle) *
          fade(cornea - 0.041 / s, cornea - 1.403 / s, px) *
          (1 - 0.51 * brow) *
          (0.37 + 0.63 * cheek)
        add(Math.round(px * mag), py, 0.917 * side)
      }
      const ix = (j * W + i) * 2
      out[ix] = Math.round(255 * clamp(0.502 + 1.206 * light))
      out[ix + 1] = Math.round(255 * clamp(0.502 + 3.016 * flush))
    }
  }
  // Continue the same relief material over the helix and neck. The
  // head chart excludes these regions and has its own vertical scale.
  const [, top, , , , end, root] = D.shell
  const earHeight = end - top
  const { back, wind, edge: sideEdge, front: frontEdge, half: neckHalf } = studioNeckSections(D)
  // The photographer's view of this skin ends at the rear contour
  // of the beard. Exclude the wispy halo outside that measured line.
  const whiskers = D.beardShape?.rings
  const sideburn =
    whiskers &&
    studioSection(
      whiskers.map((r) => r[0]),
      whiskers.map((r) => r[3]),
    )
  const border = studioSection(
    [-6.67, -5.39, -3.41, -2.56, -1.43, -0.69, -0.25, 0.35],
    D.underjaw.slice(0, 8).reverse(),
  )
  // Leave a third chart for the slopes on the sides of the nose.
  // Scanning the front view across a steep slope smears a pore into
  // a line, even with anisotropic sampling. The sagittal projection
  // carries physical detail through that turn.
  const profileWidth = 168
  const span = W - detail - profileWidth
  const ridge = studioSection(
    D.dorsum.map((_, j) => 0.2 * j - 1.8),
    D.dorsum.map((v) => v * 0.1),
  )
  const drop = (D.nose[4] - D.nose[1]) * s
  const [inner, inside, crown, highest, outer, low] = D.alar
  const fromTip = (D.nose[1] - eye) * s - (tip2 - eye2) * sz
  const rim = studioSection([inner, crown, outer], [inside, highest, low])
  for (let j = 0; j < detail; j++) {
    const v = (j + 0.5) / detail
    for (let i = 0; i < W; i++) {
      light = 0
      flush = 0
      if (i < detail) {
        const u = (i + 0.5) / detail - 0.75
        const X = root + earHeight * u,
          Y = top + earHeight * v
        add(Math.round(mag * X), Math.round(mag * Y), 0.957 * fade(0.188, 0.052, u))
      } else if (i >= W - profileWidth) {
        const u = (i - W + profileWidth + 0.5) / profileWidth
        const behind = 6.06 * (1 - u) - 0.147
        const down = 2.72 - 7.07 * v
        const X = D.contour[8] - behind / sz
        const Y = eye2 + ((D.nose[1] - eye) * s + down) / sz
        const mask = fade(0.064, 0.41, behind - ridge(down)) * fade(drop + 0.314, drop - 0.078, down)
        // Keep the light transition at the rim but exclude the
        // photographed cavity. Its shadow comes from the mesh.
        const distance = Math.hypot(
          behind - Math.min(outer, Math.max(inner, behind)),
          Math.max(0, rim(behind) - down - fromTip - 0.028),
        )
        const skin = fade(0.079, 0.473, distance)
        add(Math.round(mag * X), Math.round(mag * Y), mask * skin * 0.941)
      } else {
        // Two independent contrast channels in this rectangle. Reading
        // these in bind space keeps a crease continuous even when it
        // crosses from the cheek mesh onto the moving throat.
        const u = (i - detail + 0.5) / span
        const X = (u - 0.5) * 17.8
        const h = -11.61 + 13.17 * v
        const frontSkin = fade(0.356, 1.298, h - frontEdge(Math.abs(X)))
        const clear =
          fade(0.741, -1.02, h - 0.051 * X * X) *
          fade(neckHalf + 0.26, neckHalf - 1.17, Math.abs(X)) *
          (sideburn ? 0 : D.crop ? 0.086 : 1)
        add(Math.round(mag * (cx + X / s)), Math.round(mag * (chin - h / s)), frontSkin * clear)
        const frontal = Math.round(255 * clamp(0.502 + 1.184 * light))
        light = 0
        const Z = -11.93 + 17.64 * u
        const high = -6.67 + 15.48 * v
        const rear = back(high)
        const rise = sideEdge(clamp((Z - rear) / (wind - rear)))
        const hem = fade(0.387, 1.289, high - rise)
        const nape = fade(0.233, 1.071, Z - rear)
        const angle = fade(-0.34, 0.92, high)
        const exposed = angle + (1 - angle) * fade(0.179, 1.42, border(high) - Z)
        const px = cornea + (Z - cornealZ) / sz,
          py = chin2 - high / sz
        const pinna =
          fade(earLo + 1.37 / s, earLo - 0.59 / s, py) * fade(2.72, 1.731, Math.abs((px - tragus) * sz + 1.397))
        const wisps = smooth ? 0 : fade(3.167, 6.94, high) * fade(tragus + 1.87 / s, tragus - 1.412 / s, px)
        const stay =
          hem *
          nape *
          exposed *
          (1 - pinna) *
          (1 - wisps) *
          (sideburn ? fade(1.148, 2.514, (sideburn(py) - px) * sz) : D.crop ? fade(0.71, -1.04, Z) : 1)
        add(Math.round(px * mag), Math.round(py * mag), stay)
        const ix = ((H + j) * W + i) * 2
        out[ix] = frontal
        out[ix + 1] = Math.round(255 * clamp(0.502 + 1.267 * light))
        continue
      }
      const ix = ((H + j) * W + i) * 2
      out[ix] = Math.round(255 * clamp(0.502 + light))
      out[ix + 1] = Math.round(255 * clamp(0.502 + 2.4 * flush))
    }
  }
  return out
}
export function loadSkin(root, models, lazy = false) {
  if (!referenceDir) {
    // The page can compute each procedural field on first use. Only
    // material tests need every layer at once.
    const height = H + detail
    const fields = lazy
      ? null
      : Object.fromEntries(
          Object.entries(models).map(([name, D]) => [
            name,
            Buffer.from(studioGrain(W, height, name, D)).toString('base64'),
          ]),
        )
    return { width: W, height, fields }
  }
  const storage = path.join(root, 'out', 'calibration')
  fs.mkdirSync(storage, { recursive: true })
  const code = fs.readFileSync(fileURLToPath(import.meta.url))
  const fields = {}
  for (const [person, D] of Object.entries(models)) {
    if (!/^[a-z]+2?$/.test(person)) throw Error('Invalid sitter')
    const picture = fs.readFileSync(referencePath(person))
    const key = createHash('sha256')
      .update(code)
      .update(picture)
      .update(JSON.stringify(D))
      .update(studioSkullSections.toString())
      .update(studioNeckSections.toString())
      .update(studioGates.toString())
      .update(studioSection.toString())
      .digest('hex')
    const filename = path.join(storage, key + '.bin')
    if (!fs.existsSync(filename)) fs.writeFileSync(filename, measure(picture, D))
    const bytes = fs.readFileSync(filename)
    if (bytes.length !== 2 * W * (H + detail)) throw Error('Skin sample length for ' + person)
    fields[person] = bytes.toString('base64')
  }
  return { width: W, height: H + detail, fields }
}
