import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../blurIn'
import { SITE } from '../links'
import EvolutionCanvas from './EvolutionCanvas'

export default function WhyChooseUs() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Sits above the brain section and slides up over it. */}
      <section id="why" className="relative z-10 flex min-h-svh items-center rounded-t-[20px] bg-white px-5 pt-24 pb-10 sm:px-10 lg:px-20 lg:py-24 pinned:h-svh pinned:pb-6">
        {/* Phones and tablets: heading, button, figure, then text.
            Desktop: heading, text and button beside the figure. */}
        <div className="flex w-full flex-col items-start lg:grid lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_auto_1fr] lg:gap-x-10">
          <div className="lg:col-start-1 lg:row-start-2">
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium tracking-normal text-[#111] normal-case">
              Why choose us
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-6 max-w-xl text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-medium text-balance text-[#111]">
              From First Circuit to Real-World Robots
            </motion.h2>
          </div>

          <motion.p
            {...blurInView}
            custom={0.3}
            className="order-last mt-6 max-w-xl text-[15px] leading-relaxed text-[#6b6b6b] sm:text-lg lg:order-none lg:col-start-1 lg:row-start-3 lg:mt-5 lg:text-xl"
          >
            At Bidyut Innovations, we imagine an India where every curious student can build with technology, and where intelligent machines help people work better. We want the path from the classroom to
            real-world robotics to be open and within reach.
          </motion.p>

          <motion.a
            {...blurInView}
            custom={0.45}
            href={`${SITE}/contact`}
            className="mt-7 rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark lg:col-start-1 lg:row-start-4 lg:mt-10 lg:justify-self-start"
          >
            Get in touch
          </motion.a>

          {/* As large as the space and the screen height allow */}
          <div className="mt-6 w-full max-w-[min(34rem,(100svh-9rem)*0.91)] self-center lg:col-start-2 lg:row-span-full lg:row-start-1 lg:mt-0 lg:justify-self-center">
            <EvolutionCanvas />
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
