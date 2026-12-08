import { MotionConfig, motion } from 'framer-motion'
import { useState } from 'react'
import { blurInView } from '../blurIn'
import { SITE } from '../links'
import BlurPortrait from './BlurPortrait'
import VideoReel from './VideoReel'

const CLIPS = [
  { src: '/engineering/robot-retail.mp4', label: 'A robot working among supermarket shelves' },
  { src: '/engineering/robot-video.mp4', label: 'A four-legged robot being operated outdoors' },
]

// One picture per clip, in the same order.
const PORTRAITS = [
  {
    src: '/engineering/humanoid.webp',
    alt: 'Humanoid robot seen from a three-quarter angle',
    focus: [0.5, 0.25],
  },
  {
    src: '/engineering/quadruped.webp',
    alt: 'Unitree four-legged robot',
    focus: [0.5, 0.7],
  },
]

export default function Robotics() {
  // The clip being played; the picture follows it.
  const [clip, setClip] = useState(0)

  return (
    <MotionConfig reducedMotion="user">
      <section id="robotics" className="bg-[#f7f7f7] p-5 sm:p-10 lg:p-20 pinned:pt-[6.5rem] pinned:pb-4">
        <div className="grid gap-4 lg:grid-cols-2 pinned:h-full pinned:grid-rows-[minmax(0,1fr)]">
          <motion.div {...blurInView} className="flex min-w-0 flex-col gap-8 rounded-[20px] bg-white p-5 sm:p-8 lg:min-h-[44.5rem] lg:p-10 pinned:min-h-0 pinned:gap-5 pinned:p-7">
            <motion.h2 {...blurInView} custom={0.2} className="text-[28px] leading-snug font-medium text-balance text-[#111]">
              Engineering Intelligent Machines <span className="sm:block">made for the real world</span>
            </motion.h2>

            <motion.div {...blurInView} custom={0.35} className="flex flex-col lg:flex-1 pinned:min-h-0">
              <VideoReel clips={CLIPS} index={clip} onChange={setClip} />
            </motion.div>

            <div className="flex flex-col items-start gap-6 pinned:gap-4">
              <motion.p {...blurInView} custom={0.5} className="text-base text-[#6b6b6b] sm:text-lg pinned:max-xl:text-sm">
                Humanoids, quadrupeds and collaborative arms deployed for solutions, logistics, automation and advanced research.
              </motion.p>
              <motion.a
                {...blurInView}
                custom={0.65}
                href={`${SITE}/robotics`}
                className="rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark"
              >
                Explore Robotics
              </motion.a>
            </div>
          </motion.div>

          <motion.div {...blurInView} custom={0.25} className="grid pinned:min-h-0">
            <BlurPortrait slides={PORTRAITS} index={clip} />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
