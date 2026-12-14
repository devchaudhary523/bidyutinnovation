import { useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'

/* ---- isometric kernel: everything is a flat shape placed on a 3D plane ---- */
const C = Math.cos(Math.PI / 6)
const S = Math.sin(Math.PI / 6)
const OX = 135
const OY = 110
const P = (x, y, z) => [(x - y) * C + OX, (x + y) * S - z + OY]
const D = (x, y, z) => [(x - y) * C, (x + y) * S - z]
const plane = (O, U, V) => {
  const o = P(...O)
  const u = D(...U)
  const v = D(...V)
  return `matrix(${u[0]} ${u[1]} ${v[0]} ${v[1]} ${o[0]} ${o[1]})`
}
const TOP = (x, y, z) => plane([x, y, z], [1, 0, 0], [0, 1, 0])
const FRONT = (x, y, z) => plane([x, y, z], [1, 0, 0], [0, 0, -1])
const SIDE = (x, y, z) => plane([x, y, z], [0, -1, 0], [0, 0, -1])

// A box is its three visible faces.
function Box({ x, y, z, w, d, h, r = 0 }) {
  const rr = Math.min(r, h / 4)
  return (
    <>
      <g transform={SIDE(x + w, y + d, z + h)}>
        <rect className="face side" width={d} height={h} rx={rr} />
      </g>
      <g transform={FRONT(x, y + d, z + h)}>
        <rect className="face front" width={w} height={h} rx={rr} />
      </g>
      <g transform={TOP(x, y, z + h)}>
        <rect className="face top" width={w} height={d} rx={r} />
      </g>
    </>
  )
}

/* ---- the four steps, taken from the section copy ---- */
const STEPS = [
  { name: 'Understanding', skill: 'Handling robotic components', h: 50 },
  { name: 'Teaching', skill: 'Explaining technical concepts', h: 100 },
  { name: 'Confidence', skill: 'Demonstrating projects', h: 150 },
  { name: 'Future-Ready', skill: 'Conducting engaging classroom activities', h: 200, outcome: 'Creativity · critical thinking · problem-solving' },
]
const PITCH = 80
const BAR = 60
const STEP_MS = 3200

const css = `
.tcf { --body:#14141b; --deck:#1c1c27; --line:rgb(255 255 255 / .2); --detail:rgb(255 255 255 / .12); --live:#a5b4fc;
  --lit-side:#23265a; --lit-front:#2f3478; --lit-top:#4c52b5; }
.tcf .face { fill:var(--body); stroke:var(--line); stroke-width:1; vector-effect:non-scaling-stroke; stroke-linejoin:round; transition:fill .5s, stroke .5s; }
.tcf .face.top { fill:var(--deck); }
.tcf .detail { fill:none; stroke:var(--detail); stroke-width:1; vector-effect:non-scaling-stroke; }
.tcf .press { cursor:pointer; transition:transform 60ms ease-out; }
.tcf .press.down { transform:translateY(4px); }
.tcf .press:hover .face { stroke:rgb(255 255 255 / .4); }
.tcf .lit .face { stroke:var(--live); }
.tcf .lit .face.side { fill:var(--lit-side); }
.tcf .lit .face.front { fill:var(--lit-front); }
.tcf .lit .face.top { fill:var(--lit-top); }
.tcf .lit { filter:drop-shadow(0 0 10px rgb(129 140 248 / .4)); }
.tcf .label { fill:rgb(255 255 255 / .55); font-size:7.5px; font-weight:500; transition:fill .5s; }
.tcf .lit .label { fill:#fff; }
.tcf .num { fill:rgb(255 255 255 / .5); font-size:15px; font-weight:600; transition:fill .5s; }
.tcf .lit .num { fill:#fff; }
.tcf .pulse { fill:none; stroke:var(--live); stroke-width:1.5; vector-effect:non-scaling-stroke; animation:tcf-pulse 1.8s ease-in-out infinite; }
@keyframes tcf-fill { from { transform:scaleX(0) } to { transform:scaleX(1) } }
@keyframes tcf-pulse { 0%,100% { opacity:.2 } 50% { opacity:1 } }
@media (prefers-reduced-motion: reduce) { .tcf .pulse { animation:none; opacity:.8 } .tcf .press { transition:none } }
`

function Figure({ level, pressed, onPress }) {
  const onKey = (e) => {
    if (e.key >= '1' && e.key <= '4') onPress(Number(e.key) - 1)
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onPress(Math.min(level + 1, STEPS.length - 1))
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onPress(Math.max(level - 1, 0))
    else return
    e.preventDefault()
  }
  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      tabIndex={0}
      onKeyDown={onKey}
      aria-label="Isometric rising steps: Understanding, Teaching, Confidence and Future-Ready. Press a step, or keys 1 to 4, to see the skill it stands for."
      className="w-full rounded-[12px] outline-none"
    >
      {/* base slab with a grid */}
      <Box x={-30} y={-30} z={-10} w={360} d={120} h={10} r={4} />
      <g transform={TOP(-30, -30, 0)}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line key={`v${i}`} className="detail" x1={i * 40} y1="0" x2={i * 40} y2="120" />
        ))}
        {[1, 2, 3].map((i) => (
          <line key={`h${i}`} className="detail" x1="0" y1={i * 30} x2="360" y2={i * 30} />
        ))}
      </g>

      {STEPS.map((s, i) => {
        const x = i * PITCH
        const on = i === level
        return (
          <g
            key={s.name}
            className={`press${pressed === i ? ' down' : ''}${on ? ' lit' : ''}`}
            data-step={i}
            onClick={() => onPress(i)}
          >
            <Box x={x} y={0} z={0} w={BAR} d={BAR} h={s.h} r={3} />
            <g transform={FRONT(x, BAR, s.h)}>
              <text className="label" x="6" y="16">{s.name}</text>
            </g>
            <g transform={TOP(x, 0, s.h)}>
              <text className="num" x="9" y="35">{`0${i + 1}`}</text>
              {i === level && <rect className="pulse" x="3" y="3" width={BAR - 6} height={BAR - 6} rx="4" />}
            </g>
          </g>
        )
      })}
    </svg>
  )
}

export default function TeacherConfidence() {
  const [level, setLevel] = useState(0)
  const [pressed, setPressed] = useState(-1)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Each tab fills like a progress bar; when it is full the next step takes over, and after the last it starts again.
  const next = () => setLevel((l) => (l + 1) % STEPS.length)

  const press = (i) => {
    setLevel(i)
    setPressed(i)
    setTimeout(() => setPressed(-1), 110)
  }

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="teacher-confidence" className="bg-white px-5 py-16 text-[#111] sm:px-10 lg:px-16 lg:py-24">
        <motion.div
          {...blurInView}
          className="tcf relative mx-auto max-w-[80rem] overflow-hidden rounded-[20px] bg-[#0a0a0f] px-5 py-10 text-cream sm:px-10 lg:px-14 lg:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(60% 55% at 12% 100%, rgb(79 70 229 / 0.28), transparent 70%), radial-gradient(45% 40% at 70% 35%, rgb(255 255 255 / 0.05), transparent 70%)' }}
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
            <div>
              <p className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                Teacher Confidence
              </p>
              <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance text-white">
                Building Confident &amp; <span className="text-[#a5a0ff]">Future&#8209;Ready Educators</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
                Our practical training programmes help educators build confidence in handling robotic components, explaining technical
                concepts, demonstrating projects, and conducting engaging classroom activities. With structured teaching resources and
                implementation guidance, teachers can create meaningful learning experiences that encourage creativity, critical thinking,
                and problem-solving.
              </p>
            </div>

            <div className="min-w-0">
              <div>
                <Figure level={level} pressed={pressed} onPress={press} />
              </div>

            {/* the steps double as progress bars */}
            <div role="tablist" aria-label="Steps" className="mt-3 grid grid-cols-4 gap-2">
              {STEPS.map((st, i) => {
                const on = i === level
                return (
                  <button
                    key={st.name}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => press(i)}
                    className="group cursor-pointer text-left"
                  >
                    <span className="block h-1 overflow-hidden rounded-full bg-white/12">
                      <span
                        className="block h-full origin-left rounded-full bg-[#a5b4fc]"
                        style={{
                          transform: i < level || (on && reduced) ? 'scaleX(1)' : 'scaleX(0)',
                          animation: on && !reduced ? `tcf-fill ${STEP_MS}ms linear forwards` : 'none',
                        }}
                        onAnimationEnd={on ? next : undefined}
                      />
                    </span>
                    <span className={`mt-2 block truncate text-[11px] font-medium transition-colors duration-300 ${on ? 'text-white' : 'text-white/45 group-hover:text-white/70'}`}>{st.name}</span>
                  </button>
                )
              })}
            </div>

            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  )
}
