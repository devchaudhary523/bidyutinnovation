import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { IconArrowRight, IconBooks, IconBuildingFactory2, IconDeviceLaptop, IconPresentation, IconRobot, IconTrophy } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'
import { SITE } from '../../links'

const PROGRAMMES = [
  {
    num: '01',
    title: 'Robotics & AI Lab Setup',
    desc: 'Bidyut Innovation provides complete Robotics & AI Lab solutions, including advanced robotic components, lab design, installation, grade-wise curriculum, teacher training, and ongoing technical support.',
    href: '/education/robotics-lab',
    Icon: IconRobot,
    video: '/education/lab-gallery/lab-video-1.mp4',
    image: '/education/lab-gallery/lab-video-1.webp',
    alt: 'Students building a robotics project together in a school lab',
  },
  {
    num: '02',
    title: 'STREAM Curriculum & Books',
    desc: 'Grade-wise Robotics, AI, Coding, and Computer Education resources designed to support NEP 2020 and NCF-aligned experiential and competency-based learning.',
    href: `${SITE}/schools/curriculum`,
    Icon: IconBooks,
    image: '/education/lab-gallery/students-pneumatics-project.webp',
    alt: 'Students working on a hands-on pneumatics project',
  },
  {
    num: '03',
    title: 'Composite & Skill Labs',
    desc: 'Integrated Robotics, AI, STREAM, and skill-based learning environments supporting practical education, vocational skills, and Kaushal Bodh.',
    href: `${SITE}/schools/programs#composite-skill-labs`,
    Icon: IconBuildingFactory2,
    image: '/education/lab-gallery/teacher-led-robotics-class-1.webp',
    alt: 'A teacher leading a session in a composite and skill lab',
  },
  {
    num: '04',
    title: 'Teacher Training & Support',
    desc: 'Expert-led training, hands-on workshops, lesson planning, curriculum implementation, and ongoing academic and technical support to empower educators.',
    href: `${SITE}/schools/teacher-training`,
    Icon: IconPresentation,
    video: '/education/teacher-training.mp4',
    image: '/education/lab-gallery/educators-building-model.webp',
    alt: 'Educators building a model together in a training workshop',
  },
  {
    num: '05',
    title: 'Digital Learning (LMS)',
    desc: 'A structured digital learning platform offering educational resources, project demonstrations, video tutorials, worksheets, and assessments to support classroom learning.',
    href: `${SITE}/lms`,
    Icon: IconDeviceLaptop,
    image: '/education/classroom.webp',
    alt: 'Students using tablets in a classroom',
  },
  {
    num: '06',
    title: 'Competitions & Innovation',
    desc: 'Robotics competitions, student exhibitions, collaborative challenges, and project-based learning opportunities that encourage creativity, innovation, and practical problem-solving.',
    href: `${SITE}/schools#projects`,
    Icon: IconTrophy,
    image: '/education/lab-gallery/students-with-humanoid-robot.webp',
    alt: 'Students with a humanoid robot at an exhibition',
  },
]

const IMAGE_MS = 5000 // how long a picture stays before the next programme

// The old Programs page as a browser-style window: the programmes in a list on the right, and the chosen one's picture or video,
// description and button on the left.
export default function ProgramsList() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const videoRef = useRef(null)
  const item = PROGRAMMES[active]
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const next = () => setActive((i) => (i + 1) % PROGRAMMES.length)

  // Pictures move on after a pause. Videos move on when they end.
  useEffect(() => {
    if (paused || reduced || item.video) return
    const id = setTimeout(next, IMAGE_MS)
    return () => clearTimeout(id)
  }, [active, paused, reduced, item.video])

  // A video plays while it is showing, unless the visitor asked for less motion.
  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (reduced) el.pause()
    else el.play().catch(() => {})
  }, [active, reduced])

  return (
    <MotionConfig reducedMotion="user">
      <section id="programmes" className="bg-[#f7f7f7] px-5 py-20 text-[#111] sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p {...blurInView} className="flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-[#4f46e5] uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-[#4f46e5]" />
            Our Education Solutions
          </motion.p>
          <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
            Explore Our <span className="text-[#4f46e5]">Education Programmes</span>
          </motion.h2>
        </div>

        <motion.div
          {...blurInView}
          custom={0.2}
          className="mx-auto mt-12 max-w-[90rem] lg:mt-16"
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
              <p className="mx-auto w-full max-w-sm truncate rounded-md bg-[#f3f3f7] px-3 py-1 text-center text-xs text-[#6b6b7b]">bidyut.com / education-solutions</p>
              <span className="hidden w-12 sm:block" />
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_30rem]">
              <div className="min-w-0 p-4 sm:p-6">
                <p className="text-[13px] font-medium text-[#6b6b7b]">
                  Education Solutions <span className="mx-1">&gt;</span> <span className="text-[#4f46e5]">Programmes</span>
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
                    <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0">
                      {item.video ? (
                        <video
                          ref={videoRef}
                          src={item.video}
                          poster={item.image}
                          muted
                          playsInline
                          preload="metadata"
                          controls={reduced}
                          onEnded={next}
                          aria-label={item.alt}
                          className="size-full object-cover"
                        />
                      ) : (
                        <img src={item.image} alt={item.alt} className="size-full object-cover" />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

              </div>

              <div className="border-t border-[#ececf2] lg:border-t-0 lg:border-l">
                <p className="px-5 pt-5 pb-3 text-lg font-medium">Education programmes</p>
                <ul className="pb-3">
                  {PROGRAMMES.map(({ num, title, desc, href, Icon }, i) => {
                    const on = i === active
                    return (
                      <li key={num} className={`border-l-[3px] transition-colors ${on ? 'border-[#4f46e5] bg-[#eef0ff]' : 'border-transparent hover:bg-[#f7f7fa]'}`}>
                        <button type="button" aria-pressed={on} aria-expanded={on} onClick={() => setActive(i)} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left">
                          <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${on ? 'bg-brand text-white' : 'bg-[#f1f1f4] text-[#4f46e5]'}`}>
                            <Icon size={19} stroke={1.8} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium text-[#1f2937]">{title}</span>
                            <span className="mt-0.5 block text-xs tracking-[0.12em] text-[#9a9aa8]">{num}</span>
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
                              <div className="px-4 pb-5 pl-[4.25rem]">
                                <p className="text-sm leading-relaxed text-[#5b5d6e]">{desc}</p>
                                <a
                                  href={href}
                                  className="mt-4 inline-flex items-center gap-2 rounded-[4px] bg-brand px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark"
                                >
                                  Explore
                                  <IconArrowRight size={14} stroke={2.2} aria-hidden="true" />
                                </a>
                              </div>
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
      </section>
    </MotionConfig>
  )
}
