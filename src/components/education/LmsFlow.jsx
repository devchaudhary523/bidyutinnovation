import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { IconBook2, IconChalkboard, IconChartBar, IconClipboardCheck, IconLayoutDashboard, IconVideo } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'
import { SITE } from '../../links'

const AUTOPLAY_MS = 3600

// Sample figures for the mock dashboard: they illustrate the screens, they are not real school data.
const LMS_ROLES = [
  {
    name: 'Digital Lessons & Learning Resources',
    desc: 'Structured educational content supporting grade-wise learning objectives.',
    Icon: IconBook2,
    view: 'Lessons',
    stats: [['Lessons', '48'], ['Units', '12'], ['Completed', '72%']],
    rows: [['Robotics Basics', 78], ['Coding with Scratch', 92], ['STREAM Project', 55]],
  },
  {
    name: 'Project Demonstrations & Video Tutorials',
    desc: 'Step-by-step project guidance and supporting digital resources.',
    Icon: IconVideo,
    view: 'Projects',
    stats: [['Videos', '36'], ['Projects', '14'], ['Watched', '64%']],
    rows: [['Line-following robot', 85], ['Smart dustbin', 60], ['Weather station', 73]],
  },
  {
    name: 'Assessments & Learning Activities',
    desc: 'Quizzes, worksheets, and activities to reinforce concepts.',
    Icon: IconClipboardCheck,
    view: 'Assessments',
    stats: [['Quizzes', '18'], ['Worksheets', '24'], ['Avg score', '82%']],
    rows: [['Robotics quiz', 88], ['AI basics worksheet', 71], ['Coding challenge', 93]],
  },
  {
    name: 'Teacher Resources & Academic Support',
    desc: 'Resources supporting lesson planning and curriculum implementation.',
    Icon: IconChalkboard,
    view: 'Teacher',
    stats: [['Lesson plans', '30'], ['Guides', '12'], ['Resources', '55']],
    rows: [['Grade 6 plan', 84], ['Grade 7 plan', 76], ['Grade 8 plan', 90]],
  },
]

const NAV = [IconLayoutDashboard, IconBook2, IconClipboardCheck, IconChartBar]

// Elbow connectors from each role card down into the dashboard (1200 x 110 box).
const LINE_H = 110
const lineFor = (i) => {
  const x = 150 + 300 * i
  const dir = x < 600 ? 1 : -1
  const end = x < 600 ? 584 : 616
  return `M${x} 0 V44 Q${x} 62 ${x + 18 * dir} 62 H${end} Q600 62 600 80 V${LINE_H}`
}

function Mockup({ role, title, body }) {
  return (
    <div className="relative mx-auto w-full max-w-[46rem] overflow-hidden rounded-[14px] border border-white/20 bg-white/[0.08] shadow-[0_30px_80px_-20px_rgba(10,6,40,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-white/[0.12] to-transparent" />
      {/* title bar */}
      <div className="relative flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-white/25" />
          <i className="size-2.5 rounded-full bg-white/25" />
          <i className="size-2.5 rounded-full bg-white/25" />
        </span>
        <span className="text-xs font-medium tracking-wide text-white/80">{title}</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={role.view}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="ml-auto rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#c7c3ff] uppercase"
          >
            {role.view}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative flex">
        {/* side nav */}
        <div aria-hidden="true" className="hidden w-14 shrink-0 flex-col items-center gap-3 border-r border-white/10 py-4 sm:flex">
          {NAV.map((Icon, i) => (
            <span key={i} className={`grid size-9 place-items-center rounded-[8px] ${i === 0 ? 'bg-white/15 text-white' : 'text-white/40'}`}>
              <Icon size={18} stroke={1.75} />
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1 p-4 sm:p-5">
          {body ? (
            body(role)
          ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={role.name}
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
              transition={{ duration: 0.35 }}
            >
              <div className="grid grid-cols-3 gap-2.5">
                {role.stats.map(([label, value]) => (
                  <div key={label} className="rounded-[8px] border border-white/10 bg-white/[0.07] px-3 py-2.5">
                    <p className="text-[10px] tracking-wide text-white/55 uppercase">{label}</p>
                    <p className="mt-1 text-xl leading-none font-medium text-white">{value}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-4 space-y-3">
                {role.rows.map(([label, pct], r) => (
                  <li key={label}>
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="text-white/85">{label}</span>
                      <span className="font-mono text-white/55">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.1 + r * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-linear-to-r from-[#818cf8] to-[#c4b5fd]"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          )}
        </div>
      </div>
      <span className="sr-only">Showing the {role.view.toLowerCase()}</span>
    </div>
  )
}

// The wording above the panel can be changed per page; the defaults are the Education page's.
export default function LmsFlow({
  id = 'lms',
  pill = 'Innovation LMS',
  title = (
    <>
      Innovative learning with{' '}
      <span className="bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">robotics &amp; AI.</span>
    </>
  ),
  text = 'Bidyut Innovation’s Learning Management System supports structured Robotics, AI, Coding, and STREAM Education through accessible digital learning resources. The platform helps educators deliver consistent learning experiences while providing students with resources that support classroom instruction and hands-on projects.',
  roles = LMS_ROLES,
  panelTitle = 'Bidyut LMS',
  body,
  showCards = true,
  compactTitle = false,
  buttons = true,
  showDesc = false,
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (paused || reduced) return
    const id = setTimeout(() => setActive((a) => (a + 1) % roles.length), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [active, paused, reduced, roles.length])

  return (
    <MotionConfig reducedMotion="user">
      <section id={id} className="bg-white px-5 py-20 text-[#111] sm:px-10 lg:px-16 lg:py-28">
        <div className={`mx-auto text-center ${compactTitle ? 'max-w-5xl' : 'max-w-3xl'}`}>
          <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium tracking-normal text-[#111] normal-case">
            {pill}
          </motion.p>
          <motion.h2 {...blurInView} custom={0.15} className={`mt-5 font-medium tracking-tight text-balance ${compactTitle ? 'text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1]' : 'text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.05]'}`}>
            {title}
          </motion.h2>
          <motion.p {...blurInView} custom={0.3} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#5b5d6e]">
            {text}
          </motion.p>
          {buttons && (
          <motion.div {...blurInView} custom={0.45} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={`${SITE}/lms`} className="rounded-[4px] border border-[#d9d9e4] bg-white px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-[#111] uppercase transition-colors hover:border-[#4f46e5] hover:text-[#4f46e5]">
              Explore Our Learning Platform
            </a>
            <a href={`${SITE}/lms`} className="rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark">
              Login to LMS
            </a>
          </motion.div>
          )}
        </div>

        <motion.div
          {...blurInView}
          custom={0.2}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto mt-14 max-w-[80rem] overflow-hidden rounded-[20px] bg-[#0a0a0f] px-5 py-10 text-cream sm:px-8 lg:mt-16 lg:px-12 lg:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(60% 55% at 12% 100%, rgb(79 70 229 / 0.28), transparent 70%), radial-gradient(45% 40% at 50% 38%, rgb(255 255 255 / 0.05), transparent 70%)' }}
          />

          {showCards && (
          <ul className="relative mx-auto grid max-w-[62rem] gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {roles.map((r, i) => {
              const on = i === active
              return (
                <li key={r.name}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    className="flex h-full w-full cursor-pointer flex-col items-start gap-4 rounded-[10px] border bg-white/[0.06] px-5 py-5 text-left backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-500"
                    style={{
                      borderColor: on ? '#a5b4fc' : 'rgb(255 255 255 / 0.15)',
                      backgroundColor: on ? 'rgb(129 140 248 / 0.16)' : undefined,
                      boxShadow: on ? '0 0 30px -8px rgb(129 140 248 / 0.7)' : 'none',
                    }}
                  >
                    <span className={`grid size-11 shrink-0 place-items-center rounded-[8px] transition-colors duration-500 ${on ? 'bg-[#a5b4fc] text-[#120d33]' : 'bg-white/10 text-white/80'}`}>
                      <r.Icon size={24} stroke={1.6} />
                    </span>
                    <span className="block text-[0.95rem] leading-snug font-medium text-white">{r.name}</span>
                    {showDesc && <span className="block text-[13px] leading-relaxed text-white/60">{r.desc}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
          )}

          {showCards && (
          <svg aria-hidden="true" viewBox={`0 0 1200 ${LINE_H}`} preserveAspectRatio="none" className="relative mx-auto hidden w-full max-w-[62rem] lg:block" style={{ height: LINE_H }}>
            {roles.map((r, i) => {
              const on = i === active
              return (
                <g key={r.name}>
                  <path d={lineFor(i)} fill="none" stroke={on ? '#a5b4fc' : 'rgb(255 255 255 / 0.2)'} strokeWidth={on ? 1.75 : 1} vectorEffect="non-scaling-stroke" style={{ transition: 'stroke 0.5s' }} />
                  {!reduced && (
                    <circle r={on ? 4.5 : 3} fill="#e0e7ff" opacity={on ? 1 : 0.5}>
                      <animateMotion dur="3.4s" begin={`${i * 0.55}s`} repeatCount="indefinite" path={lineFor(i)} />
                    </circle>
                  )}
                </g>
              )
            })}
          </svg>
          )}

          <div className={`relative ${showCards ? 'mt-8 lg:mt-0' : ''}`}>
            <Mockup role={roles[active]} title={panelTitle} body={body} />
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  )
}
