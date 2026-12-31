import { platePath, referenceDir } from './fit/inputs.mjs'
import { studioGrain } from './fit/grain.mjs'
import { studioComplexion } from './fit/complexion.mjs'
// Assemble a working copy and an offline inspection stage. The approved kit stays byte-for-byte intact.
import { cards, portraits, variations } from './catalog.mjs'
import { gates } from './fit/gates.mjs'
import { fibres } from './fit/growth.mjs'
import { loadSkin } from './fit/dermis.mjs'
import { loadSkinPack } from './fit/primary.mjs'
import { studioFeatureMap, studioCastFinish } from './fit/transfer.mjs'
import { studioSection, studioGates, studioSkullSections, studioNeckSections } from './fit/section.mjs'
import { readings } from './fit/readings.mjs'
import { studioBlendRelief } from './fit/blend.mjs'
import { variants } from './fit/variants.mjs'
import { marks, markShader } from './marks.mjs'
import { motion } from './motion.mjs'
import { finish } from './finish.mjs'
import { drape } from './drape.mjs'
import { refit } from './refit.mjs'
import { weapons } from './weapons.mjs'
import { platework } from './platework.mjs'
import { serviceFinish } from './service.mjs'
import { instrument } from './sections.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { playSource } from '../skills/code-sculpted-armies/kit/tools/look/play.mjs'

import { root } from './paths.mjs'
import { previews } from './review/thumbs.mjs'
export { root }
export const source = path.join(root, 'skills/code-sculpted-armies/kit')
export const candidate = path.join(root, 'out/candidate')
const read = (f) => fs.readFileSync(f, 'utf8')
const local = (f) => read(path.join(root, 'studio', f))

// Changing the upstream hook must break the build loudly, never silently fall back to stock.
export function replaceOnce(s, before, after) {
  if (s.split(before).length !== 2) throw new Error('Expected one match for ' + before)
  return s.replace(before, () => after)
}
function patch(name, fn) {
  const filename = path.join(candidate, name)
  fs.writeFileSync(filename, fn(read(filename)))
}

export function prepare() {
  fs.cpSync(source, candidate, {
    recursive: true,
    filter: (f) => !['out', 'shots', 'node_modules', '__pycache__', '.DS_Store'].includes(path.basename(f)),
  })
  patch('src/04w-arms.js', (s) => {
    const face = '  function knFace(p, o) {'
    // Inspection alone fills the kit's abbreviated helmet hair with the
    // standard full scalp. Both sides of the wipe get the same style.
    s = replaceOnce(
      s,
      face,
      face +
        ' if (studioCut.study) o={...o,source:o,style:9,beard:0,skin:0xbba897,hair:0x6b5a52}; else if (studioCut.uncover && (o.style===9 || o.style===8)) o={...o,style:0};',
    )
    // The lighter portrait retains the stock neck, with the sitter's complexion.
    s = replaceOnce(s, ').use("skin", skin);', ').use("skin", studioReadings[p.studioFace?.plate]?.paint[0] ?? skin);')
    const neck = '    p.loft([[144, 7.4, 6.4, 7.2, -0.8]'
    s = replaceOnce(s, neck, '    if (!(studioUse(p)&&studioCut.portrait)) ' + neck.trim())
    const start = '    const stubble = beard === 1'
    const end = '    if (style === 9) return; // under a helmet'
    s = replaceOnce(s, start, '    if (studioUse(p)) { if (studioHead(p, o)) return; } else {\n' + start)
    return replaceOnce(s, end, '    }\n' + end)
  })
  patch('src/04z-troops.js', (s) => {
    s = replaceOnce(
      s,
      'kn: true, c, seed: Math.floor(r() * 9973)',
      'kn: true, c, studioSeed: seed, seed: Math.floor(r() * 9973)',
    )
    s = replaceOnce(s, 'd.loose.push(m);', 'd.loose.push(m); if (studioCut.on) studioMatchSkin(d, m);')
    const src = 'q.piece.cut?.[2] || knCut(q.piece, 2)'
    return replaceOnce(s, src, 'studioCut.on && q.piece.key.startsWith("face/") ? studioLooseSkin(d, q.piece) : ' + src)
  })
  // Keep rsPaint's pigment flag and gain local to its vertex loop.
  patch('eras/src/04zs-service.js', (s) => replaceOnce(s, '; dyed = hex < 0', '; const dyed = hex < 0'))
  patch('src/03z-clarity.js', (s) => {
    const chunk = '#include <shadowmap_pars_fragment>'
    const attach = '      .replace("#include <color_fragment>",'
    s = replaceOnce(
      s,
      attach,
      '      .replace("' + chunk + '", ' + JSON.stringify(chunk + '\n' + local('sculpt/softbox.glsl')) + ')\n' + attach,
    )
    const first = '        diffuseColor.rgb=kC;'
    const second = '        if(vKi.w>.5)outgoingLight'
    const skin = replaceOnce(local('sculpt/eyes.glsl'), '/* studioMarks */', markShader())
    s = replaceOnce(s, first, skin + '\n' + first)
    return replaceOnce(s, second, local('sculpt/glint.glsl') + '\n' + second)
  })
  motion(patch, replaceOnce)
  finish(patch, replaceOnce, local)
  drape(patch, replaceOnce)
  weapons(patch, replaceOnce)
  platework(patch, replaceOnce)
  serviceFinish(patch, replaceOnce)
  refit(patch, replaceOnce)
  const extras = [
    'sitter',
    'torso',
    'anatomy',
    'midface',
    'mouth',
    'life',
    'features',
    'contact',
    'barber',
    'hair',
    'planes',
    'character',
    'head',
    'groom',
    'tailoring',
    'regalia',
    'uniform',
    'attachments',
    'pelt',
    'armour',
    'hands',
    'trail',
    'clearance',
    'linen',
    'forge',
    'poles',
    'bow',
    'shields',
    'platework',
    'lamellar',
    'matchlock',
    'falcon',
    'service',
    'webgear',
    'craft',
  ]
    .map((name) => local('sculpt/' + name + '.js'))
    .join('\n')
  const stations = [studioSection, studioGates, studioSkullSections, studioNeckSections]
  const globals = new Set(stations.map((f) => f.name))
  for (const [, name] of extras.matchAll(/^function (\w+)\(/gm)) {
    if (globals.has(name)) throw Error('Duplicate sculpt builder ' + name)
    globals.add(name)
  }
  const { faces, selections } = variants()
  fs.writeFileSync(
    path.join(candidate, 'src', '04wy-studio.js'),
    stations.map((f) => f.toString()).join('\n') +
      '\nconst studioReadings=' +
      JSON.stringify({ ...readings, ...faces }) +
      '\nconst studioCasting=' +
      JSON.stringify(selections) +
      '\nconst studioMarks=' +
      JSON.stringify(marks) +
      '\n' +
      extras,
  )
  // Only the combined stage routes a modern soldier to the rifle pose solver.
  const modern = path.join(candidate, 'out/eras-src')
  fs.mkdirSync(modern, { recursive: true })
  for (const dir of ['src', 'eras/src']) fs.cpSync(path.join(candidate, dir), modern, { recursive: true })
  const hook = 'knQuick = quick, knSolve(d, F), knQuick = 1'
  patch('out/eras-src/04yz-act.js', (s) =>
    replaceOnce(s, hook, 'knQuick = quick, d.rf ? rfSolve(d, F) : knSolve(d, F), knQuick = 1'),
  )
  return modern
}

export async function viewer() {
  const pack = process.env.STUDIO_SKIN
  if (pack === '') throw Error('STUDIO_SKIN needs a material directory')
  if (pack && referenceDir) throw Error('Choose STUDIO_SKIN or STUDIO_REFERENCES for a single build')
  const atlas = loadSkin(root, readings, true)
  if (pack) {
    Object.assign(atlas, loadSkinPack(pack, atlas))
    if (atlas.secondary) console.log('Private skin finish for all 80 wearers from 26 registered charts')
    else console.log('Private skin finish for 20 primary wearers, procedural detail on the other 60')
  }
  const dir = prepare()
  const files = fs
    .readdirSync(dir)
    .filter((f) => /^0[2-7].*\.js$/.test(f))
    .sort()
  const core = instrument(files.map((f) => read(path.join(dir, f))).join('\n'), replaceOnce)
  const code = [
    core,
    'var kb=1e7,Cb=500/te.villager.pop;',
    playSource,
    'const studioFaces=' + JSON.stringify(variations) + ';',
    'const studioCatalog=' + JSON.stringify(cards) + ', studioViews=' + JSON.stringify(portraits) + ';',
    'const studioSurfaceAtlas=' + JSON.stringify(atlas) + ';',
    studioGrain.toString(),
    studioComplexion.toString(),
    studioBlendRelief.toString(),
    studioFeatureMap.toString(),
    studioCastFinish.toString(),
    'const studioGrowthMap="' + Buffer.from(fibres()).toString('base64') + '";',
    local('rack.js'),
    local('stage.js'),
  ].join('\n')
  const notice = [read(path.join(root, 'LICENSE')), read(path.join(root, 'THIRD-PARTY-NOTICES.md'))].join('\n')
  function emit(filename, template, style, controls) {
    let html = replaceOnce(local(template), '/* FIELD CSS */', local(style))
    if (template === 'portraits.html') {
      html = replaceOnce(html, '/* LEFT */', referenceDir ? 'Astra' : 'Clay')
      html = replaceOnce(
        html,
        '/* PLATE LABEL */',
        referenceDir ? 'Astra <b>·</b> Generated portraits' : 'Clay <b>·</b> Bare geometry',
      )
    }
    const body = replaceOnce(html, '/* STAGE */', (code + '\n;' + controls).replace(/<\/script/gi, '<\\/script'))
    const result = '<!doctype html>\n<!--\n' + notice.replaceAll('--', '—') + '\n-->\n' + body
    fs.writeFileSync(path.join(root, filename), result)
    console.log(filename, Buffer.byteLength(result), 'bytes, from', files.length, 'kit files')
  }
  const stage = (filename, thumbs) =>
    emit(
      filename,
      'stage.html',
      'fieldbook.css',
      'const studioThumbs=' + JSON.stringify(thumbs) + ';\n' + local('controls.js'),
    )
  const previewPage = 'out/studio-preview.html'
  stage(previewPage, [])
  const plates = Object.entries(readings).map(([file, D]) => {
    const variant = Number(file.endsWith('2'))
    const index = cards.findIndex((c) => c[4] === file.replace(/2$/, ''))
    if (index < 0) throw Error('Uncast reference ' + file)
    return { file, index, variant, stops: gates(D) }
  })
  const thumbs = await previews(previewPage, plates)
  stage('Fieldbook.html', thumbs)
  for (const item of plates) {
    item.source = 'data:image/jpeg;base64,' + fs.readFileSync(platePath(item.file)).toString('base64')
    item.label = referenceDir ? 'Generated reference' : 'Clay study'
  }
  console.log(plates.length, referenceDir ? 'supplied references embedded' : 'neutral clay pairs rendered')
  emit(
    'Faces.html',
    'portraits.html',
    'portraits.css',
    'const studioPlates=' + JSON.stringify(plates) + ';\n' + local('portraits.js'),
  )
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2]
  if (mode === '--prepare') prepare()
  else if (mode === '--references' && !referenceDir)
    throw Error('Set STUDIO_REFERENCES to the registered JPEG directory before measuring a fit.')
  else if (!mode || mode === '--references') await viewer()
  else throw Error('Use --prepare for geometry or --references for a calibration build')
}
