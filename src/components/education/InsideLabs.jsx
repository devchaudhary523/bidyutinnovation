import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'
import Aurora from '../Aurora'

const AUTOPLAY_MS = 4000

const PHOTOS = [
  { src: '/education/lab-gallery/teacher-led-robotics-class-1.webp', title: 'Teacher guiding students in the robotics lab' },
  { src: '/education/lab-gallery/teacher-led-robotics-class-2.webp', title: 'Instructor conducting a robotics session' },
  { src: '/education/lab-gallery/educators-building-model.webp', title: 'Educators collaborating on a hands-on robotics activity' },
  { src: '/education/lab-gallery/students-in-robotics-lab.webp', title: 'Students building a robotics project together' },
  { src: '/education/lab-gallery/students-pneumatics-project.webp', title: 'A pneumatics project in progress' },
  { src: '/education/lab-gallery/students-with-humanoid-robot.webp', title: 'Students with a humanoid robot' },
  { src: '/education/lab-gallery/pavilion-of-future-lab.webp', title: 'The Pavilion of the Future learning environment' },
]
const N = PHOTOS.length

// How far card i sits from the front one, going the short way round: -N/2 .. N/2.
const offsetOf = (i, active) => ((((i - active + N / 2) % N) + N) % N) - N / 2

export default function InsideLabs() {
  const [{ active, prev }, setPos] = useState({ active: 0, prev: 0 })
  const [paused, setPaused] = useState(false)
  const go = (i) => setPos((s) => ({ active: (i + N) % N, prev: s.active }))
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Moves on by itself; the clock restarts whenever a photo is chosen, and waits while the pointer is over the cards.
  useEffect(() => {
    if (paused || reduced) return
    const id = setTimeout(() => setPos((s) => ({ active: (s.active + 1) % N, prev: s.active })), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [active, paused, reduced])

  return (
    <MotionConfig reducedMotion="user">
      <section id="inside-labs" className="relative overflow-hidden bg-night px-5 py-20 text-cream sm:px-10 lg:px-16 lg:py-28">
        <Aurora />
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.p {...blurInView} className="flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-[#a5a0ff] uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-[#a5a0ff]" />
            Inside our labs
          </motion.p>
          <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
            Where <span className="text-[#a5a0ff]">Innovation</span> Comes to Life
          </motion.h2>
          <motion.p {...blurInView} custom={0.3} className="mt-6 text-base leading-relaxed text-cream/75 sm:text-lg">
            Explore our hands-on Robotics &amp; AI learning environments, where students engage in practical projects, collaborative activities, and technology-driven experimentation.
          </motion.p>
        </div>

        <motion.div
          {...blurInView}
          custom={0.2}
          role="group"
          aria-roledescription="carousel"
          aria-label="Photos from inside our labs"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto mt-14 aspect-[4/3] w-[min(78vw,30rem)] lg:mt-16"
        >
          {PHOTOS.map((p, i) => {
            const off = offsetOf(i, active)
            const dist = Math.abs(off)
            const shown = dist <= 2
            // a card wrapping round the back jumps instead of flying across the others
            const wrapped = Math.abs(off - offsetOf(i, prev)) > N / 2
            return (
              <motion.button
                key={p.src}
                type="button"
                initial={false}
                animate={{
                  x: `${off * 58}%`,
                  y: dist * dist * 6,
                  rotate: off * 4.5,
                  scale: 1 - dist * 0.07,
                  opacity: shown ? 1 - dist * 0.18 : 0,
                }}
                transition={wrapped ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }}
                onClick={() => off !== 0 && go(i)}
                aria-label={off === 0 ? p.title : `Show: ${p.title}`}
                aria-current={off === 0 || undefined}
                tabIndex={shown ? 0 : -1}
                className={`absolute inset-0 overflow-hidden rounded-[18px] border-4 border-white bg-[#f1f1f4] shadow-[0_14px_40px_-14px_rgb(0_0_0/0.6)] ${off !== 0 ? 'cursor-pointer' : 'cursor-default'}`}
                style={{ zIndex: 10 - dist, pointerEvents: shown ? 'auto' : 'none' }}
              >
                <img src={p.src} alt="" loading="lazy" draggable="false" className="size-full object-cover" />
              </motion.button>
            )
          })}
        </motion.div>

        <div className="relative mx-auto mt-12 flex max-w-[32rem] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous photo"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 text-cream transition-colors hover:border-white hover:bg-white hover:text-[#111]"
          >
            <IconArrowLeft size={18} stroke={1.75} />
          </button>
          <div className="min-w-0 text-center" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="text-base font-medium text-balance"
              >
                {PHOTOS[active].title}
              </motion.p>
            </AnimatePresence>
            <p className="mt-1 text-xs tracking-[0.18em] text-cream/50">
              {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next photo"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[#4f46e5] text-white transition-colors hover:bg-[#3f38c4]"
          >
            <IconArrowRight size={18} stroke={1.75} />
          </button>
        </div>
      </section>
    </MotionConfig>
  )
}
