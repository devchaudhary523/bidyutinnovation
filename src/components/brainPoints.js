// Scatters points over a brain shape built from simple solids, so no model file
// is needed. x runs from the front (-) to the back (+), y is up, z is sideways.

const hash = (x, y, z) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453
  return n - Math.floor(n)
}

const mix = (a, b, t) => a + (b - a) * t
const smooth = (t) => t * t * (3 - 2 * t)

// Smooth random field between -1 and 1.
const noise = (x, y, z) => {
  const i = Math.floor(x)
  const j = Math.floor(y)
  const k = Math.floor(z)
  const u = smooth(x - i)
  const v = smooth(y - j)
  const w = smooth(z - k)
  const row = (dy, dz) => mix(hash(i, j + dy, k + dz), hash(i + 1, j + dy, k + dz), u)
  return mix(mix(row(0, 0), row(1, 0), v), mix(row(0, 1), row(1, 1), v), w) * 2 - 1
}

const ellipsoid = (x, y, z, rx, ry, rz) => {
  const k0 = Math.hypot(x / rx, y / ry, z / rz)
  const k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz))
  return (k0 * (k0 - 1)) / (k1 || 1)
}

const blend = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

// 1 along the winding grooves of the cortex, 0 on the ridges between them.
const groove = (x, y, z) => {
  const wx = x + noise(x * 2.1, y * 2.1, z * 2.1) * 0.22
  const wy = y + noise(y * 2.3 + 7, z * 2.3, x * 2.3) * 0.22
  return Math.max(0, 1 - Math.abs(noise(wx * 4.2, wy * 4.2, z * 4.2)) * 5.5)
}

const cortex = (x, y, z) => {
  const side = Math.abs(z)
  const top = ellipsoid(x, y - 0.14, side - 0.3, 1.22, 0.8, 0.52)
  const underside = -(y + 0.24 - x * 0.06) // flattens the bottom
  const lobe = ellipsoid(x + 0.22, y + 0.3 - (x + 0.22) * 0.16, side - 0.46, 0.7, 0.3, 0.34)
  return blend(Math.max(top, underside), lobe, 0.1) + groove(x, y, z) * 0.045
}

const cerebellum = (x, y, z) => ellipsoid(x - 0.72, y + 0.43, Math.abs(z) - 0.24, 0.46, 0.29, 0.38)

const stem = (x, y, z) => {
  const t = Math.min(1, Math.max(0, (-0.15 - y) / 0.95))
  return Math.hypot(x - (0.2 + t * 0.24), y - (-0.15 - t * 0.95), z) - (0.17 - t * 0.06)
}

const shape = (x, y, z) => Math.min(cortex(x, y, z), cerebellum(x, y, z), stem(x, y, z))

// Returns positions, outward directions and how brightly each point is lit.
export function brainPoints(count) {
  const positions = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  const lines = new Float32Array(count)
  const e = 0.012

  for (let n = 0; n < count; ) {
    let x = Math.random() * 2.7 - 1.35
    let y = Math.random() * 2.2 - 1.2
    let z = Math.random() * 1.8 - 0.9
    let d = shape(x, y, z)
    if (Math.abs(d) > 0.16) continue

    // Slide the point onto the surface.
    let nx = 0
    let ny = 0
    let nz = 0
    for (let step = 0; step < 3; step++) {
      nx = shape(x + e, y, z) - d
      ny = shape(x, y + e, z) - d
      nz = shape(x, y, z + e) - d
      const length = Math.hypot(nx, ny, nz) || 1
      nx /= length
      ny /= length
      nz /= length
      x -= nx * d
      y -= ny * d
      z -= nz * d
      d = shape(x, y, z)
    }
    if (Math.abs(d) > 0.02) continue

    positions.set([x, y, z], n * 3)
    normals.set([nx, ny, nz], n * 3)
    if (cerebellum(x, y, z) < 0.02) lines[n] = Math.sin(y * 62 + x * 9) > 0.55 ? 0.8 : 0.15
    else if (stem(x, y, z) < 0.02) lines[n] = 0.3
    else lines[n] = groove(x, y, z)
    n++
  }

  return { positions, normals, lines }
}
