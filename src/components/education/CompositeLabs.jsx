import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import { SITE } from '../../links'

const TAGS = ['STREAM learning', 'Robotics, AI & Coding', 'Electronics, Mechanics & Engineering', 'Vocational skills', 'Design thinking', 'Experiential learning']

const BUTTON = 'rounded-[4px] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors'

// Laid out like the blocks above it, with the photo on the left. It sits close under the block before it.
export default function CompositeLabs() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="composite-labs" className="bg-[#f7f7f7] p-5 pt-0 text-[#111] sm:p-10 sm:pt-0 lg:p-20 lg:pt-0">
        <div className="grid gap-4 lg:grid-cols-2">
          <motion.div {...blurInView} custom={0.25} className="relative min-h-[20rem] overflow-hidden rounded-[20px] bg-night lg:min-h-0">
            <img
              src="/education/lab-gallery/teacher-led-robotics-class-1.webp"
              alt="A teacher leading a session in a composite and skill lab"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </motion.div>

          <div className="flex min-w-0 flex-col justify-center rounded-[20px] bg-white p-5 sm:p-8 lg:p-10">
            <motion.p {...blurInView} className="flex items-center gap-4 text-[11px] font-medium tracking-[0.2em] text-[#6b6d80] uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-[#c9cad6]" />
              Composite &amp; Skill Labs
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(1.75rem,2.5vw,2.25rem)] leading-tight font-medium text-balance">
              Integrated Composite &amp;{' '}
              <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">Skill Labs for Future&#8209;Ready Education</span>
            </motion.h2>

            <motion.p {...blurInView} custom={0.3} className="mt-6 text-base leading-relaxed text-[#5b5d6e]">
              Bidyut Innovation supports schools in developing integrated Composite and Skill Labs that bring together Robotics, AI, STREAM Education, engineering concepts, and practical skill development. These learning environments encourage experimentation, creativity, vocational awareness, and hands-on problem-solving while supporting the objectives of NEP 2020, NCF, and Kaushal Bodh.
            </motion.p>

            <motion.div {...blurInView} custom={0.45}>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {TAGS.map((t) => (
                  <li key={t} className="rounded-full border border-[#e1e1ea] px-4 py-2 text-[13px] text-[#3a3b4a]">
                    {t}
                  </li>
                ))}
              </ul>
              <a href={`${SITE}/schools/programs#composite-skill-labs`} className={`mt-9 inline-block bg-brand text-white hover:bg-brand-dark ${BUTTON}`}>
                Explore Composite &amp; Skill Labs
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
