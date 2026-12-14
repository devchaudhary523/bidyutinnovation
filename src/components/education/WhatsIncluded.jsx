import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { IconAtom, IconBooks, IconCpu, IconDeviceLaptop, IconLayout2, IconPresentation } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'

// Each item has its own picture or video, shown in the window as it is selected.
const ITEMS = [
  {
    title: 'Lab Design & Infrastructure',
    desc: 'Complete lab planning, workstation arrangements, storage solutions, and infrastructure designed to support interactive and collaborative learning.',
    Icon: IconLayout2,
    kind: 'video',
    src: '/education/lab-gallery/lab-video-1.mp4',
    poster: '/education/lab-gallery/lab-video-1.webp',
  },
  {
    title: 'Advanced Robotic Components',
    desc: 'Age-appropriate robotic components covering mechanics, electronics, sensors, coding, automation, and artificial intelligence through practical projects.',
    Icon: IconCpu,
    kind: 'video',
    src: '/education/lab-gallery/lab-video-2.mp4',
    poster: '/education/lab-gallery/lab-video-2.webp',
  },
  {
    title: 'STREAM & Composite Lab Learning',
    desc: 'Integrated Science, Technology, Reading, Engineering, Arts, and Mathematics activities that connect classroom concepts with real-world applications.',
    Icon: IconAtom,
    kind: 'photo',
    src: '/education/lab-gallery/pavilion-of-future-lab.webp',
  },
  {
    title: 'Grade-Wise Curriculum & Books',
    desc: 'Structured Robotics, AI, Coding, and Computer Education resources supporting NEP 2020 and NCF-aligned experiential and competency-based learning.',
    Icon: IconBooks,
    kind: 'photo',
    src: '/education/lab-gallery/teacher-led-robotics-class-1.webp',
  },
  {
    title: 'Teacher Training & Implementation',
    desc: 'Hands-on educator training, practical demonstrations, lesson planning, curriculum implementation, and ongoing academic support.',
    Icon: IconPresentation,
    kind: 'video',
    src: '/education/teacher-training.mp4',
    poster: '/education/lab-gallery/educators-building-model.webp',
  },
  {
    title: 'Digital Learning & Technical Support',
    desc: 'Digital lessons, project videos, worksheets, assessments, and continued technical assistance to support effective lab implementation.',
    Icon: IconDeviceLaptop,
    kind: 'photo',
    src: '/education/lab-gallery/students-in-robotics-lab.webp',
  },
]

const IMAGE_MS = 5000 // how long a picture stays before the next item

export default function WhatsIncluded() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const videoRef = useRef(null)
  const item = ITEMS[active]
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const next = () => setActive((i) => (i + 1) % ITEMS.length)

  // Pictures move on after a pause. Videos move on when they end.
  useEffect(() => {
    if (paused || reduced || item.kind !== 'photo') return
    const id = setTimeout(next, IMAGE_MS)
    return () => clearTimeout(id)
  }, [active, paused, reduced, item.kind])

  // A video plays while it is showing, even under the pointer, unless the visitor asked for less motion.
  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (reduced) el.pause()
    else el.play().catch(() => {})
  }, [active, reduced])

  return (
    <MotionConfig reducedMotion="user">
      <section id="whats-included" className="bg-[#f7f7f7] px-5 py-20 text-[#111] sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[80rem]">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium tracking-normal text-[#111] normal-case">
                What’s Included
              </motion.p>
              <motion.h2
                {...blurInView}
                custom={0.15}
                className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
              >
                A Complete{' '}
                <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">Robotics &amp; AI Lab Solution for Schools</span>
              </motion.h2>
            </div>
            <motion.p {...blurInView} custom={0.3} className="text-base leading-relaxed text-[#5b5d6e] sm:text-lg">
              Our end-to-end Robotics &amp; AI Lab solutions bring together advanced robotic components, thoughtfully designed learning spaces, structured curriculum, teacher training, and digital learning resources. Each lab is designed to support hands-on experimentation, practical problem-solving, and future-ready skill development.
            </motion.p>
          </div>

          {/* A browser-style window with a soft shadow */}
          <motion.div
            {...blurInView}
            custom={0.2}
            className="mt-12 lg:mt-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="min-w-0 overflow-hidden rounded-[14px] border border-[#e6e6ee] bg-white shadow-[0_12px_40px_-12px_rgb(17_17_40/0.18)]">
              <div className="flex items-center gap-4 border-b border-[#ececf2] px-4 py-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>
                <p className="mx-auto w-full max-w-sm truncate rounded-md bg-[#f3f3f7] px-3 py-1 text-center text-xs text-[#6b6b7b]">bidyut.com / robotics-lab / whats-included</p>
                <span className="hidden w-12 sm:block" />
              </div>

              <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_30rem]">
                <div className="min-w-0 p-4 sm:p-6">
                  <p className="text-[13px] font-medium text-[#6b6b7b]">
                    Robotics Lab <span className="mx-1">&gt;</span> <span className="text-[#4f46e5]">What’s Included</span>
                  </p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.h3
                      key={active}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-3 text-xl leading-tight font-medium tracking-tight text-[#1f2937] sm:text-2xl"
                    >
                      {item.title}
                    </motion.h3>
                  </AnimatePresence>

                  <div className="relative mt-4 aspect-video overflow-hidden rounded-[12px] bg-[#f1f1f4]">
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={active}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0"
                      >
                        {item.kind === 'video' ? (
                          <video
                            ref={videoRef}
                            src={item.src}
                            poster={item.poster}
                            muted
                            playsInline
                            preload="metadata"
                            controls={reduced}
                            onEnded={next}
                            aria-label={item.title}
                            className="size-full object-cover"
                          />
                        ) : (
                          <img src={item.src} alt={item.title} className="size-full object-cover" />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="border-t border-[#ececf2] lg:border-t-0 lg:border-l">
                  <p className="px-5 pt-5 pb-3 text-lg font-medium">What’s included</p>
                  <ul className="pb-3">
                    {ITEMS.map(({ title, desc, Icon }, i) => {
                      const on = i === active
                      return (
                        <li key={title} className={`border-l-[3px] transition-colors ${on ? 'border-[#4f46e5] bg-[#eef0ff]' : 'border-transparent hover:bg-[#f7f7fa]'}`}>
                          <button
                            type="button"
                            aria-pressed={on}
                            aria-expanded={on}
                            onClick={() => setActive(i)}
                            className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left"
                          >
                            <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${on ? 'bg-brand text-white' : 'bg-[#f1f1f4] text-[#4f46e5]'}`}>
                              <Icon size={19} stroke={1.8} aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-medium text-[#1f2937]">{title}</span>
                              <span className="mt-0.5 block text-xs tracking-[0.12em] text-[#9a9aa8]">{String(i + 1).padStart(2, '0')}</span>
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {on && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <p className="px-4 pb-5 pl-[4.25rem] text-sm leading-relaxed text-[#5b5d6e]">{desc}</p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
