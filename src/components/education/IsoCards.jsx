// Three small isometric plates in the style of the Education page cards (lavender grid, purple linework).
const C = Math.cos(Math.PI / 6)
const S = 0.5
const LINE = '#6d4be0'
const DARK = '#5b3fd6'

const make = (OX, OY) => {
  const P = (x, y, z) => [(x - y) * C + OX, (x + y) * S - z + OY]
  const D = (x, y, z) => [(x - y) * C, (x + y) * S - z]
  const plane = (O, U, V) => {
    const o = P(...O), u = D(...U), v = D(...V)
    return `matrix(${u[0]} ${u[1]} ${v[0]} ${v[1]} ${o[0]} ${o[1]})`
  }
  return { P, plane }
}

const pts = (P, list) => list.map((p) => P(...p).join(',')).join(' ')

// A box: top, left (y = max) and right (x = max) faces.
function Box({ P, x, y, z, w, d, h, top = '#f6f2ff', left = '#e4daff', right = '#d2c3fb' }) {
  const o = { stroke: LINE, strokeWidth: 1.6, strokeLinejoin: 'round' }
  return (
    <g>
      <polygon {...o} fill={right} points={pts(P, [[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]])} />
      <polygon {...o} fill={left} points={pts(P, [[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]])} />
      <polygon {...o} fill={top} points={pts(P, [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} />
    </g>
  )
}

// Draws the same flat shape on several heights so it reads as a solid slab.
function Extrude({ plane, x, y, z, height, children }) {
  const layers = []
  for (let k = 0; k <= height; k += 2) layers.push(k)
  return layers.map((k) => (
    <g key={k} transform={plane([x, y, z + k], [0, -1, 0], [1, 0, 0])}>
      {children(k === layers[layers.length - 1])}
    </g>
  ))
}

function Backdrop({ plane }) {
  const lines = []
  for (let i = -1200; i <= 1600; i += 50) {
    lines.push(<line key={`a${i}`} x1={i} y1={-1200} x2={i} y2={1600} />, <line key={`b${i}`} x1={-1200} y1={i} x2={1600} y2={i} />)
  }
  return (
    <g transform={plane([0, 0, 0], [1, 0, 0], [0, 1, 0])} stroke="#e7e1f8" strokeWidth="1" vectorEffect="non-scaling-stroke">
      {lines}
    </g>
  )
}

function Gear({ cx, cy, r }) {
  const teeth = 10
  const pts = []
  for (let i = 0; i < teeth * 4; i++) {
    const a = (i / (teeth * 4)) * Math.PI * 2
    const big = Math.floor((i + 1) / 2) % 2 === 0
    const rr = big ? r + 12 : r
    pts.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`)
  }
  return pts.join(' ')
}

function Kg12() {
  const { P, plane } = make(560, 330)
  return (
    <>
      <Backdrop plane={plane} />
      <Box P={P} x={0} y={0} z={0} w={120} d={330} h={30} />
      <Extrude plane={plane} x={14} y={316} z={30} height={30}>
        {(top) => (
          <text x="0" y="88" fontSize="104" fontWeight="800" letterSpacing="5" fill={top ? '#fff' : '#b9a6f5'} stroke={top ? DARK : LINE} strokeWidth={top ? 3 : 2} strokeLinejoin="round" paintOrder="stroke">
            KG–12
          </text>
        )}
      </Extrude>
    </>
  )
}

function Projects() {
  const { P, plane } = make(450, 380)
  const studs = (x, y, z, w, d, cols, rows) => {
    const out = []
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const cx = x + ((i + 0.5) * w) / cols
        const cy = y + ((j + 0.5) * d) / rows
        out.push(
          <g key={`${i}${j}`}>
            {[0, 2, 4, 6, 8].map((k) => (
              <g key={k} transform={plane([cx, cy, z + k], [1, 0, 0], [0, 1, 0])}>
                <circle r="11" fill={k === 8 ? '#fff' : '#cdbdf8'} stroke={LINE} strokeWidth="1.4" />
              </g>
            ))}
          </g>,
        )
      }
    return out
  }
  return (
    <>
      <Backdrop plane={plane} />
      <Box P={P} x={0} y={0} z={0} w={300} d={300} h={26} />
      <Box P={P} x={30} y={30} z={26} w={120} d={80} h={50} top="#efe8ff" />
      {studs(30, 30, 76, 120, 80, 3, 2)}
      <Box P={P} x={30} y={150} z={26} w={80} d={120} h={80} top="#e9e0ff" left="#d9ccfc" right="#c6b4f8" />
      {studs(30, 150, 106, 80, 120, 2, 3)}
      <Box P={P} x={165} y={170} z={26} w={110} d={110} h={30} top="#f6f2ff" />
      {studs(165, 170, 56, 110, 110, 2, 2)}
      <Extrude plane={plane} x={225} y={70} z={26} height={36}>
        {(top) => <polygon points={Gear({ cx: 0, cy: 0, r: 42 })} fill={top ? '#fff' : '#b9a6f5'} stroke={top ? DARK : LINE} strokeWidth="2.4" strokeLinejoin="round" />}
      </Extrude>
      <g transform={plane([225, 70, 62], [1, 0, 0], [0, 1, 0])}>
        <circle r="14" fill="#efe8ff" stroke={DARK} strokeWidth="2.4" />
      </g>
    </>
  )
}

export function Kg12Art() {
  return (
    <svg viewBox="160 85 620 620" role="img" aria-label="The text KG–12 in purple isometric lettering on a raised plate" className="size-full">
      <rect width="900" height="900" fill="#faf8ff" />
      <Kg12 />
    </svg>
  )
}

export function ProjectsArt() {
  return (
    <svg viewBox="105 155 690 690" role="img" aria-label="Building bricks and a gear on a raised plate" className="size-full">
      <rect width="900" height="900" fill="#faf8ff" />
      <Projects />
    </svg>
  )
}
