// Turns a photo into particle targets: where each dot sits and what colour it is.

const SAMPLE_HEIGHT = 560

// Logo indigo ramp, from shadow to highlight.
const RAMP = [
  [0.19, 0.16, 0.55],
  [0.31, 0.27, 0.9], // #4f46e5
  [0.51, 0.55, 0.97],
  [0.93, 0.94, 1.0],
]

function ramp(t) {
  const x = Math.min(Math.max(t, 0), 0.999) * (RAMP.length - 1)
  const i = Math.floor(x)
  const f = x - i
  return RAMP[i].map((v, k) => v + (RAMP[i + 1][k] - v) * f)
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Could not load ${src}`))
    img.src = src
  })
}

// edge: how strongly dots gather on outlines.
// detailed: spread dots evenly and let their brightness draw the picture.
// contrast: above 1 separates light and dark.  fade: dissolve a cropped bottom edge.
// trim: pixels shaved off the outline, to drop ragged cut-out fringes.
export async function sampleImage(options, count) {
  const { src, edge: edgeWeight = 2.4, detailed = false, contrast = 1, trim = 0 } = options
  const { fade: fadeBottom = true, resolution = SAMPLE_HEIGHT } = options
  const img = await loadImage(src)
  const h = resolution
  const w = Math.round((img.width / img.height) * h)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)

  const alpha = (x, y) => data[(y * w + x) * 4 + 3] / 255
  const light = (x, y) => {
    const i = (y * w + x) * 4
    return ((0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255) * (data[i + 3] / 255)
  }

  const inside = (x, y) =>
    alpha(x, y) > 0.8 &&
    (!trim ||
      (alpha(Math.max(x - trim, 0), y) > 0.8 &&
        alpha(Math.min(x + trim, w - 1), y) > 0.8 &&
        alpha(x, Math.max(y - trim, 0)) > 0.8 &&
        alpha(x, Math.min(y + trim, h - 1)) > 0.8))

  // Each opaque pixel gets a weight. Outlines and glowing details attract more
  // dots, which is what keeps the shape readable.
  const cumulative = new Float64Array(w * h)
  let total = 0
  let minX = w, maxX = 0, minY = h, maxY = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (x > 0 && y > 0 && x < w - 1 && y < h - 1 && inside(x, y)) {
        const i = (y * w + x) * 4
        const max = Math.max(data[i], data[i + 1], data[i + 2])
        const min = Math.min(data[i], data[i + 1], data[i + 2])
        const saturation = (max - min) / 255
        const edge =
          Math.abs(light(x + 1, y) - light(x - 1, y)) + Math.abs(light(x, y + 1) - light(x, y - 1))
        total += detailed ? 1 : 0.12 + light(x, y) * 0.35 + Math.min(edge, 1) * edgeWeight + saturation * 1.5
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
      cumulative[y * w + x] = total
    }
  }

  const boxW = maxX - minX
  const boxH = maxY - minY
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  for (let n = 0; n < count; n++) {
    // Detailed pictures step evenly through the pixels; others pick at random.
    const target = (detailed ? (n + Math.random()) / count : Math.random()) * total
    let lo = 0
    let hi = cumulative.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (cumulative[mid] < target) lo = mid + 1
      else hi = mid
    }
    const x = lo % w
    const y = Math.floor(lo / w)
    const l = light(x, y)
    const i = lo * 4
    const blueGlow = Math.max(0, data[i + 2] - data[i]) / 255

    // Units are "image heights", centred on the subject.
    positions[n * 3] = (x + Math.random() - 0.5 - (minX + boxW / 2)) / boxH
    positions[n * 3 + 1] = -(y + Math.random() - 0.5 - (minY + boxH / 2)) / boxH
    positions[n * 3 + 2] = (l - 0.5) * 0.12 + (Math.random() - 0.5) * 0.03

    const shade = Math.min(Math.max(0.55 + (l - 0.55) * contrast, 0), 1)
    const colour = ramp(0.12 + shade * 0.8 + blueGlow * 0.5)
    // In detailed pictures dark areas are also dimmer, so features stand out.
    const dim = detailed ? Math.min(1, 0.4 + shade * shade * 1.1 + blueGlow) : 1
    // Dissolve the bottom edge, where a photo is cropped.
    const fromBottom = (maxY - y) / boxH
    const fade = fadeBottom ? Math.min(1, 0.15 + fromBottom * 7) : 1
    colors[n * 3] = colour[0] * fade * dim
    colors[n * 3 + 1] = colour[1] * fade * dim
    colors[n * 3 + 2] = colour[2] * fade * dim
  }

  return { positions, colors, aspect: boxW / boxH }
}
