import { MotionConfig, motion } from 'framer-motion'
import { useState } from 'react'
import { blurInView } from '../../blurIn'
import BlurPortrait from '../BlurPortrait'
import SideScroll from '../SideScroll'
import VideoReel from '../VideoReel'

// The home page's robotics block, once per kind of robot. The player holds every clip of that robot
// (the bars along the bottom step through them), and the picture on the right stays the same.
function Row({ portrait, clips, id }) {
  const [clip, setClip] = useState(0)

  return (
    <section id={id} className="bg-[#f7f7f7] p-5 sm:p-10 lg:p-20 pinned:pt-[6.5rem] pinned:pb-4">
      <div className="grid gap-4 lg:grid-cols-2 pinned:h-full pinned:grid-rows-[minmax(0,1fr)]">
        <motion.div {...blurInView} className="flex min-w-0 flex-col gap-8 rounded-[20px] bg-white p-5 sm:p-8 lg:min-h-[44.5rem] lg:p-10 pinned:min-h-0 pinned:gap-5 pinned:p-7">
          <motion.div {...blurInView} custom={0.35} className="flex flex-col lg:flex-1 pinned:min-h-0">
            <VideoReel clips={clips} index={clip} onChange={setClip} />
          </motion.div>
        </motion.div>

        <motion.div {...blurInView} custom={0.25} className="grid pinned:min-h-0">
          <BlurPortrait slides={[portrait]} index={0} />
        </motion.div>
      </div>
    </section>
  )
}

// Like the home page: the screen holds still and scrolling down slides from the humanoids to the quadrupeds.
// On small or short screens the two simply stack. SideScroll takes exactly two sections.
export default function RoboticsShowcase({ rows }) {
  return (
    <MotionConfig reducedMotion="user">
      <SideScroll>
        <Row id="humanoids" {...rows[0]} />
        <Row id="quadrupeds" {...rows[1]} />
      </SideScroll>
    </MotionConfig>
  )
}
