import { MotionConfig, motion } from 'framer-motion'
import { IconArrowRight } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'
import Aurora from '../Aurora'
import { SITE } from '../../links'

const button = 'inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors'

export default function SchoolCta() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="get-started" className="bg-white px-5 pb-20 sm:px-10 lg:px-16 lg:pb-28">
        <div className="relative mx-auto max-w-[80rem] overflow-hidden rounded-[20px] bg-night px-5 pt-14 text-cream sm:px-8 lg:px-12 lg:pt-0">
          <Aurora />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-6">
            <div className="lg:py-20">
            <motion.h2
              {...blurInView}
              className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
            >
              Bring the Future of Robotics &amp; AI to <span className="text-[#a5a0ff]">Your School</span>
            </motion.h2>
            <motion.p {...blurInView} custom={0.15} className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Transform your school with Bidyut Innovation’s advanced Robotics &amp; AI Labs, hands-on robotic components, structured curriculum, teacher training, and digital learning solutions.
            </motion.p>
            <motion.div {...blurInView} custom={0.3} className="mt-10 flex flex-wrap items-center gap-3">
              <a href={`${SITE}/contact`} className={`${button} bg-brand text-white hover:bg-brand-dark`}>
                Let’s Build Your Robotics Lab
                <IconArrowRight size={16} stroke={2} aria-hidden="true" />
              </a>
              <a href={`${SITE}/contact`} className={`${button} bg-white text-[#111] hover:bg-cream`}>
                Talk to Our Robotics Experts
              </a>
            </motion.div>
            </div>

            <motion.img
              {...blurInView}
              custom={0.2}
              src="/education/cta-students.webp"
              alt="A student and a humanoid robot building a four-wheeled robot together"
              width="1200"
              height="800"
              loading="lazy"
              className="mx-auto w-full max-w-[34rem] self-end mix-blend-screen [mask-image:radial-gradient(closest-side,#000_72%,transparent)] lg:max-w-none"
            />
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
