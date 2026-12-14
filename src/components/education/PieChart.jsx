import { useState } from 'react'
import { DISCIPLINES } from './streamData'

const N = DISCIPLINES.length
const RI = 50 // hub radius
const RO = 128 // pie radius
const H = 22 // slice height
const HUB = 40 // hub height
const PULL = 24 // how far the chosen slice slides out
const LIFT = 14 // and how far it rises

// Isometric kernel: +x runs down-right, +y down-left, +z up. The origin lands at (OX, OY) in the viewBox.
const C = Math.cos(Math.PI / 6)
const S = Math.sin(Math.PI / 6)
const OX = 230
const OY = 215
const P = (x, y, z) => [(x - y) * C + OX, (x + y) * S - z + OY]
const D = (x, y, z) => [(x - y) * C, (x + y) * S - z]
// Anything drawn inside a <g> with this transform lies flat on the plane.
const plane = (O, U, V) => {
  const o = P(...O)
  const u = D(...U)
  const v = D(...V)
  return `matrix(${u[0]} ${u[1]} ${v[0]} ${v[1]} ${o[0]} ${o[1]})`
}
const TOP = (x, y, z) => plane([x, y, z], [1, 0, 0], [0, 1, 0])

const rad = (deg) => (deg * Math.PI) / 180
const ground = (rho, deg) => [rho * Math.cos(rad(deg)), rho * Math.sin(rad(deg))]
const faces = (deg) => Math.cos(rad(deg)) + Math.sin(rad(deg)) > 0 // does a wall facing this way face the viewer?
const depth = (deg) => Math.cos(rad(deg)) + Math.sin(rad(deg))
const pt = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`

// A curved wall from angle a to b at radius rho, as a strip of flat facets.
function wall(rho, a, b, z0, z1, steps = 14) {
  const out = []
  for (let j = 0; j < steps; j++) {
    const m = a + ((b - a) * (j + 0.5)) / steps
    if (!faces(m)) continue
    const s0 = a + ((b - a) * j) / steps
    const s1 = a + ((b - a) * (j + 1)) / steps
    const [x0, y0] = ground(rho, s0)
    const [x1, y1] = ground(rho, s1)
    out.push([P(x0, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y0, z0)])
  }
  return out
}

// A flat side of a slice, running from the hub to the rim at one angle.
function radial(deg, z0, z1) {
  const [ix, iy] = ground(RI, deg)
  const [ox, oy] = ground(RO, deg)
  return [P(ix, iy, z1), P(ox, oy, z1), P(ox, oy, z0), P(ix, iy, z0)]
}

// The top of a slice, in ground-plane units, so it can sit on a TOP() plane.
function sector(a0, a1, ri, ro) {
  const [ax, ay] = ground(ro, a0)
  const [bx, by] = ground(ro, a1)
  const [cx, cy] = ground(ri, a1)
  const [dx, dy] = ground(ri, a0)
  return `M${ax} ${ay} A${ro} ${ro} 0 0 1 ${bx} ${by} L${cx} ${cy} A${ri} ${ri} 0 0 0 ${dx} ${dy}Z`
}
const arc = (a0, a1, rho) => {
  const [ax, ay] = ground(rho, a0)
  const [bx, by] = ground(rho, a1)
  return `M${ax} ${ay} A${rho} ${rho} 0 0 1 ${bx} ${by}`
}

// Soft shades of the brand indigo and violet: a top and a side for each slice, and a stronger pair for the chosen one.
const TOPS = ['#e0e7ff', '#ede9fe', '#e9d5ff', '#c7d2fe', '#ddd6fe', '#dbeafe']
const WALLS = ['#a5b4fc', '#c4b5fd', '#d8b4fe', '#a5b4fc', '#c4b5fd', '#93c5fd']
const ON_TOP = '#b4b9fb'
const ON_WALL = '#7c83f0'

const MIDS = DISCIPLINES.map((_, i) => -135 + 60 * i) // Science sits at the back, then clockwise

// One pressable slice: its walls, a top with ribs on it, and the icon.
function Slice({ i, on, down, onPress }) {
  const d = DISCIPLINES[i]
  const mid = MIDS[i]
  const a0 = mid - 30
  const a1 = mid + 30
  const mr = (RI + RO) / 2
  const [ix, iy] = ground(mr, mid)
  const [px, py] = D(Math.cos(rad(mid)) * PULL, Math.sin(rad(mid)) * PULL, LIFT)

  return (
    <g className="pie-slice" style={{ transform: on ? `translate(${px}px, ${py}px)` : 'none' }} onClick={() => onPress(i)}>
      <g className={`press ${down ? 'down' : ''} ${on ? 'on' : ''}`} style={{ '--top': on ? ON_TOP : TOPS[i], '--wall': on ? ON_WALL : WALLS[i] }}>
        {wall(RO, a0, a1, 0, H).map((w, k) => (
          <polygon key={k} className="face" points={w.map(pt).join(' ')} />
        ))}
        {faces(a0 - 90) && <polygon className="face" points={radial(a0, 0, H).map(pt).join(' ')} />}
        {faces(a1 + 90) && <polygon className="face" points={radial(a1, 0, H).map(pt).join(' ')} />}
        <g transform={TOP(0, 0, H)}>
          <path className="face top" d={sector(a0, a1, RI, RO)} />
          {[0.38, 0.62, 0.86].map((t) => (
            <path key={t} className="detail" d={arc(a0 + 4, a1 - 4, RI + (RO - RI) * t)} strokeDasharray={t === 0.62 ? 'none' : '2 5'} />
          ))}
          <g transform={`translate(${ix} ${iy}) rotate(${-45})`} />
        </g>
        <g transform={TOP(ix, iy, H)}>
          <d.Icon x={-13} y={-13} size={26} stroke={1.5} className="pie-icon" />
        </g>
      </g>
    </g>
  )
}

// A solid isometric pie chart you can press. The slice you press rises and slides out, and its name
// goes on the hub's screen. Keys 1-6 and the arrow keys do the same.
export default function PieChart({ active, setActive }) {
  const [down, setDown] = useState(-1)
  const d = DISCIPLINES[active]

  const choose = (i) => {
    setActive(i)
    setDown(i)
    setTimeout(() => setDown(-1), 110)
  }

  const onKeyDown = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const num = Number(e.key)
    if (num >= 1 && num <= N) choose(num - 1)
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') choose((active + 1) % N)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') choose((active + N - 1) % N)
    else return
    e.preventDefault()
  }

  const order = DISCIPLINES.map((_, i) => i).sort((p, q) => depth(MIDS[p]) - depth(MIDS[q]))
  const split = order.findIndex((i) => depth(MIDS[i]) > 0)
  const behind = split === -1 ? order : order.slice(0, split)
  const ahead = split === -1 ? [] : order.slice(split)

  return (
    <div className="pie-fig absolute inset-0 z-10">
      <style>{`
        .pie-fig { --line:#6f6cab; --detail:#ffffff; --live:#1a1650; }
        .pie-fig .face { fill:var(--wall, #dfe4fb); stroke:var(--line); stroke-width:1; vector-effect:non-scaling-stroke; stroke-linejoin:round; }
        .pie-fig .face.top { fill:var(--top, #f3f4ff); }
        .pie-fig .detail { fill:none; stroke:var(--detail); stroke-width:1; vector-effect:non-scaling-stroke; }
        .pie-fig .pie-icon { color:var(--line); }
        .pie-fig .pie-slice { cursor:pointer; transition:transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
        .pie-fig .press { transition:transform 60ms ease-out; }
        .pie-fig .press.down { transform:translateY(4px); }
        .pie-fig .press.down .face { stroke:var(--live); }
        .pie-fig .press.on .face { stroke:var(--live); }
        .pie-fig .press.on .detail { stroke:#ffffff; }
        .pie-fig .press.on .pie-icon { color:var(--live); }
        .pie-fig svg, .pie-fig svg:focus, .pie-fig svg:focus-visible { outline:none; }
        @media (prefers-reduced-motion: reduce) { .pie-fig .pie-slice { transition:none; } }
      `}</style>

      <svg
        viewBox="-30 -20 520 420"
        className="absolute inset-0 size-full"
        role="img"
        tabIndex={0}
        aria-label="STREAM pie chart. Press a slice, or keys 1 to 6, to choose Science, Technology, Reading, Engineering, Arts or Mathematics."
        onKeyDown={onKeyDown}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {/* floor plate with a ring of tick marks */}
        {wall(150, 0, 360, -8, 0, 36).map((w, k) => (
          <polygon key={k} className="face" points={w.map(pt).join(' ')} />
        ))}
        <g transform={TOP(0, 0, 0)}>
          <circle className="face top" r="150" />
          <circle className="detail" r="140" strokeDasharray="1 4" />
          {Array.from({ length: 36 }, (_, k) => {
            const [x0, y0] = ground(143, k * 10)
            const [x1, y1] = ground(150, k * 10)
            return <line key={k} className="detail" x1={x0} y1={y0} x2={x1} y2={y1} />
          })}
        </g>

        {behind.map((i) => (
          <Slice key={DISCIPLINES[i].name} i={i} on={i === active} down={i === down} onPress={choose} />
        ))}

        {/* hub: a short cylinder whose top is the screen */}
        <g>
          {wall(RI, 0, 360, 0, HUB, 28).map((w, k) => (
            <polygon key={k} className="face" points={w.map(pt).join(' ')} />
          ))}
          <g transform={TOP(0, 0, HUB)}>
            <circle className="face top" r={RI} />
            <circle className="detail" r={RI - 6} />
            <text x="0" y="-5" textAnchor="middle" dominantBaseline="middle" fontSize="22" fontWeight="700" fill="var(--live)">
              {d.name[0]}
            </text>
            <text x="0" y="13" textAnchor="middle" dominantBaseline="middle" fontSize="7.5" letterSpacing="1" fill="var(--live)">
              {d.name.toUpperCase()}
            </text>
          </g>
        </g>

        {ahead.map((i) => (
          <Slice key={DISCIPLINES[i].name} i={i} on={i === active} down={i === down} onPress={choose} />
        ))}

        {/* Invisible targets on each slice's resting footprint: pointing at one picks it. They stay put when a slice slides out, so the pick does not flicker. */}
        <g transform={TOP(0, 0, H)}>
          {DISCIPLINES.map((x, i) => (
            <path
              key={x.name}
              d={sector(MIDS[i] - 30, MIDS[i] + 30, RI, RO)}
              fill="transparent"
              style={{ cursor: 'pointer' }}
              onPointerEnter={() => i !== active && setActive(i)}
              onClick={() => choose(i)}
            />
          ))}
        </g>
      </svg>

      <p className="pointer-events-none absolute top-5 left-6 font-mono text-[13px] tracking-[0.14em] text-[#6b6d80] sm:top-6 sm:left-8">Fig 1</p>
      <p className="pointer-events-none absolute top-5 right-6 text-right font-mono text-[13px] tracking-[0.14em] text-[#6b6d80] uppercase sm:top-6 sm:right-8">
        STREAM pie
        <span className="mt-1 block text-[11px] tracking-[0.1em] text-[#9a9cae] normal-case">press a slice · keys 1–6</span>
      </p>
      <p aria-live="polite" className="pointer-events-none absolute right-6 bottom-[5.6rem] font-mono text-[12px] tracking-[0.1em] text-[#6b6d80] sm:right-8 sm:bottom-6">
        slice {active + 1} · {d.name.toLowerCase()}
      </p>
    </div>
  )
}
