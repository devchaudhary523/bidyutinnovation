import { MotionConfig, motion } from 'framer-motion'
import { useState } from 'react'
import { blurIn, blurInView } from '../blurIn'
import { SITE } from '../links'
import BlurPortrait from './BlurPortrait'
import VideoReel from './VideoReel'

const CLIPS = [
  { src: '/education/robotics-lab.mp4', label: 'A robotics and AI lab set up in a school classroom' },
  { src: '/education/teacher-training.mp4', label: 'Teachers building with robotics kits in a training session' },
]

// One portrait per clip, in the same order.
const PORTRAITS = [
  {
    src: '/education/rahul-shah.webp',
    alt: 'Rahul Shah, seen from the side',
    name: 'Rahul Shah',
    role: 'Managing Director & Visionary',
    focus: [0.5, 0.75],
  },
  {
    src: '/education/ankita-gupta.webp',
    alt: 'Ankita Gupta, seen from the side',
    name: 'Ankita Gupta',
    role: 'Director',
    focus: [0.5, 0.75],
  },
]

export default function Education() {
  // The clip being played; the portrait follows it.
  const [clip, setClip] = useState(0)
  const person = PORTRAITS[clip]

  return (
    <MotionConfig reducedMotion="user">
      <section id="education" className="bg-[#f7f7f7] p-5 sm:p-10 lg:p-20 pinned:pt-[6.5rem] pinned:pb-4">
        <div className="grid gap-4 lg:grid-cols-2 pinned:h-full pinned:grid-rows-[minmax(0,1fr)]">
          <motion.div {...blurInView} className="flex min-w-0 flex-col gap-8 rounded-[20px] bg-white p-5 sm:p-8 lg:min-h-[44.5rem] lg:p-10 pinned:min-h-0 pinned:gap-5 pinned:p-7">
            <motion.h2 {...blurInView} custom={0.2} className="text-[28px] leading-snug font-medium text-balance text-[#111]">
              Education Solutions shaped by <span className="sm:block">visionary leadership</span>
            </motion.h2>

            <motion.div {...blurInView} custom={0.35} className="flex flex-col lg:flex-1 pinned:min-h-0">
              <VideoReel clips={CLIPS} index={clip} onChange={setClip} />
            </motion.div>

            <div className="flex flex-col items-start gap-6 pinned:gap-4">
              <motion.p {...blurInView} custom={0.5} className="text-base text-[#6b6b6b] sm:text-lg pinned:max-xl:text-sm">
                Comprehensive Robotics, AI &amp; STREAM Education solutions featuring hands-on robotic components, grade-wise curriculum, teacher training, LMS, and continuous academic support.
              </motion.p>
              <motion.a
                {...blurInView}
                custom={0.65}
                href={`${SITE}/schools`}
                className="rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark"
              >
                Explore Education Solutions
              </motion.a>
            </div>
          </motion.div>

          <motion.div {...blurInView} custom={0.25} className="relative grid pinned:min-h-0">
            <BlurPortrait slides={PORTRAITS} index={clip} cutout />
            <motion.div key={person.name} {...blurIn} custom={0.5} className="absolute right-5 bottom-5 rounded-[4px] bg-[#1c2d3b]/60 px-4 py-3 text-white backdrop-blur-md">
              <p className="text-base font-semibold">{person.name}</p>
              <p className="text-xs text-white/80">{person.role}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
