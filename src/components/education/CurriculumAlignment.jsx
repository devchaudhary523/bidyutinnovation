import { MotionConfig, motion } from 'framer-motion'
import { IconBulb, IconCompass, IconHammer, IconHierarchy2, IconLeaf, IconTarget } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'

const ITEMS = [
  { title: 'Experiential Learning', Icon: IconCompass },
  { title: 'Competency-Based Education', Icon: IconTarget },
  { title: 'Interdisciplinary Learning', Icon: IconHierarchy2 },
  { title: 'Design Thinking', Icon: IconBulb },
  { title: 'Practical Skill Development', Icon: IconHammer },
  { title: 'Kaushal Bodh-Inspired Activities', Icon: IconLeaf },
]

export default function CurriculumAlignment() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="curriculum-alignment" className="bg-white px-5 py-20 text-[#111] sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[80rem]">
          <div className="max-w-5xl">
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium tracking-normal text-[#111] normal-case">
              Curriculum alignment
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
              Supporting NEP 2020 &amp; NCF Through
              <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">Experiential Learning</span>
            </motion.h2>
            <motion.p {...blurInView} custom={0.3} className="mt-6 max-w-2xl text-base leading-relaxed text-[#5b5d6e]">
              Our Robotics, AI, and STREAM curriculum is designed to support experiential, multidisciplinary, and competency-based
              education. Through structured activities, hands-on projects, and real-world applications, students develop creativity,
              critical thinking, collaboration, and practical skills.
            </motion.p>
          </div>
        </div>

        {/* Moving strip of cards. The list is repeated so the loop has no seam; the edges fade out and it pauses under the pointer. */}
        <motion.div
          {...blurInView}
          custom={0.2}
          className="marquee mx-auto mt-12 max-w-[96rem] overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:[mask-image:none] lg:mt-14"
        >
          <div className="marquee-track flex w-max">
            {[0, 1, 2, 3].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined} aria-label={copy ? undefined : 'Alignment principles'} className="flex shrink-0">
                {ITEMS.map(({ title, Icon }) => (
                  <li key={title} className="mr-4 w-[13.5rem] shrink-0">
                    <div className="flex h-full flex-col items-center gap-4 rounded-[14px] border border-[#e1e1ea] bg-white px-5 py-7 text-center transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#c7c3ff] hover:shadow-[0_16px_32px_-16px_rgba(79,70,229,0.4)]">
                      <span className="grid size-11 place-items-center rounded-[8px] bg-brand text-white">
                        <Icon size={22} stroke={1.6} />
                      </span>
                      <span className="text-[15px] leading-snug font-medium text-[#111]">{title}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>

        <div className="mx-auto mt-6 max-w-[80rem]">
          <p className="text-[13px] text-[#6b6b7b]">Alignment describes the design approach of our curriculum. It is not an official endorsement or certification.</p>
        </div>
      </section>
    </MotionConfig>
  )
}
