import assert from 'node:assert/strict'
import crypto from 'node:crypto'

export const hash = () => crypto.createHash('sha256')
export function digest(geo, name) {
  const sum = hash()
  const data = { index: geo.index, ...geo.attributes }
  const n = data.position.count
  assert.ok(data.index.count % 3 === 0, name + ' partial triangle')
  for (const key of Object.keys(data).sort()) {
    const { array, count } = data[key]
    if (key !== 'index') assert.equal(count, n, name + ' ' + key)
    if (array instanceof Float32Array) assert.ok(array.every(Number.isFinite), name + ' non-finite ' + key)
    if (key === 'index')
      assert.ok(
        array.every((i) => i < n),
        name + ' index beyond vertices',
      )
    sum.update(key).update(array)
  }
  return sum.digest('hex')
}

export function studioActor(X) {
  return X(`(home,kind,army,seed)=>{
  rsLook='mix'
  rsRoleOf=()=>kind
  const service=home==='Service'
  const c=ya(service?'militia':kind,service?'vale':home.toLowerCase(),Ui[army-1],
    kind==='villager'?2:1,seed & 3,0,kind==='villager',seed)
  return { unit:c,d:l0.get(c) }
}`)
}
