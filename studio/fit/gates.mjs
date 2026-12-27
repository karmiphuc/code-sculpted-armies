// Camera stops align each face at the orbital line for the two reference views.
export function gates(D) {
  const [cx, , , eye, chin, s] = D.frame
  const [cornea, sideEye, , , , sideChin] = D.side
  const sz = ((chin - eye) * s) / (sideChin - sideEye)
  const y = (D.eyeHeight ?? 164.56) - 164.2
  return [
    {
      quality: 'model',
      yaw: 0,
      pitch: 0,
      offset: (280 - cx) * s,
      pan: y + (eye - 1120 / 3) * s,
      fov: 0.5,
      height: ((s * 2240) / 3) * 1.0019,
    },
    { quality: 'clay', fov: 0.5, yaw: -0.646, pitch: 0.029, offset: 0, pan: -0.57, height: 34.25 },
    {
      quality: 'model',
      yaw: -Math.PI / 2,
      pitch: 0,
      offset: (D.eyeZ ?? 7.42) + (840 - cornea) * sz - 1,
      pan: y + (sideEye - 1120 / 3) * sz,
      fov: 0.5,
      height: ((sz * 2240) / 3) * 1.00047,
    },
  ]
}
