import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { IconBook2, IconBulb, IconListCheck, IconPlayerPlay, IconTools, IconUsers } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'
import Aurora from '../Aurora'
import Constellation from '../Constellation'

const AUTOPLAY_MS = 2200

const ITEMS = [
  { title: 'Curriculum & Books', text: 'Grade-wise lessons, learning outcomes and structured educational materials.', Icon: IconBook2 },
  { title: 'Hands-On Projects', text: 'Practical robotics, engineering, electronics and coding activities.', Icon: IconTools },
  { title: 'Digital Learning', text: 'Educational videos, project demonstrations and LMS resources.', Icon: IconPlayerPlay },
  { title: 'Worksheets & Assessments', text: 'Activities, quizzes, challenges and learning evaluations.', Icon: IconListCheck },
  { title: 'Design Thinking', text: 'Creative challenges encouraging innovation and problem-solving.', Icon: IconBulb },
  { title: 'Teacher Resources', text: 'Lesson planning, classroom guidance and implementation support.', Icon: IconUsers },
]

export default function CurriculumIncludes() {
  const [active, setActive] = useState(0)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // A light travels through the cards one by one; pointing at a card moves it there.
  useEffect(() => {
    if (reduced) return
    const id = setTimeout(() => setActive((a) => (a + 1) % ITEMS.length), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [active, reduced])

  // The soft glow inside a card follows the pointer.
  const follow = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="curriculum-includes" className="relative overflow-hidden bg-night px-5 py-20 text-cream sm:px-10 lg:px-16 lg:py-28">
        <Aurora />
        <Constellation />
        <div className="relative mx-auto max-w-[80rem]">
          <div className="max-w-3xl">
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium tracking-normal text-white normal-case backdrop-blur-sm">
              What our curriculum includes
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
              More Than a Curriculum –<span className="block text-[#a5a0ff]">A Complete Learning Experience</span>
            </motion.h2>
            <motion.p {...blurInView} custom={0.3} className="mt-6 max-w-2xl text-base leading-relaxed text-cream/70">
              Our curriculum combines structured academic content with hands-on learning, digital resources, and practical assessments to
              support meaningful classroom implementation.
            </motion.p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {ITEMS.map((item, i) => {
              const on = i === active
              return (
                <motion.li key={item.title} {...blurInView} custom={i * 0.06}>
                  <div
                    onPointerEnter={() => setActive(i)}
                    onPointerMove={follow}
                    className="group relative h-full overflow-hidden rounded-[14px] border bg-white/[0.04] p-6 transition-[border-color,background-color,box-shadow,transform] duration-500"
                    style={{
                      borderColor: on ? '#a5b4fc' : 'rgb(255 255 255 / 0.12)',
                      backgroundColor: on ? 'rgb(129 140 248 / 0.12)' : undefined,
                      boxShadow: on ? '0 0 36px -10px rgb(129 140 248 / 0.7)' : 'none',
                      transform: on ? 'translateY(-4px)' : 'none',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: 'radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgb(165 180 252 / 0.18), transparent 70%)' }}
                    />
                    <span className={`relative grid size-11 place-items-center rounded-[8px] transition-colors duration-500 ${on ? 'bg-[#a5b4fc] text-[#120d33]' : 'bg-white/10 text-white/80'}`}>
                      <item.Icon size={22} stroke={1.6} />
                    </span>
                    <h3 className="relative mt-5 text-lg font-medium tracking-tight text-white">{item.title}</h3>
                    <p className={`relative mt-2 text-[15px] leading-relaxed transition-colors duration-500 ${on ? 'text-white/80' : 'text-white/55'}`}>{item.text}</p>
                    {/* progress line that fills while this card is lit */}
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
                      {on && !reduced && <span key={active} className="block h-full origin-left bg-[#a5b4fc]" style={{ animation: `inc-fill ${AUTOPLAY_MS}ms linear forwards` }} />}
                    </span>
                  </div>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </section>
      <style>{`@keyframes inc-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </MotionConfig>
  )
}
