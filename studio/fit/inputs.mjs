import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Never discover or embed third-party images just because they are on disk.
// Only explicit calibration runs can include a folder of matching diptychs.
export const referenceDir = process.env.STUDIO_REFERENCES && path.resolve(process.env.STUDIO_REFERENCES)
export const proofDir = fileURLToPath(new URL('../../out/clay/', import.meta.url))

export function referencePath(name) {
  if (!referenceDir) throw Error('This measurement needs the original pairs. Set STUDIO_REFERENCES to their directory.')
  return platePath(name, referenceDir)
}

export function platePath(name, dir = referenceDir || proofDir) {
  if (!/^[a-z]+2?$/.test(name)) throw Error('Invalid sitter name')
  return path.join(dir, name + '.jpg')
}
